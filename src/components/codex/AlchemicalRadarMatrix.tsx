"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Flame, SunMedium, Coffee, Zap, Flower2, Trees } from "lucide-react";

export interface SensoryProfile {
  flameRoast: number; // 0 - 100
  acidity: number;    // 0 - 100
  body: number;       // 0 - 100
  floral: number;     // 0 - 100
  sweetness: number;  // 0 - 100
  spice: number;      // 0 - 100
}

interface AlchemicalRadarMatrixProps {
  productName: string;
  category?: string;
  customProfile?: SensoryProfile;
  originRealm?: string;
}

const AXIS_CONFIG = [
  { key: "flameRoast", label: "Flame Roast", angle: -90, icon: Flame, desc: "Intensity of dragon fire pyrolysis" },
  { key: "acidity", label: "Acidity", angle: -30, icon: Zap, desc: "Crisp mountain fruit vibrancy" },
  { key: "sweetness", label: "Sweetness", angle: 30, icon: SunMedium, desc: "Caramelized honey & cane sugars" },
  { key: "spice", label: "Spice & Oak", angle: 90, icon: Trees, desc: "Aromatic oak embers & warm bark" },
  { key: "body", label: "Body & Density", angle: 150, icon: Coffee, desc: "Velvet mouthfeel & viscosity" },
  { key: "floral", label: "Floral Bloom", angle: 210, icon: Flower2, desc: "High peak jasmine & chamomile" },
];

export function deriveSensoryProfile(name: string, category: string = "roast"): SensoryProfile {
  const lower = name.toLowerCase();

  if (lower.includes("dragon")) {
    return { flameRoast: 95, acidity: 35, body: 90, floral: 20, sweetness: 60, spice: 85 };
  }
  if (lower.includes("golden") || lower.includes("knight")) {
    return { flameRoast: 55, acidity: 50, body: 75, floral: 40, sweetness: 90, spice: 45 };
  }
  if (lower.includes("elf") || lower.includes("morning")) {
    return { flameRoast: 25, acidity: 85, body: 40, floral: 95, sweetness: 70, spice: 20 };
  }
  if (lower.includes("void")) {
    return { flameRoast: 90, acidity: 15, body: 95, floral: 10, sweetness: 50, spice: 75 };
  }
  if (lower.includes("mystic") || lower.includes("green")) {
    return { flameRoast: 20, acidity: 60, body: 50, floral: 90, sweetness: 65, spice: 35 };
  }
  if (lower.includes("chamomile") || lower.includes("healer")) {
    return { flameRoast: 15, acidity: 40, body: 35, floral: 95, sweetness: 80, spice: 30 };
  }
  if (category === "cold-brew") {
    return { flameRoast: 70, acidity: 20, body: 85, floral: 35, sweetness: 80, spice: 50 };
  }
  if (category === "elixir") {
    return { flameRoast: 20, acidity: 65, body: 45, floral: 90, sweetness: 75, spice: 40 };
  }

  // Default balanced alchemy profile
  return { flameRoast: 60, acidity: 55, body: 65, floral: 50, sweetness: 70, spice: 50 };
}

export default function AlchemicalRadarMatrix({
  productName,
  category = "roast",
  customProfile,
  originRealm,
}: AlchemicalRadarMatrixProps) {
  const profile = customProfile || deriveSensoryProfile(productName, category);
  const [hoveredAxis, setHoveredAxis] = useState<string | null>(null);

  const CENTER_X = 175;
  const CENTER_Y = 175;
  const RADIUS = 115;
  const LEVELS = [0.25, 0.5, 0.75, 1.0];

  // Helper to convert polar coordinates to Cartesian
  const getPoint = (angleDeg: number, distance: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: CENTER_X + distance * Math.cos(rad),
      y: CENTER_Y + distance * Math.sin(rad),
    };
  };

  // Generate web grid polygon points for a given scale (0 to 1)
  const getGridPolygonPoints = (scale: number) => {
    return AXIS_CONFIG.map((axis) => {
      const p = getPoint(axis.angle, RADIUS * scale);
      return `${p.x},${p.y}`;
    }).join(" ");
  };

  // Generate the actual product's sensory polygon
  const dataPolygonPoints = AXIS_CONFIG.map((axis) => {
    const value = profile[axis.key as keyof SensoryProfile] || 50;
    const p = getPoint(axis.angle, RADIUS * (value / 100));
    return `${p.x},${p.y}`;
  }).join(" ");

  const activeAxisData = AXIS_CONFIG.find((a) => a.key === hoveredAxis);

  return (
    <div className="w-full rounded-2xl bg-[#14100E] border border-primary/25 p-6 md:p-8 shadow-2xl relative overflow-hidden font-body">
      {/* Background ambient gold sheen */}
      <div className="pointer-events-none absolute -top-10 -right-10 w-64 h-64 bg-primary/[0.04] rounded-full blur-[80px]" />

      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-primary/15">
        <div>
          <div className="flex items-center gap-2 text-primary font-display text-[10px] font-bold uppercase tracking-[0.25em] mb-1">
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span>Alchemical Sensory Matrix</span>
          </div>
          <h3 className="font-display font-bold text-white text-lg sm:text-xl">
            Flavor Rune Radar
          </h3>
        </div>

        {originRealm && (
          <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-[10px] font-display uppercase tracking-widest">
            {originRealm}
          </span>
        )}
      </div>

      {/* Main Radar Display Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: SVG Hexagonal Radar */}
        <div className="lg:col-span-7 flex items-center justify-center relative">
          <svg
            viewBox="0 0 350 350"
            className="w-full max-w-[340px] aspect-square overflow-visible"
          >
            {/* Defs for gradients & filters */}
            <defs>
              <radialGradient id="radarRadialGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#C6A87C" stopOpacity="0.25" />
                <stop offset="60%" stopColor="#8B2500" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#14100E" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="polygonGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFE4A0" stopOpacity="0.5" />
                <stop offset="50%" stopColor="#C6A87C" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#8B2500" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Background Circular Area */}
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={RADIUS}
              fill="url(#radarRadialGlow)"
            />

            {/* Hexagonal Web Grid Rings */}
            {LEVELS.map((lvl, idx) => (
              <polygon
                key={`grid-ring-${idx}`}
                points={getGridPolygonPoints(lvl)}
                fill="none"
                stroke="#C6A87C"
                strokeWidth={idx === LEVELS.length - 1 ? "1.2" : "0.5"}
                strokeOpacity={idx === LEVELS.length - 1 ? 0.4 : 0.18}
                strokeDasharray={idx === LEVELS.length - 1 ? "none" : "2,3"}
              />
            ))}

            {/* Radial Spokes / Axis Lines */}
            {AXIS_CONFIG.map((axis) => {
              const p = getPoint(axis.angle, RADIUS);
              return (
                <line
                  key={`spoke-${axis.key}`}
                  x1={CENTER_X}
                  y1={CENTER_Y}
                  x2={p.x}
                  y2={p.y}
                  stroke="#C6A87C"
                  strokeWidth="0.75"
                  strokeOpacity="0.25"
                />
              );
            })}

            {/* Data Polygon Fill (Animated with Framer Motion) */}
            <motion.polygon
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              points={dataPolygonPoints}
              fill="url(#polygonGold)"
              stroke="#D4AF37"
              strokeWidth="2"
              className="filter drop-shadow-[0_0_12px_rgba(212,175,55,0.4)]"
            />

            {/* Node Vertices on the Sensory Polygon */}
            {AXIS_CONFIG.map((axis) => {
              const value = profile[axis.key as keyof SensoryProfile] || 50;
              const p = getPoint(axis.angle, RADIUS * (value / 100));
              const isHovered = hoveredAxis === axis.key;

              return (
                <g
                  key={`vertex-${axis.key}`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredAxis(axis.key)}
                  onMouseLeave={() => setHoveredAxis(null)}
                >
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isHovered ? "6" : "3.5"}
                    fill={isHovered ? "#FFF5E6" : "#D4AF37"}
                    stroke="#14100E"
                    strokeWidth="1.5"
                    className="transition-all duration-200"
                  />
                  {isHovered && (
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="10"
                      fill="none"
                      stroke="#D4AF37"
                      strokeWidth="1"
                      strokeOpacity="0.6"
                      className="animate-ping"
                    />
                  )}
                </g>
              );
            })}

            {/* Axis Label Nodes around the Perimeter */}
            {AXIS_CONFIG.map((axis) => {
              const labelPoint = getPoint(axis.angle, RADIUS + 24);
              const isHovered = hoveredAxis === axis.key;

              return (
                <g
                  key={`label-${axis.key}`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredAxis(axis.key)}
                  onMouseLeave={() => setHoveredAxis(null)}
                >
                  <text
                    x={labelPoint.x}
                    y={labelPoint.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={isHovered ? "#FFF5E6" : "#C6A87C"}
                    fontFamily="'Cinzel', serif"
                    fontSize="9.5"
                    fontWeight={isHovered ? "700" : "600"}
                    letterSpacing="0.5"
                    className="transition-colors duration-200 select-none"
                  >
                    {axis.label.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right: Interactive Sensory Dimension Breakdown */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-4">
          <div className="space-y-2">
            {AXIS_CONFIG.map((axis) => {
              const val = profile[axis.key as keyof SensoryProfile] || 50;
              const isSelected = hoveredAxis === axis.key;

              return (
                <div
                  key={axis.key}
                  onMouseEnter={() => setHoveredAxis(axis.key)}
                  onMouseLeave={() => setHoveredAxis(null)}
                  className={`p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-primary/20 border-primary shadow-[0_0_15px_rgba(198,168,124,0.2)]"
                      : "bg-[#0E0C0A] border-primary/15 hover:border-primary/40"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-display uppercase tracking-wider mb-1.5">
                    <span className="flex items-center gap-2 text-gray-300">
                      <axis.icon className={`w-3.5 h-3.5 ${isSelected ? "text-primary" : "text-primary/70"}`} />
                      <span className={isSelected ? "text-primary font-bold" : ""}>
                        {axis.label}
                      </span>
                    </span>
                    <span className="font-mono font-bold text-primary">
                      {val}%
                    </span>
                  </div>

                  {/* Progress fill bar */}
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isSelected
                          ? "bg-gradient-to-r from-primary to-[#FFE4A0]"
                          : "bg-primary/60"
                      }`}
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Hover Insight Note */}
          <AnimatePresence mode="wait">
            {activeAxisData && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="p-3 rounded-lg bg-black/50 border border-primary/25 text-xs font-serif italic text-primary/90"
              >
                <span>✦ {activeAxisData.label}: </span>
                <span className="text-gray-300">{activeAxisData.desc}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
