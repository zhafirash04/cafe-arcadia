"use client";

import { useState } from "react";
import { Region } from "@/lib/cartographyData";

const INK = "#4a3626";
const RUST = "#8a3020";
const PAPER = "#efe3c2";

interface RegionPathProps {
  region: Region;
  isSelected: boolean;
  onHover: (id: string | null) => void;
  onClick: (region: Region) => void;
}

export default function RegionPath({
  region,
  isSelected,
  onHover,
  onClick,
}: RegionPathProps) {
  const [isHovered, setIsHovered] = useState(false);

  const hot = isHovered || isSelected;

  return (
    <g
      className="cursor-pointer"
      onMouseEnter={() => {
        setIsHovered(true);
        onHover(region.id);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        onHover(null);
      }}
      onClick={() => onClick(region)}
    >
      <defs>
        {/* Soft ink drop under land, for a slightly raised inked wash */}
        <filter id={`landShade-${region.id}`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="1" dy="1.4" stdDeviation="1.4" floodColor="#241606" floodOpacity="0.3" />
        </filter>
        {/* Warm candle glow for the active realm */}
        <filter id={`hotGlow-${region.id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor={RUST} floodOpacity="0.45" />
        </filter>
      </defs>

      {/* Coastal fringe — a slightly widened dark rim reads as an inked shoreline */}
      <path
        d={region.path}
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeOpacity="0.18"
        strokeLinejoin="round"
        pointerEvents="none"
      />

      {/* Land wash */}
      <path
        d={region.path}
        fill={hot ? region.hoverColor : region.color}
        fillOpacity={hot ? 0.92 : 0.66}
        stroke={hot ? "#2f1f10" : INK}
        strokeWidth={hot ? 1.8 : 1.1}
        strokeOpacity={hot ? 1 : 0.62}
        strokeLinejoin="round"
        filter={hot ? `url(#hotGlow-${region.id})` : `url(#landShade-${region.id})`}
        style={{ transition: "fill 0.3s ease, fill-opacity 0.3s ease" }}
      />

      {/* Inner parchment highlight — gives the wash a soft, faded centre */}
      <path
        d={region.path}
        fill={PAPER}
        fillOpacity={hot ? 0.06 : 0.14}
        pointerEvents="none"
      />

      {/* Realm seat marker (small inked compass dot) */}
      <g
        transform={`translate(${region.position.x}, ${region.position.y})`}
        pointerEvents="none"
      >
        {hot && (
          <circle
            r="10"
            fill="none"
            stroke={RUST}
            strokeWidth="0.8"
            strokeOpacity="0.8"
            className="animate-ping origin-center"
            style={{ animationDuration: "2s" }}
          />
        )}
        <circle r="5.5" fill="none" stroke={INK} strokeOpacity="0.55" strokeWidth="0.8" />
        <line x1="-8" y1="0" x2="8" y2="0" stroke={INK} strokeOpacity="0.35" strokeWidth="0.6" />
        <line x1="0" y1="-8" x2="0" y2="8" stroke={INK} strokeOpacity="0.35" strokeWidth="0.6" />
        <circle r="2.4" fill={hot ? RUST : "#5a3620"} />
        <circle r="1" fill={PAPER} />
      </g>
    </g>
  );
}
