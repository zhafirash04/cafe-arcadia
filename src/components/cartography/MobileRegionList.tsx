"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Region } from "@/lib/cartographyData";
import {
  Compass,
  SunMedium,
  Calendar,
  Sparkles,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

interface MobileRegionListProps {
  regions: Region[];
  onSelectRegion?: (region: Region) => void;
}

export default function MobileRegionList({ regions }: MobileRegionListProps) {
  const [activeTab, setActiveTab] = useState<string>(regions[0]?.id || "");
  const [expandedCard, setExpandedCard] = useState<string | null>(regions[0]?.id || null);

  const activeRegion = regions.find((r) => r.id === activeTab) || regions[0];

  const toggleExpand = (id: string) => {
    setExpandedCard((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full pb-16 px-4">
      {/* ── Mobile Cartography Header Banner ── */}
      <div className="mb-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-[10px] font-display font-bold uppercase tracking-[0.25em] mb-2">
          <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "20s" }} />
          The 7 Sacred Coffee Kingdoms
        </div>
        <h1 className="font-display font-bold text-2xl text-white tracking-wide">
          Realms Cartography
        </h1>
        <p className="font-serif italic text-xs text-gray-400 max-w-xs mx-auto mt-1">
          Select a kingdom to unveil its terroir lore, altitude, and sacred roasts.
        </p>
      </div>

      {/* ── Realm Fast-Selector Carousel (Horizontal Pills) ── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 scroll-smooth">
        {regions.map((region) => {
          const isSelected = activeTab === region.id;
          return (
            <button
              key={region.id}
              onClick={() => {
                setActiveTab(region.id);
                setExpandedCard(region.id);
              }}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-display tracking-wider uppercase transition-all duration-300 ${
                isSelected
                  ? "bg-primary text-bg-dark font-bold shadow-[0_0_15px_rgba(198,168,124,0.4)] scale-105"
                  : "bg-[#181412] text-gray-400 border border-primary/20 hover:border-primary/40"
              }`}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: isSelected ? "#120F0D" : region.color }}
              />
              <span className="truncate max-w-[130px]">
                {region.fantasyName.replace("The ", "").split(" of ")[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Active Realm Highlight Hero Card ── */}
      {activeRegion && (
        <motion.div
          key={activeRegion.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#1E1916] via-[#161210] to-[#0F0C0A] border border-primary/30 p-5 shadow-2xl mb-8"
        >
          {/* Top Heraldic Badge & Realm Tag */}
          <div className="flex items-center justify-between gap-2 mb-3 pb-3 border-b border-primary/15">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full border border-white/40 shadow-xs"
                style={{ backgroundColor: activeRegion.color }}
              />
              <span className="font-display text-[10px] text-primary/80 uppercase tracking-[0.25em] font-semibold">
                {activeRegion.realOrigin} Realm
              </span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
              {activeRegion.elevation.split("—")[0].trim()}
            </span>
          </div>

          {/* Realm Fantasy Title */}
          <h2 className="font-display font-bold text-xl text-white mb-2 leading-snug">
            {activeRegion.fantasyName}
          </h2>

          {/* Flavor Rune Pill */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-black/40 border border-primary/20 text-[11px] font-serif italic text-primary/90 mb-4">
            <Sparkles className="w-3 h-3 text-primary flex-shrink-0" />
            <span>{activeRegion.tasteProfile}</span>
          </div>

          {/* Lore Preview */}
          <p className="font-serif italic text-gray-300 text-xs leading-relaxed mb-5 bg-black/20 p-3 rounded-lg border-l-2 border-primary/50">
            &ldquo;{activeRegion.lore.trim()}&rdquo;
          </p>

          {/* Grid Spec Indicators */}
          <div className="grid grid-cols-2 gap-2.5 mb-5 text-[11px]">
            <div className="p-2.5 rounded-lg bg-[#120F0D]/80 border border-primary/15">
              <div className="flex items-center gap-1.5 text-primary text-[9px] font-display uppercase tracking-widest mb-0.5">
                <SunMedium className="w-3 h-3" />
                <span>Climate</span>
              </div>
              <span className="text-gray-300 font-sans truncate block">
                {activeRegion.climate.split(",")[0]}
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-[#120F0D]/80 border border-primary/15">
              <div className="flex items-center gap-1.5 text-primary text-[9px] font-display uppercase tracking-widest mb-0.5">
                <Calendar className="w-3 h-3" />
                <span>Harvest</span>
              </div>
              <span className="text-gray-300 font-sans truncate block">
                {activeRegion.harvestSeason.split("(")[0].trim()}
              </span>
            </div>
          </div>

          {/* Direct Codex Action Link */}
          <Link
            href={activeRegion.brewPath}
            className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-primary via-[#D4B98E] to-primary text-bg-dark font-display text-xs font-bold uppercase tracking-[0.2em] shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform"
          >
            <span>Explore {activeRegion.brew}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      )}

      {/* ── Complete Kingdom Grimoire Scroll (Accordion List) ── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1 mb-2">
          <span className="text-[11px] font-display font-bold uppercase tracking-[0.25em] text-primary">
            All 7 Regional Manuscripts
          </span>
          <span className="text-[10px] text-gray-500 font-mono">
            {regions.length} Territories
          </span>
        </div>

        {regions.map((region) => {
          const isExpanded = expandedCard === region.id;
          return (
            <div
              key={`accordion-${region.id}`}
              className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                isExpanded
                  ? "bg-[#181412] border-primary/40 shadow-xl"
                  : "bg-[#14100E]/70 border-primary/15"
              }`}
            >
              {/* Accordion Row Header */}
              <button
                onClick={() => toggleExpand(region.id)}
                className="w-full flex items-center justify-between p-3.5 text-left"
              >
                <div className="flex items-center gap-3 pr-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: region.color }}
                  />
                  <div>
                    <h3 className="font-display font-bold text-xs text-white leading-tight">
                      {region.fantasyName}
                    </h3>
                    <p className="text-[10px] font-serif italic text-gray-400">
                      {region.realOrigin} • {region.brew}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-primary/70 transition-transform duration-300 flex-shrink-0 ${
                    isExpanded ? "rotate-180 text-primary" : ""
                  }`}
                />
              </button>

              {/* Accordion Expanded Detail */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-4 pb-4 pt-1 border-t border-primary/10"
                  >
                    <p className="font-serif text-xs text-gray-300 leading-relaxed mb-3">
                      {region.lore.trim()}
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-gray-400 mb-3 pt-2 border-t border-primary/10">
                      <span className="font-display text-primary">Tasting Notes:</span>
                      <span className="font-serif italic text-gray-300">{region.tasteProfile}</span>
                    </div>

                    <Link
                      href={region.brewPath}
                      className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg border border-primary/30 bg-primary/10 text-primary text-[11px] font-display font-bold uppercase tracking-wider hover:bg-primary/20 transition-colors"
                    >
                      <span>View in The Codex</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
