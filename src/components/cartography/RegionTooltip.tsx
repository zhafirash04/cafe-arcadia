"use client";

import { motion } from "framer-motion";
import { Region } from "@/lib/cartographyData";
import { Sparkles, Compass } from "lucide-react";

interface RegionTooltipProps {
  region: Region;
  svgRect: DOMRect | null;
  svgViewBox: { width: number; height: number };
}

export default function RegionTooltip({
  region,
  svgRect,
  svgViewBox,
}: RegionTooltipProps) {
  if (!svgRect) return null;

  const scaleX = svgRect.width / svgViewBox.width;
  const scaleY = svgRect.height / svgViewBox.height;

  const screenX = region.position.x * scaleX + svgRect.left;
  const screenY = region.position.y * scaleY + svgRect.top;

  const tooltipWidth = 260;
  const tooltipHeight = 170;
  const offset = 14;

  // Clamp to viewport
  let left = screenX + offset;
  let top = screenY - tooltipHeight / 2;

  if (left + tooltipWidth > window.innerWidth - 16) {
    left = screenX - tooltipWidth - offset;
  }
  if (top < 16) top = 16;
  if (top + tooltipHeight > window.innerHeight - 16) {
    top = window.innerHeight - tooltipHeight - 16;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 5 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 5 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      style={{
        position: "fixed",
        left,
        top,
        width: tooltipWidth,
        zIndex: 9999,
        pointerEvents: "none",
      }}
      className="rounded-xl bg-[#120F0D]/95 border border-primary/40 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.7)] p-4 text-text-dark font-body"
    >
      <div className="flex items-center justify-between gap-2 mb-1.5 pb-1.5 border-b border-primary/20">
        <span className="font-display text-[9px] text-primary/80 uppercase tracking-[0.25em] font-semibold flex items-center gap-1">
          <Compass className="w-3 h-3 text-primary animate-spin" style={{ animationDuration: "12s" }} />
          {region.realOrigin}
        </span>
        <span className="text-[9px] font-mono text-gray-400">
          {region.elevation.split("m")[0]}m
        </span>
      </div>

      <h4 className="font-display font-bold text-white text-xs leading-snug mb-1">
        {region.fantasyName}
      </h4>

      <div className="flex items-center gap-1 text-[10px] text-primary/90 font-serif italic mb-2">
        <Sparkles className="w-3 h-3 text-primary flex-shrink-0" />
        <span className="truncate">{region.tasteProfile}</span>
      </div>

      <div className="pt-2 border-t border-primary/15 flex items-center justify-between text-[9px] font-display uppercase tracking-wider">
        <span className="text-gray-400">Sacred Roast:</span>
        <span className="text-primary font-bold">{region.brew}</span>
      </div>

      <div className="mt-2 text-[9px] text-center text-primary/60 font-serif italic">
        ✦ Click territory to inspect manuscript ✦
      </div>
    </motion.div>
  );
}
