"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Award } from "lucide-react";

export interface ChronicleItem {
  id: string;
  name: string;
  title: string;
  realm: string;
  text: string;
  stars: number;
  sealColor?: string;
  sealRune?: string;
  order?: string;
}

export const heraldicReviews: ChronicleItem[] = [
  {
    id: "galahad",
    name: "Sir Galahad the Pure",
    title: "Knight Captain",
    realm: "High Citadel of Camelot",
    text: "The Dragon's Breath dark roast sustained my garrison across the frozen northern pass. It carries the vital fire of a hundred dragon-forges.",
    stars: 5,
    sealColor: "#8B2500",
    sealRune: "🐉",
    order: "Order of the Dragon Vanguard",
  },
  {
    id: "eleanor",
    name: "Archmage Eleanor",
    title: "High Alchemist",
    realm: "Astral Spires of Solis",
    text: "The bespoke elixirs crafted at the Alchemist Table are indistinguishable from true potioncraft. The lavender mist calmed my astral trance immediately.",
    stars: 5,
    sealColor: "#4B0082",
    sealRune: "✨",
    order: "Circle of Celestial Scribes",
  },
  {
    id: "merlin",
    name: "Merlin Ambrosius",
    title: "Keeper of Scrolls",
    realm: "The Ancient Crystal Grotto",
    text: "A quiet corner by the hearth and a cup of Elven Morning Mist. There is no finer atmosphere in the entire realm for transcribing sacred prophecy.",
    stars: 5,
    sealColor: "#1B4D3E",
    sealRune: "🌿",
    order: "Royal Archives of Arcadia",
  },
  {
    id: "thorin",
    name: "Thorin Ironbeard",
    title: "Grand Miner & Guildmaster",
    realm: "Subterranean Halls of Moria",
    text: "Dwarven Stout Nitro Cold Brew is darker and richer than the obsidian seams beneath our mountains. A drink fit for kings under the mountain.",
    stars: 5,
    sealColor: "#B8860B",
    sealRune: "⚒️",
    order: "Deep Forge Brotherhood",
  },
  {
    id: "lyanna",
    name: "Lady Lyanna Vane",
    title: "Merchant Consortium Envoy",
    realm: "Golden Port of King's Bay",
    text: "Three days of arduous guild negotiations were won solely on the clarity endowed by the Mystic's Essence extraction. Truly remarkable.",
    stars: 5,
    sealColor: "#C6A87C",
    sealRune: "⚜️",
    order: "League of High Navigators",
  },
  {
    id: "aldric",
    name: "Commander Aldric",
    title: "Vanguard Sentinel",
    realm: "Eastern Honey Meadows",
    text: "The Golden Knight medium roast gives the perfect balance of honeyed almond and sustained vigilance before morning patrol.",
    stars: 5,
    sealColor: "#D4AF37",
    sealRune: "🛡️",
    order: "Sunward Sentinels",
  },
];

function WaxSealStamp({ rune = "⚜️", color = "#8B2500" }: { rune?: string; color?: string }) {
  return (
    <div
      className="relative w-10 h-10 rounded-full flex items-center justify-center shadow-lg border border-primary/40 flex-shrink-0"
      style={{
        background: `radial-gradient(circle at 30% 30%, ${color}EE, ${color}AA 60%, #160D08 100%)`,
        boxShadow: `0 4px 12px rgba(0,0,0,0.6), inset 0 2px 4px rgba(255,255,255,0.25), inset 0 -2px 4px rgba(0,0,0,0.5)`,
      }}
    >
      {/* Wax Rim Texture */}
      <div className="absolute inset-0.5 rounded-full border border-black/30 opacity-70" />
      <span className="text-sm select-none filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
        {rune}
      </span>
    </div>
  );
}

function MarqueeCard({ item }: { item: ChronicleItem }) {
  return (
    <div className="relative w-[360px] sm:w-[420px] flex-shrink-0 rounded-2xl bg-[#14100E]/95 border border-primary/25 p-6 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.7)] group hover:border-primary/60 transition-all duration-300 mx-3">
      {/* Corner parchment brackets */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-primary/30 group-hover:border-primary transition-colors" />
      <div className="pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-primary/30 group-hover:border-primary transition-colors" />
      <div className="pointer-events-none absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-primary/30 group-hover:border-primary transition-colors" />
      <div className="pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-primary/30 group-hover:border-primary transition-colors" />

      {/* Top Header Split: Traveler Identity + Wax Seal */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <WaxSealStamp rune={item.sealRune} color={item.sealColor} />
          <div>
            <h4 className="font-display font-bold text-white text-base leading-snug group-hover:text-primary transition-colors">
              {item.name}
            </h4>
            <span className="text-[10px] text-primary/80 font-display uppercase tracking-[0.2em] block">
              {item.title}
            </span>
          </div>
        </div>

        <span className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-mono text-gray-400">
          Seal Verified
        </span>
      </div>

      {/* Narrative Lore Review */}
      <p className="font-serif italic text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 min-h-[58px]">
        &ldquo;{item.text}&rdquo;
      </p>

      {/* Bottom Footer: Realm Origin + Golden Stars */}
      <div className="pt-3 border-t border-primary/15 flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-1 text-primary">
          {Array.from({ length: item.stars }).map((_, idx) => (
            <span key={idx} className="text-xs">
              ✦
            </span>
          ))}
          <span className="text-[9px] text-gray-400 font-mono ml-1.5 uppercase">
            5/5 Sanctum Runes
          </span>
        </div>

        <span className="text-gray-400 font-display uppercase tracking-wider truncate max-w-[150px]">
          {item.realm}
        </span>
      </div>
    </div>
  );
}

export default function HeraldicMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  // Seamless looping marquee data (duplicated for continuous ribbon)
  const row1Items = [...heraldicReviews, ...heraldicReviews];
  const row2Items = [...heraldicReviews.slice().reverse(), ...heraldicReviews.slice().reverse()];

  return (
    <section className="relative w-full py-24 md:py-32 bg-[#0A0807] overflow-hidden border-y border-primary/20 font-body">
      {/* Background Ambience */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-primary/[0.03] rounded-full blur-[160px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-14 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-[10px] sm:text-[11px] font-display font-bold uppercase tracking-[0.3em] mb-4">
          <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
          <span>The Chronicle of Travelers • 21st Infinite Marquee</span>
        </div>

        <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-4">
          Voices of the <span className="gilded-text">Realm</span>
        </h2>

        <p className="font-serif italic text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Inscribed testimonies from knights, archmages, and guildmasters who have broken fast at Café Arcadia&apos;s hearth.
        </p>
      </div>

      {/* ══ Infinite Scrolling Marquee Track ══ */}
      <div
        className="relative w-full overflow-hidden flex flex-col gap-6"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left & Right Gradient Fade Masks */}
        <div className="pointer-events-none absolute top-0 left-0 bottom-0 w-16 sm:w-32 md:w-48 bg-gradient-to-r from-[#0A0807] via-[#0A0807]/90 to-transparent z-20" />
        <div className="pointer-events-none absolute top-0 right-0 bottom-0 w-16 sm:w-32 md:w-48 bg-gradient-to-l from-[#0A0807] via-[#0A0807]/90 to-transparent z-20" />

        {/* Stream 1: Moving Left */}
        <motion.div
          className="flex w-max"
          animate={{
            x: isPaused ? undefined : [0, -1350],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 32,
              ease: "linear",
            },
          }}
        >
          {row1Items.map((item, idx) => (
            <MarqueeCard key={`row1-${item.id}-${idx}`} item={item} />
          ))}
        </motion.div>

        {/* Stream 2: Moving Right (Inverted Pacing) */}
        <motion.div
          className="flex w-max"
          animate={{
            x: isPaused ? undefined : [-1350, 0],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 38,
              ease: "linear",
            },
          }}
        >
          {row2Items.map((item, idx) => (
            <MarqueeCard key={`row2-${item.id}-${idx}`} item={item} />
          ))}
        </motion.div>
      </div>

      {/* Bottom Dispatch Seal Footer */}
      <div className="mt-12 flex items-center justify-center gap-3 text-center px-4 relative z-10">
        <div className="h-px w-12 sm:w-20 bg-primary/30" />
        <div className="flex items-center gap-2 text-primary text-xs font-display uppercase tracking-[0.25em]">
          <Award className="w-4 h-4 text-primary" />
          <span>Royal Seal of Authenticity • 100% Unaltered Chronicle</span>
        </div>
        <div className="h-px w-12 sm:w-20 bg-primary/30" />
      </div>
    </section>
  );
}
