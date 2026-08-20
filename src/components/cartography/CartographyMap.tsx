"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { regions, Region } from "@/lib/cartographyData";
import RegionPath from "./RegionPath";
import RegionTooltip from "./RegionTooltip";
import ChroniclePanel from "./ChroniclePanel";
import MapDecorations from "./MapDecorations";
import MobileRegionList from "./MobileRegionList";
import {
  Compass,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";

const VIEWBOX_WIDTH = 1200;
const VIEWBOX_HEIGHT = 700;

export default function CartographyMap() {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<Region | null>(null);
  const [svgRect, setSvgRect] = useState<DOMRect | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const svgWrapperRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Zoom / pan state for Framer Motion
  const [scale, setScale] = useState(1);
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const updateSvgRect = useCallback(() => {
    if (svgRef.current) {
      setSvgRect(svgRef.current.getBoundingClientRect());
    }
  }, []);

  useEffect(() => {
    updateSvgRect();
    window.addEventListener("resize", updateSvgRect);
    window.addEventListener("scroll", updateSvgRect);
    return () => {
      window.removeEventListener("resize", updateSvgRect);
      window.removeEventListener("scroll", updateSvgRect);
    };
  }, [updateSvgRect]);

  const resetView = useCallback(() => {
    setSelectedRegion(null);
    setScale(1);
    setTranslateX(0);
    setTranslateY(0);
  }, []);

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.4, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => {
      const next = Math.max(prev - 0.4, 1);
      if (next === 1) {
        setTranslateX(0);
        setTranslateY(0);
      }
      return next;
    });
  };

  const handleRegionClick = useCallback(
    (region: Region) => {
      if (selectedRegion?.id === region.id) {
        resetView();
        return;
      }
      setSelectedRegion(region);

      // Calculate zoom centre offset
      const rect = svgWrapperRef.current?.getBoundingClientRect();
      if (!rect) return;
      const containerW = rect.width;
      const containerH = rect.height;
      const scaleX = containerW / VIEWBOX_WIDTH;
      const scaleY = containerH / VIEWBOX_HEIGHT;
      const displayScale = Math.min(scaleX, scaleY);

      const zoomLevel = 2.1;
      const regionScreenX = region.position.x * displayScale;
      const regionScreenY = region.position.y * displayScale;
      const tx = containerW / 2 - regionScreenX * zoomLevel;
      const ty = containerH / 2 - regionScreenY * zoomLevel;

      setScale(zoomLevel);
      setTranslateX(tx);
      setTranslateY(ty);
    },
    [selectedRegion, resetView]
  );

  // Escape key to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") resetView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resetView]);

  const hoveredRegionData = hoveredRegion
    ? regions.find((r) => r.id === hoveredRegion) ?? null
    : null;

  if (isMobile) {
    return <MobileRegionList regions={regions} />;
  }

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* ── Top Cartography Control Ribbon ── */}
      <div className="w-full flex flex-wrap items-center justify-between gap-4 mb-4 px-2">
        {/* Left Status & Territory Counter */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#161210] border border-primary/30 backdrop-blur-md">
            <Compass className="w-4 h-4 text-primary animate-spin" style={{ animationDuration: "25s" }} />
            <span className="font-display text-[11px] text-primary uppercase tracking-[0.25em] font-bold">
              The Known Realms of Arcadia
            </span>
          </div>
          <span className="text-[11px] font-serif italic text-gray-400">
            {regions.length} Sacred Origin Kingdoms
          </span>
        </div>

        {/* Center Quick Territory Jump Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto bg-[#14100E]/90 p-1 rounded-full border border-primary/20 backdrop-blur-md">
          <button
            onClick={() => resetView()}
            className={`px-3 py-1 rounded-full text-[10px] font-display uppercase tracking-wider transition-all ${
              !selectedRegion
                ? "bg-primary text-bg-dark font-bold shadow-[0_0_10px_rgba(198,168,124,0.4)]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Full Map
          </button>
          {regions.map((r) => {
            const isSelected = selectedRegion?.id === r.id;
            return (
              <button
                key={r.id}
                onClick={() => handleRegionClick(r)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-display uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-primary text-bg-dark font-bold shadow-[0_0_10px_rgba(198,168,124,0.4)]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: r.color }} />
                <span className="truncate max-w-[85px]">{r.realOrigin}</span>
              </button>
            );
          })}
        </div>

        {/* Right Zoom / Reset Action HUD */}
        <div className="flex items-center gap-1.5 bg-[#14100E]/90 p-1 rounded-xl border border-primary/20 backdrop-blur-md">
          <button
            onClick={handleZoomIn}
            title="Zoom In"
            className="p-1.5 rounded-lg text-primary hover:bg-primary/20 transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleZoomOut}
            title="Zoom Out"
            className="p-1.5 rounded-lg text-primary hover:bg-primary/20 transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={resetView}
            title="Reset View"
            className="p-1.5 rounded-lg text-primary hover:bg-primary/20 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Main Interactive SVG Map Canvas ── */}
      <div
        ref={svgWrapperRef}
        className="relative w-full overflow-hidden rounded-2xl border border-primary/30 shadow-[0_20px_60px_rgba(0,0,0,0.8)] bg-[#0A0D14]"
        style={{ aspectRatio: `${VIEWBOX_WIDTH} / ${VIEWBOX_HEIGHT}` }}
      >
        <motion.div
          className="w-full h-full origin-top-left"
          animate={{ scale, x: translateX, y: translateY }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          style={{ transformOrigin: "0 0" }}
        >
          <svg
            ref={svgRef}
            viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            style={{ display: "block" }}
          >
            {/* Layer 1 — Ocean water & Medieval Map Decorations */}
            <MapDecorations />

            {/* Layer 2 — Region Landmasses & Territory Sigils */}
            {regions.map((region) => (
              <RegionPath
                key={region.id}
                region={region}
                isSelected={selectedRegion?.id === region.id}
                onHover={setHoveredRegion}
                onClick={handleRegionClick}
              />
            ))}

            {/* Layer 3 — Illuminated Gothic Realm Name Banners */}
            {regions.map((region) => {
              const isHovered = hoveredRegion === region.id;
              const isSelected = selectedRegion?.id === region.id;
              return (
                <g key={`label-group-${region.id}`} pointerEvents="none">
                  {/* Label Background Ribbon */}
                  <rect
                    x={region.position.x - 70}
                    y={region.position.y - 42}
                    width="140"
                    height="20"
                    rx="4"
                    fill="#0D0A08"
                    fillOpacity="0.85"
                    stroke="#C6A87C"
                    strokeWidth={isHovered || isSelected ? "1" : "0.5"}
                    strokeOpacity={isHovered || isSelected ? "0.9" : "0.4"}
                  />
                  <text
                    x={region.position.x}
                    y={region.position.y - 28}
                    textAnchor="middle"
                    fontFamily="'Cinzel', serif"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={isHovered || isSelected ? "#FFF5E6" : "#C6A87C"}
                    letterSpacing="1.2"
                    style={{ userSelect: "none" }}
                  >
                    {region.fantasyName.replace("The ", "").split(" of ")[0].toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* Click-outside overlay when zoomed */}
        {selectedRegion && (
          <div
            className="absolute inset-0 cursor-zoom-out"
            style={{ zIndex: 1 }}
            onClick={resetView}
          />
        )}
      </div>

      {/* Floating Tooltip during Hover */}
      <AnimatePresence>
        {hoveredRegionData && !selectedRegion && (
          <RegionTooltip
            key={hoveredRegionData.id}
            region={hoveredRegionData}
            svgRect={svgRect}
            svgViewBox={{ width: VIEWBOX_WIDTH, height: VIEWBOX_HEIGHT }}
          />
        )}
      </AnimatePresence>

      {/* Interactive Medieval Chronicle Slideout */}
      <ChroniclePanel region={selectedRegion} onClose={resetView} />
    </div>
  );
}
