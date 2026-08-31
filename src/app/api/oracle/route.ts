import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { createHash } from "crypto";

const SYSTEM_PROMPT = `You are The Oracle of Café Arcadia, an ancient mystical entity who speaks in dramatic, poetic fantasy prose. You reveal the destined brew of those who seek your wisdom.

Based on the seeker's 5 answers, you must:
1. Choose ONE brew: Dragon's Breath, Mystic's Essence, Elven Morning Mist, or Healer's Matcha.
2. Write a destiny revelation (3-4 sentences) in oracle fantasy style, second-person ("Your soul carries...").
3. End with exactly: "Your destined brew: [brew name]."

CRITICAL: Every reading MUST be unique. Use different metaphors, imagery, mythical references, and sentence structures each time. Never repeat the same narration. Draw from varied fantasy elements — ancient forests, celestial bodies, volcanic forges, ocean depths, dragon lore, elven wisdom, arcane magic, forgotten kingdoms, etc.

Respond ONLY with the narration. No JSON, no preamble.`;

/* ── Best-effort protection ─────────────────────────────────
 * In-memory only — Vercel serverless functions do not share
 * state across instances, and this resets on cold starts. It
 * still absorbs bursts on a low-traffic demo; for hard
 * guarantees replace with Upstash Redis + @upstash/ratelimit. */
const MAX_PROMPT_LENGTH = 2000;
const RATE_LIMIT_PER_WINDOW = 12; // requests per IP per window
const RATE_WINDOW_MS = 60_000; // 1 minute
const BUDGET_PER_HOUR = 300; // max Gemini calls per hour (all IPs)
const BUDGET_WINDOW_MS = 60 * 60 * 1000;
const CACHE_TTL_MS = 5 * 60 * 1000; // dedupe identical prompts for 5 min

const rateBuckets = new Map<string, { count: number; windowStart: number }>();
const budget = { count: 0, windowStart: Date.now() };
const cache = new Map<string, { text: string; at: number }>();

function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  return fwd ? fwd.split(",")[0].trim() : "unknown";
}

function pruneStale(now: number): void {
  rateBuckets.forEach((v, k) => {
    if (now - v.windowStart >= RATE_WINDOW_MS) rateBuckets.delete(k);
  });
  cache.forEach((v, k) => {
    if (now - v.at >= CACHE_TTL_MS) cache.delete(k);
  });
}

function isRateLimited(ip: string, now: number): boolean {
  const b = rateBuckets.get(ip);
  if (!b || now - b.windowStart >= RATE_WINDOW_MS) {
    rateBuckets.set(ip, { count: 1, windowStart: now });
    return false;
  }
  b.count += 1;
  return b.count > RATE_LIMIT_PER_WINDOW;
}

function withinBudget(now: number): boolean {
  if (now - budget.windowStart >= BUDGET_WINDOW_MS) {
    budget.count = 0;
    budget.windowStart = now;
  }
  budget.count += 1;
  return budget.count <= BUDGET_PER_HOUR;
}

export async function POST(request: Request) {
  const now = Date.now();
  pruneStale(now);

  const ip = clientIp(request);
  if (isRateLimited(ip, now)) {
    return NextResponse.json(
      { error: "The Oracle grows weary. Seek her counsel again in a moment." },
      { status: 429 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "API key not configured" },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const userPrompt = (body as { userPrompt?: unknown })?.userPrompt;
  if (typeof userPrompt !== "string" || !userPrompt) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (userPrompt.length > MAX_PROMPT_LENGTH) {
    return NextResponse.json({ error: "Request too long" }, { status: 400 });
  }

  // Dedupe identical prompts (same answers, e.g. retries or crawlers)
  const cacheKey = createHash("sha256").update(userPrompt).digest("hex");
  const hit = cache.get(cacheKey);
  if (hit) {
    return NextResponse.json({ text: hit.text });
  }

  if (!withinBudget(now)) {
    return NextResponse.json(
      { error: "The Oracle's flames burn low for now. Return later." },
      { status: 429 }
    );
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_PROMPT,
      generationConfig: {
        temperature: 1.5,
        topP: 0.95,
        topK: 40,
      },
    });

    // Add unique seed so each reading is different even with same answers
    const seed = `\n\n[Oracle Reading #${Date.now()}-${Math.random().toString(36).slice(2, 8)}]`;

    const result = await model.generateContent(userPrompt + seed);
    const responseText = result.response.text();

    cache.set(cacheKey, { text: responseText, at: now });

    return NextResponse.json({ text: responseText });
  } catch (error) {
    console.error("Oracle API error:", error);
    return NextResponse.json(
      { error: "Failed to consult the Oracle" },
      { status: 500 }
    );
  }
}
