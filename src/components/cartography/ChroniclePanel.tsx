"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Region } from "@/lib/cartographyData";
import {
  X,
  Mountain,
  SunMedium,
  Calendar,
  Sparkles,
  ArrowRight,
  Compass,
} from "lucide-react";

interface ChroniclePanelProps {
  region: Region | null;
  onClose: () => void;
}

export default function ChroniclePanel({ region, onClose }: ChroniclePanelProps) {
  return (
    <AnimatePresence>
      {region && (
        <motion.aside
          initial={{ x: 420, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 420, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed right-0 top-0 h-full w-[400px] max-w-[90vw] z-50 overflow-y-auto bg-gradient-to-b from-[#161210] via-[#120F0D] to-[#0A0807] border-l border-primary/30 text-text-dark shadow-[-20px_0_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
        >
          {/* Header Banner & Close Button */}
          <div className="relative p-6 pt-16 border-b border-primary/20 bg-gradient-to-b from-primary/10 to-transparent">
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close chronicle"
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center bg-[#1A1513] border border-primary/30 text-primary hover:border-primary hover:bg-primary/20 transition-all cursor-pointer shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-[10px] font-display font-semibold uppercase tracking-[0.25em] mb-3">
              <Compass className="w-3 h-3 text-primary animate-pulse" />
              <span>{region.realOrigin} Territory</span>
            </div>

            <h2 className="font-display font-bold text-2xl text-white leading-tight mb-1">
              {region.fantasyName}
            </h2>

            <p className="font-serif italic text-xs text-gray-400">
              Preserved in the Royal Archives of Café Arcadia
            </p>
          </div>

          {/* Content Body */}
          <div className="p-6 space-y-6">
            {/* Alchemical Flavor Profile */}
            <div className="p-4 rounded-xl bg-black/40 border border-primary/25 shadow-inner">
              <div className="flex items-center gap-2 text-primary font-display text-[10px] font-bold uppercase tracking-[0.25em] mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Terroir Flavor Runes</span>
              </div>
              <p className="font-serif italic text-base text-white/90">
                {region.tasteProfile}
              </p>
            </div>

            {/* Geographical Specs Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#181412] border border-primary/15">
                <div className="flex items-center gap-1.5 text-primary text-[9px] font-display uppercase tracking-widest mb-1">
                  <Mountain className="w-3.5 h-3.5" />
                  <span>Altitude</span>
                </div>
                <span className="text-xs font-sans text-gray-200 font-medium leading-snug block">
                  {region.elevation}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#181412] border border-primary/15">
                <div className="flex items-center gap-1.5 text-primary text-[9px] font-display uppercase tracking-widest mb-1">
                  <SunMedium className="w-3.5 h-3.5" />
                  <span>Climate</span>
                </div>
                <span className="text-xs font-sans text-gray-200 font-medium leading-snug block">
                  {region.climate}
                </span>
              </div>

              <div className="col-span-2 p-3.5 rounded-xl bg-[#181412] border border-primary/15">
                <div className="flex items-center gap-1.5 text-primary text-[9px] font-display uppercase tracking-widest mb-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Harvest Cycle</span>
                </div>
                <span className="text-xs font-sans text-gray-200 font-medium leading-snug block">
                  {region.harvestSeason}
                </span>
              </div>
            </div>

            {/* Narrative Lore */}
            <div className="p-4 rounded-xl bg-[#14100E] border-l-2 border-primary/60 border border-primary/15">
              <span className="block text-[10px] font-display uppercase tracking-[0.25em] text-primary/80 mb-2">
                Monastic Chronicle
              </span>
              <p className="font-serif text-sm text-gray-300 leading-relaxed drop-cap">
                {region.lore.trim()}
              </p>
            </div>

            {/* Sacred Roast Link CTA */}
            <div className="pt-2">
              <Link
                href={region.brewPath}
                className="group relative flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xs bg-gradient-to-r from-primary via-[#D4B98E] to-primary text-bg-dark font-display text-xs font-bold uppercase tracking-[0.22em] shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
              >
                <span>Examine {region.brew} In Codex</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
