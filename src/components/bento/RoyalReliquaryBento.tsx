"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import ScrollAnimation from "@/components/ScrollAnimation";
import {
  Flame,
  Sparkles,
  Compass,
  ArrowRight,
  Plus,
  Check,
} from "lucide-react";

const tastingNotes = ["Dark Cocoa", "Smoky Ash", "Wild Molasses"];

const sacredRealms = [
  { name: "Kefa Highlands", type: "Volcanic", alt: "2,200 m" },
  { name: "King's Valley", type: "Meadow", alt: "480 m" },
  { name: "Ancient Canopy", type: "Mistwood", alt: "1,100 m" },
];

/* Reliquary panel: crisp-edged parchment plate with a hairline gold frame.
   Reveals on scroll and gently lifts on hover to stay lively without breaking
   the equal-height layout (transform/opacity only). */
function ReliquaryPanel({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
      whileHover={{ y: -5 }}
      className={`group relative flex flex-col overflow-hidden border border-primary/20 bg-[#161311] shadow-[0_24px_60px_-40px_rgba(0,0,0,0.9)] transition-colors duration-500 hover:border-primary/45 ${className}`}
    >
      {/* Top-edge gilded glint that sweeps across on hover */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="h-full w-1/2 -translate-x-full group-hover:translate-x-[200%] transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-primary/80 to-transparent" />
      </div>
      {children}
    </motion.article>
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
    <section className="relative w-full py-20 md:py-28 px-4 sm:px-6 lg:px-12 bg-[#0C0A09] overflow-hidden border-y border-primary/20 font-body">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[520px] bg-primary/[0.035] rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <ScrollAnimation className="flex flex-col items-center text-center mb-14 md:mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="hidden sm:block h-px w-10 lg:w-16 bg-gradient-to-r from-transparent to-primary/50" />
            <span className="inline-flex items-center gap-2 font-display text-primary text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.32em]">
              <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
              The Guild Vault · 21st Reliquary
            </span>
            <span className="hidden sm:block h-px w-10 lg:w-16 bg-gradient-to-l from-transparent to-primary/50" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight max-w-3xl mb-4">
            The Royal <span className="gilded-text">Reliquary</span> &amp; Artifacts
          </h2>

          <p className="font-serif italic text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed">
            Curated single-origin harvests, live hearth telemetry, and bespoke potion chambers forged by royal decree.
          </p>
        </ScrollAnimation>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* ═══ CARD 1 · Featured Reliquary Relic (Span 12 → 7) ═══ */}
          <ReliquaryPanel className="lg:col-span-7" delay={0.08}>
            {/* Header band */}
            <div className="flex items-center justify-between gap-4 px-6 sm:px-9 pt-6 sm:pt-7 pb-4 border-b border-primary/15">
              <span className="flex items-center gap-2 font-display text-primary text-[10px] font-bold uppercase tracking-[0.3em]">
                <span className="text-primary/60 font-serif">✦</span>
                Master Origin Spotlight
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-primary/60 uppercase">
                Harvest № ARC-892
              </span>
            </div>

            {/* Body */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-5 items-stretch">
              {/* Reliquary image */}
              <div className="md:col-span-2 relative min-h-[220px] md:min-h-0 overflow-hidden bg-[#120F0D] border-b md:border-b-0 md:border-r border-primary/20">
                <Image
                  src="/images/dark-roast.jpg"
                  alt="Dragon's Breath Dark Roast"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-black/80 border border-primary/30 backdrop-blur-md">
                  <Flame className="w-3.5 h-3.5 text-primary" />
                  <span className="font-display text-[10px] font-bold text-white tracking-widest uppercase">
                    Potency Level IV
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="md:col-span-3 flex flex-col justify-center px-6 sm:px-9 py-8">
                <span className="flex items-center gap-2 font-display text-[10px] font-bold uppercase tracking-[0.28em] text-primary">
                  <span className="h-px w-6 bg-primary/50" />
                  Volcanic Kefa Highlands
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mt-3">
                  Dragon&apos;s Breath
                </h3>

                <div className="flex flex-wrap gap-x-3 gap-y-1 py-3 my-5 border-y border-primary/15 font-display text-[10px] uppercase tracking-[0.18em] text-primary/85">
                  {tastingNotes.map((note, idx) => (
                    <span key={note} className="flex items-center gap-3">
                      {note}
                      {idx < tastingNotes.length - 1 && (
                        <span className="text-primary/35 font-serif text-xs">✦</span>
                      )}
                    </span>
                  ))}
                </div>

                <p className="font-serif italic text-sm text-gray-300 leading-relaxed">
                  Cherries dried atop smoking basalt — a dark cup of cacao and embers, finished with wild molasses.
                </p>

                <div className="flex items-baseline gap-2 mt-6">
                  <span className="font-display text-2xl font-bold text-primary">18 GP</span>
                  <span className="font-serif italic text-xs text-gray-400">(Gold Pieces)</span>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 sm:px-9 py-5 border-t border-primary/15">
              <div className="flex items-center gap-2 font-display text-[10px] uppercase tracking-[0.2em] text-gray-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Available in Roastery
              </div>

              <div className="flex items-center gap-5">
                <Link
                  href="/codex/dragons-breath"
                  className="group/link inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:text-white"
                >
                  Read Grimoire
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                </Link>
                <button
                  onClick={() =>
                    handleQuickAdd({
                      id: "dragons-breath",
                      name: "Dragon's Breath",
                      price: 18,
                      image: "/images/dark-roast.jpg",
                      tag: "Dark Roast",
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-primary bg-primary font-display text-[11px] font-bold uppercase tracking-[0.18em] text-bg-dark transition-colors duration-300 hover:bg-transparent hover:text-primary cursor-pointer"
                >
                  {addedId === "dragons-breath" ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Acquire · 18 GP</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </ReliquaryPanel>

          {/* ═══ RIGHT COLUMN · 2 Stacked Tiles (Span 12 → 5) ═══ */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:gap-8">
            {/* CARD 2 · Hearth Telemetry */}
            <ReliquaryPanel className="flex-1 lg:min-h-[300px]" delay={0.16}>
              <div className="flex-1 px-6 sm:px-8 pt-5 pb-0">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="flex items-center gap-2 font-display text-primary text-[10px] font-bold uppercase tracking-[0.28em]">
                    <Flame className="w-3.5 h-3.5 text-primary" />
                    Hearth Telemetry
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.2em] text-emerald-400 uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live
                  </span>
                </div>

                <h4 className="font-display text-lg font-bold text-white leading-snug mb-1.5">
                  Dragon-Flame Pyrolysis
                </h4>
                <p className="font-serif italic text-xs text-gray-300 leading-relaxed mb-3">
                  Copper chamber held at optimal atmospheric density and bean surface velocity.
                </p>

                {/* Framed stat plaque */}
                <div className="border border-primary/20 bg-[#120F0D] p-3.5">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <span className="block font-display text-[9px] uppercase tracking-[0.25em] text-primary/70 mb-1">
                        Hearth Temp
                      </span>
                      <span className="font-mono text-2xl font-bold text-amber-400">418.5°F</span>
                    </div>
                    <div className="text-right">
                      <span className="block font-display text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-1">
                        Elevation
                      </span>
                      <span className="font-mono text-sm font-bold text-primary">2,200 m</span>
                    </div>
                  </div>

                  <div className="my-2 h-px bg-primary/15" />

                  <div className="flex items-center justify-between font-mono text-[10px] text-gray-400">
                    <span>▲ Flame Stable</span>
                    <span>Batch <span className="text-primary">ARC-892</span></span>
                  </div>
                </div>
              </div>

              <div className="mt-3 px-6 sm:px-8 py-3 border-t border-primary/15 flex items-center justify-between font-mono text-[10px] text-gray-400 uppercase tracking-[0.15em]">
                <span>Next Drop: 4 Bells</span>
                <span className="font-display font-bold text-primary tracking-[0.2em]">
                  100% Ethical Trade
                </span>
              </div>
            </ReliquaryPanel>

            {/* CARD 3 · Cartography Atlas */}
            <ReliquaryPanel className="flex-1 lg:min-h-[300px]" delay={0.24}>
              <div className="flex-1 px-6 sm:px-8 pt-5 pb-0">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="flex items-center gap-2 font-display text-primary text-[10px] font-bold uppercase tracking-[0.28em]">
                    <Compass className="w-3.5 h-3.5 text-primary" />
                    Kingdom Map
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.2em] text-emerald-400 uppercase">
                    7 Sacred Realms
                  </span>
                </div>

                <h4 className="font-display text-lg font-bold text-white leading-snug mb-1.5">
                  The Known Realms
                </h4>
                <p className="font-serif italic text-xs text-gray-300 leading-relaxed mb-3">
                  Illuminated cartography of our sacred coffee territories.
                </p>

                {/* Realm registry */}
                <div className="border border-primary/20 bg-[#120F0D] px-4 sm:px-5 py-1">
                  {sacredRealms.map((realm) => (
                    <div
                      key={realm.name}
                      className="flex items-center justify-between gap-3 py-2 border-b border-primary/10 last:border-0"
                    >
                      <span className="font-serif italic text-xs text-gray-200">
                        {realm.name}
                      </span>
                      <span className="font-display text-[9px] uppercase tracking-[0.2em] text-gray-400">
                        {realm.type}
                      </span>
                      <span className="font-mono text-[10px] text-primary/80">{realm.alt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/cartography"
                className="group/link mt-3 inline-flex items-center justify-between gap-3 px-6 sm:px-8 py-3 border-t border-primary/15 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-primary transition-colors hover:bg-primary/5 hover:text-white"
              >
                <span>Open Cartography</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
              </Link>
            </ReliquaryPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
