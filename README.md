# Café Arcadia — The Grand Sanctuary

A luxury medieval-fantasy coffee house experience built as a Next.js single-page showcase. Every page is a themed set-piece: brew a potion with the Alchemist, consult the Oracle for your destined brew, chart the realms on the Cartography, and browse the Codex of elixirs — all wrapped in a gold-and-crimson heraldic aesthetic with custom product photography.

**Demo:** deployed on Vercel — the checkout is a simulated "demo experience"; no payment is processed and no order is dispatched.

## Features

- **Hero & Lore** — animated medieval hero, heraldic marquee of reviews, and an alchemical craft timeline
- **Alchemist** (`/alchemist`) — a multi-step drink customizer that builds a themed brew and adds it to your cart
- **Codex** (`/codex`) — a product catalog of roasts, elixirs, and cold brews, with a per-product detail page and an alchemical sensory-radar chart
- **Oracle** (`/oracle`) — a 5-question quiz that calls the **Gemini API** to write a unique destiny narration, with a local scoring + hand-written prophecy fallback if the API is unavailable
- **Cartography** (`/cartography`) — an interactive fantasy map of the arcadia regions
- **Cart & Checkout** — cart persisted to `localStorage`, a 3-step checkout (Order → Delivery → Dispatch) with a themed confirmation seal
- **Atmosphere** — ambient sound toggle, cursor glow, page transitions, scroll animations, and light/dark theme

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + custom CSS variables |
| Motion | framer-motion, lucide-react |
| AI | @google/generative-ai (Gemini `gemini-2.5-flash`) |
| Deploy | Vercel |

## Architecture

A single Next.js monolith — appropriate for a showcase demo:

- **Server:** one route handler — `src/app/api/oracle/route.ts` — proxies the Oracle quiz to Gemini. The `GEMINI_API_KEY` is read server-side only (never exposed to the client).
- **Client state:** React Context for the cart (`CartContext`, persisted to `localStorage`), theme, and ambient sound.
- **Data:** product catalog and map data live as typed constants in `src/lib/` (no backend/database needed).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Notes |
| --- | --- | --- |
| `GEMINI_API_KEY` | Optional | Enables live Oracle narrations. Without it, the quiz falls back to local scoring. |

## Deploy on Vercel

```bash
npx vercel
```

Add `GEMINI_API_KEY` under **Settings → Environment Variables** (type **Secret**, environments: Production/Preview/Development), then redeploy.
