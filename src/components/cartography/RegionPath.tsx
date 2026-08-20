"use client";

import { useState } from "react";
import { Region } from "@/lib/cartographyData";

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

  const handleMouseEnter = () => {
    setIsHovered(true);
    onHover(region.id);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    onHover(null);
  };

  return (
    <g
      className="cursor-pointer transition-all duration-300"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(region)}
    >
      <defs>
        {/* Glow filter for active/hovered state */}
        <filter id={`glow-${region.id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* 3D Radial Depth */}
        <radialGradient id={`terrainGrad-${region.id}`} cx="40%" cy="40%" r="65%">
          <stop
            offset="0%"
            stopColor={isHovered || isSelected ? region.hoverColor : region.color}
            stopOpacity="1"
          />
          <stop offset="60%" stopColor={region.color} stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0B0908" stopOpacity="0.75" />
        </radialGradient>
      </defs>

      {/* 1. Ambient Outer Halo when selected/hovered */}
      {(isHovered || isSelected) && (
        <path
          d={region.path}
          fill="none"
          stroke="#C6A87C"
          strokeWidth="8"
          strokeOpacity="0.4"
          filter={`url(#glow-${region.id})`}
          pointerEvents="none"
        />
      )}

      {/* 2. Base Landmass with Depth Shading */}
      <path
        d={region.path}
        fill={`url(#terrainGrad-${region.id})`}
        stroke={isHovered || isSelected ? "#E5D3B3" : "#C6A87C"}
        strokeWidth={isHovered || isSelected ? "2.5" : "1.2"}
        strokeOpacity={isHovered || isSelected ? "1" : "0.5"}
        strokeLinejoin="round"
        style={{
          filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.8))",
          transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      />

      {/* 3. Concentric Medieval Topographic Rings */}
      <path
        d={region.path}
        fill="none"
        stroke="#C6A87C"
        strokeWidth="0.7"
        strokeOpacity={isHovered || isSelected ? "0.6" : "0.2"}
        strokeDasharray="4,3"
        pointerEvents="none"
        transform={`translate(${region.position.x * 0.03}, ${region.position.y * 0.03}) scale(0.96)`}
      />

      {/* 4. Capital Beacon Sigil Indicator at territory center */}
      <g transform={`translate(${region.position.x}, ${region.position.y})`} pointerEvents="none">
        {/* Pulsing Beacon Ring */}
        <circle
          cx="0"
          cy="0"
          r={isHovered || isSelected ? "14" : "9"}
          fill="none"
          stroke="#C6A87C"
          strokeWidth="1"
          strokeOpacity={isHovered || isSelected ? "0.8" : "0.35"}
          className="animate-ping origin-center"
          style={{ animationDuration: isHovered || isSelected ? "1.8s" : "3.5s" }}
        />

        {/* Outer Ring */}
        <circle
          cx="0"
          cy="0"
          r="7"
          fill="#14100E"
          stroke={isHovered || isSelected ? "#E5D3B3" : "#C6A87C"}
          strokeWidth="1.5"
        />

        {/* Center Illuminated Ember */}
        <circle
          cx="0"
          cy="0"
          r="3"
          fill={isHovered || isSelected ? "#FFF5E6" : "#C6A87C"}
          style={{
            filter: "drop-shadow(0 0 6px rgba(198,168,124,0.9))",
          }}
        />
      </g>
    </g>
  );
}
