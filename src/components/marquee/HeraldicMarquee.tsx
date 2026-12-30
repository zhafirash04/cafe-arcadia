"use client";

import { useState } from "react";
import { Award, Pause, Play, Shield, Sparkles, Leaf, Flame, Compass, Sun } from "lucide-react";

export interface ChronicleItem {
  id: string;
  name: string;
  title: string;
  realm: string;
  text: string;
  stars: number;
  icon: typeof Shield;
}

export const heraldicReviews: ChronicleItem[] = [
  {
    id: "galahad",
    name: "Sir Galahad the Pure",
    title: "Knight Captain",
    realm: "High Citadel of Camelot",
    text: "The Dragon's Breath dark roast sustained my garrison across the frozen northern pass. It carries the vital fire of a hundred dragon-forges.",
    stars: 5,
    icon: Flame,
  },
  {
    id: "eleanor",
    name: "Archmage Eleanor",
    title: "High Alchemist",
    realm: "Astral Spires of Solis",
    text: "The bespoke elixirs crafted at the Alchemist Table are indistinguishable from true potioncraft. The lavender mist calmed my astral trance immediately.",
    stars: 5,
    icon: Sparkles,
  },
  {
    id: "merlin",
    name: "Merlin Ambrosius",
    title: "Keeper of Scrolls",
    realm: "The Ancient Crystal Grotto",
    text: "A quiet corner by the hearth and a cup of Elven Morning Mist. There is no finer atmosphere in the entire realm for transcribing sacred prophecy.",
    stars: 5,
    icon: Leaf,
  },
  {
    id: "thorin",
    name: "Thorin Ironbeard",
    title: "Grand Miner and Guildmaster",
    realm: "Subterranean Halls of Moria",
    text: "Dwarven Stout Nitro Cold Brew is darker and richer than the obsidian seams beneath our mountains. A drink fit for kings under the mountain.",
    stars: 5,
    icon: Shield,
  },
  {
    id: "lyanna",
    name: "Lady Lyanna Vane",
    title: "Merchant Consortium Envoy",
    realm: "Golden Port of King's Bay",
    text: "Three days of arduous guild negotiations were won solely on the clarity endowed by the Mystic's Essence extraction. Truly remarkable.",
    stars: 5,
    icon: Compass,
  },
  {
    id: "aldric",
    name: "Commander Aldric",
    title: "Vanguard Sentinel",
    realm: "Eastern Honey Meadows",
    text: "The Golden Knight medium roast gives the perfect balance of honeyed almond and sustained vigilance before morning patrol.",
    stars: 5,
    icon: Sun,
  },
];

function MarqueeCard({ item }: { item: ChronicleItem }) {
  const Icon = item.icon;
  return (
    <article className="mx-3 w-[340px] shrink-0 rounded-card border border-rule bg-surface-dark p-6 sm:w-[400px]">
      <div className="mb-4 flex items-center gap-3">
        <div className="wax-seal shrink-0">
          <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
        </div>
        <div>
          <h4 className="font-display text-base font-bold leading-snug text-text-dark">
            {item.name}
          </h4>
          <p className="text-xs text-primary">{item.title}</p>
        </div>
      </div>

      <p className="mb-5 min-h-[64px] font-serif text-sm italic leading-relaxed text-text-secondary">
        &ldquo;{item.text}&rdquo;
      </p>

      <div className="flex items-center justify-between gap-3 border-t border-rule pt-3 text-xs text-text-muted">
        <span className="num text-primary">{item.stars}/5 runes</span>
        <span className="truncate">{item.realm}</span>
      </div>
    </article>
  );
}

export default function HeraldicMarquee() {
  const [running, setRunning] = useState(true);

  const row1Items = [...heraldicReviews, ...heraldicReviews];

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden border-y border-rule bg-bg-dark py-24 md:py-32"
      data-loop
    >
      <div className="container mx-auto mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h2 className="font-display font-bold text-text-dark">
            Voices of the Realm
          </h2>
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-text-secondary">
            Inscribed testimonies from knights, archmages, and guildmasters who have broken fast at Café Arcadia&apos;s hearth.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRunning((prev) => !prev)}
          aria-pressed={!running}
          className="arcadia-btn-outline shrink-0"
        >
          {running ? (
            <>
              <Pause className="h-4 w-4" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>

      <div
        className={`relative w-full overflow-hidden ${running ? "is-running" : ""}`}
        data-loop
      >
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24"
          style={{ background: "linear-gradient(to right, var(--color-paper), transparent)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24"
          style={{ background: "linear-gradient(to left, var(--color-paper), transparent)" }}
          aria-hidden="true"
        />

        <div className="flex w-max animate-marquee-left">
          {row1Items.map((item, idx) => (
            <MarqueeCard key={`row1-${item.id}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      <div className="container mx-auto mt-10 flex items-center gap-2 text-xs text-text-muted">
        <Award className="h-4 w-4 text-primary" aria-hidden="true" />
        <span>Royal Seal of Authenticity</span>
      </div>
    </section>
  );
}
