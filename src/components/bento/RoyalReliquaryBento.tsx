"use client";

import { useState, useRef, MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  Flame,
  Sparkles,
  Compass,
  ArrowRight,
  Plus,
  Check,
} from "lucide-react";

// Individual Bento Spotlight Card wrapper
function BentoCard({
  children,
  className = "",
  glowColor = "rgba(198, 168, 124, 0.15)",
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative overflow-hidden rounded-2xl border border-primary/20 bg-[#120F0D]/90 backdrop-blur-xl transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(198,168,124,0.12)] ${className}`}
    >
      {/* 21st.dev Radial Spotlight on Hover */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, ${glowColor}, transparent 50%)`,
        }}
      />

      {/* Subtle Corner Brackets for Fantasy Relic Styling */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-primary/30 group-hover:border-primary/70 transition-colors" />
      <div className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-primary/30 group-hover:border-primary/70 transition-colors" />
      <div className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-primary/30 group-hover:border-primary/70 transition-colors" />
      <div className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-primary/30 group-hover:border-primary/70 transition-colors" />

      {/* Internal Content */}
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}

export default function RoyalReliquaryBento() {
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (item: {
    id: string;
    name: string;
    price: number;
    image: string;
    tag: string;
  }) => {
    addItem(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <section className="relative w-full py-24 md:py-32 px-4 sm:px-6 lg:px-12 bg-[#0C0A09] overflow-hidden border-y border-primary/20 font-body">
      {/* Background Ambient Starfield Glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/[0.04] rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#8B2500]/[0.05] rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-[10px] sm:text-[11px] font-display font-bold uppercase tracking-[0.3em] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span>The Guild Vault • 21st Reliquary</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight max-w-3xl mb-4">
            The Royal <span className="gilded-text">Reliquary</span> &amp; Artifacts
          </h2>

          <p className="font-serif italic text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed">
            Curated single-origin harvests, live hearth telemetry, and bespoke potion chambers forged by royal decree.
          </p>
        </div>

        {/* ── 21st.dev Bento Grid Matrix (Clean 3-Card Balanced Layout) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* ═══ CARD 1: Master Single-Origin Roast Spotlight (Span 12 -> 7) ═══ */}
          <BentoCard
            className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between"
            glowColor="rgba(212, 175, 55, 0.2)"
          >
            {/* Top Badges */}
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-[10px] font-display font-bold uppercase tracking-widest border border-primary/40">
                  Master Origin Spotlight
                </span>
                <span className="px-2.5 py-1 rounded-full bg-red-950/60 text-red-300 text-[10px] font-display font-semibold uppercase tracking-wider border border-red-800/40 flex items-center gap-1">
                  <Flame className="w-3 h-3 text-red-400 animate-pulse" />
                  Volcanic Flame
                </span>
              </div>
              <span className="text-[11px] font-mono text-gray-400">
                HARVEST: #ARC-892
              </span>
            </div>

            {/* Middle Product Visual + Details Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center my-auto">
              <div className="relative aspect-square rounded-xl overflow-hidden border border-primary/25 bg-[#171311] shadow-2xl group-hover:border-primary/50 transition-all">
                <Image
                  src="/images/dark-roast.png"
                  alt="Dragon's Breath Dark Roast"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 border border-primary/30 backdrop-blur-md">
                  <Flame className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[10px] font-display font-bold text-white tracking-wider">
                    Potency Level IV
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <span className="text-primary font-display text-[10px] uppercase tracking-[0.25em] mb-1 font-semibold">
                  Volcanic Kefa Highlands
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2 leading-snug">
                  Dragon&apos;s Breath
                </h3>
                <p className="font-serif italic text-sm text-gray-300 leading-relaxed mb-4">
                  Extracted from cherries dried atop smoking basalt. Rich dark cacao, smoky embers, and sweet wild molasses.
                </p>

                {/* Flavor Runes */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {["Dark Cocoa", "Smoky Ash", "Wild Molasses"].map((note) => (
                    <span
                      key={note}
                      className="px-2 py-0.5 rounded-sm bg-primary/10 border border-primary/20 text-[10px] font-display text-primary/90 uppercase tracking-wider"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-display font-bold text-primary">
                    18 GP
                  </span>
                  <span className="text-xs text-gray-400 font-serif">
                    (Gold Pieces)
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-primary/15 flex flex-wrap items-center justify-between gap-4 mt-6">
              <div className="flex items-center gap-2 text-[11px] text-gray-400 font-display uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Available In Roastery</span>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/codex/dragons-breath"
                  className="px-4 py-2 text-[11px] font-display uppercase tracking-widest text-primary hover:text-white transition-colors"
                >
                  Read Grimoire →
                </Link>
                <button
                  onClick={() =>
                    handleQuickAdd({
                      id: "dragons-breath",
                      name: "Dragon's Breath",
                      price: 18,
                      image: "/images/dark-roast.png",
                      tag: "Dark Roast",
                    })
                  }
                  className="px-4 py-2 rounded-lg bg-primary text-bg-dark text-xs font-display font-bold uppercase tracking-widest hover:bg-[#D4B98E] transition-all flex items-center gap-1.5 shadow-lg shadow-primary/20 cursor-pointer"
                >
                  {addedId === "dragons-breath" ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added!</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Acquire (18 GP)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </BentoCard>

          {/* ═══ RIGHT COLUMN: 2 Stacked Specialty Cards (Span 12 -> 5) ═══ */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* CARD 2: Live Roastery Telemetry & Hearth Status */}
            <BentoCard
              className="p-6 sm:p-7 flex flex-col justify-between flex-1"
              glowColor="rgba(255, 140, 0, 0.18)"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <span className="text-[10px] font-display font-bold uppercase tracking-[0.25em] text-primary">
                      Hearth Telemetry
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-gray-500 uppercase">
                    Live Feed
                  </span>
                </div>

                <h4 className="font-display font-bold text-lg text-white mb-1.5">
                  Dragon-Flame Pyrolysis
                </h4>
                <p className="font-serif italic text-xs text-gray-300 leading-relaxed mb-4">
                  Copper chamber monitored at optimal atmospheric density and bean surface velocity.
                </p>

                {/* Telemetry Metric Bars */}
                <div className="grid grid-cols-2 gap-3 mb-2">
                  <div className="p-3 rounded-lg bg-black/40 border border-primary/15">
                    <span className="text-[9px] font-display text-gray-400 uppercase tracking-widest block mb-1">
                      Hearth Temp
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-mono font-bold text-amber-400">
                        418.5°F
                      </span>
                      <span className="text-[10px] text-amber-400/80">▲ Flame</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-black/40 border border-primary/15">
                    <span className="text-[9px] font-display text-gray-400 uppercase tracking-widest block mb-1">
                      Elevation
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-mono font-bold text-primary">
                        2,200m
                      </span>
                      <span className="text-[10px] text-primary/80">Highland</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-primary/15 flex items-center justify-between text-[10px] text-gray-400 font-mono mt-2">
                <span>Next Drop: 4 Bells</span>
                <span className="text-primary font-display font-bold">100% ETHICAL TRADE</span>
              </div>
            </BentoCard>

            {/* CARD 3: The Cartography & Origin Atlas Portal */}
            <BentoCard
              className="p-6 sm:p-7 flex flex-col justify-between flex-1"
              glowColor="rgba(212, 175, 55, 0.18)"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-primary" />
                    <span className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-primary">
                      Kingdom Map
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-emerald-400">
                    7 Sacred Realms
                  </span>
                </div>

                <h4 className="font-display font-bold text-lg text-white mb-1.5">
                  The Known Realms
                </h4>
                <p className="font-serif italic text-xs text-gray-300 leading-relaxed mb-4">
                  Explore the interactive illuminated cartography of our sacred coffee origin territories.
                </p>
              </div>

              <Link
                href="/cartography"
                className="inline-flex items-center justify-between w-full pt-3 border-t border-primary/15 text-xs font-display font-bold uppercase tracking-widest text-primary hover:text-white transition-colors group/link"
              >
                <span>Open Cartography</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </BentoCard>
          </div>
        </div>
      </div>
    </section>
  );
}
