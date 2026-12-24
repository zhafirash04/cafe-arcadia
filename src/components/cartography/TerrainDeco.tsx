"use client";

/* Hand-inked terrain & fairy-dust embellishments drawn over the vellum.
   Positions are fixed on the projected geography (measured against the
   rendered territory outlines). */

type P = [number, number];
const INK = "#4a3626";
const GOLD = "#8f6f32";

/* terrain per realm: m = mountains, f = forest tufts, v = volcanoes */
const terrain: Record<string, { m?: P[]; f?: P[]; v?: P[] }> = {
  kefa_highlands: { m: [[733, 288], [742, 262], [750, 316]] },
  cloud_kingdoms: { m: [[205, 288], [212, 338], [220, 392]] },
  jade_mountains: { m: [[785, 244], [794, 226]] },
  crimson_steppes: { v: [[739, 402], [747, 420]] },
  verdant_plateau: { f: [[318, 486], [339, 520], [351, 468], [326, 560]] },
  silver_coast: { f: [[145, 238]] },
  ember_isles: { v: [[1003, 352], [1066, 466], [1087, 452]] },
};

/* faint gold dust drifting over the open sea */
const sparkles: P[] = [
  [250, 470], [430, 120], [620, 80], [880, 150], [1102, 180], [150, 470], [340, 640],
];

function Mountains({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`} stroke={INK} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-5.5,3.4 L-2.1,-2 L1.4,3.4 Z" strokeWidth="0.9" fill={INK} fillOpacity="0.06" />
      <path d="M-1.6,3.4 L1.6,-2.6 L5.8,3.4 Z" strokeWidth="0.9" fill={INK} fillOpacity="0.06" />
      <path d="M-2.1,-2 L1.6,-2.6" strokeWidth="0.6" strokeOpacity="0.4" />
    </g>
  );
}

function Forests({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`} stroke={INK} fill="none">
      <line x1="0" y1="3.4" x2="0" y2="0.6" strokeWidth="0.7" strokeOpacity="0.5" />
      <path d="M-4.2,0.8 Q0,-5.4 4.2,0.8 Z" strokeWidth="0.8" strokeOpacity="0.4" fill={INK} fillOpacity="0.08" />
      <path d="M-2.6,1.4 Q-0.6,-2.6 2.8,1.4 Z" strokeWidth="0.7" strokeOpacity="0.25" fill={INK} fillOpacity="0.1" />
    </g>
  );
}

function Volcano({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`} stroke={INK} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d="M0,-4.8 L5,3.2 H-5 Z" strokeWidth="0.9" fill={INK} fillOpacity="0.06" />
      <path d="M-1.4,-0.6 L1.4,-0.6 L0,1.4 Z" fill="#8a3020" fillOpacity="0.55" stroke="none" />
      <path d="M0,-4.8 q2.6,-2.2 1.2,-5" stroke="#8a3020" strokeWidth="0.7" strokeOpacity="0.5" />
    </g>
  );
}

export default function TerrainDeco() {
  return (
    <g pointerEvents="none">
      {Object.entries(terrain).map(([id, t]) => (
        <g key={id}>
          {(t.m ?? []).map(([x, y], i) => (
            <Mountains key={`m-${i}`} x={x} y={y} />
          ))}
          {(t.f ?? []).map(([x, y], i) => (
            <Forests key={`f-${i}`} x={x} y={y} />
          ))}
          {(t.v ?? []).map(([x, y], i) => (
            <Volcano key={`v-${i}`} x={x} y={y} />
          ))}
        </g>
      ))}
      {/* golden fairy-dust */}
      {sparkles.map(([x, y]) => (
        <path
          key={`sp-${x}-${y}`}
          d={`M${x},${y - 3.4} L${x + 1},${y - 1} L${x + 3.4},${y} L${x + 1},${y + 1} L${x},${y + 3.4} L${x - 1},${y + 1} L${x - 3.4},${y} L${x - 1},${y - 1} Z`}
          fill={GOLD}
          fillOpacity="0.4"
        />
      ))}
    </g>
  );
}
