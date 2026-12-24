"use client";

/* Vellum base layer for the Realms chart.
   Palette: warm aged paper, iron-gall ink (sepia), faint trade-red.
   Water is suggested by ink wave hachures + rhumb lines rather than a
   painted ocean, like an inked navigation chart. */

const INK = "#4a3626";
const INK_SOFT = "#6a513a";
const PAPER_EDGE = "#b49a6d";
const RUST = "#8a3020";

function SeaWaves({ pts, gap = 14, len = 16, step = 9 }: { pts: number[][]; gap?: number; len?: number; step?: number }) {
  return (
    <g stroke={INK} strokeOpacity="0.12" strokeWidth="0.7" fill="none" strokeLinecap="round">
      {pts.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M${x},${y + i * gap} q ${len / 4},${-3} ${len / 2},0`}
            />
          ))}
          {[0, 1].map((i) => (
            <path key={`s${i}`} d={`M${x + step},${y + 14 + i * gap} q ${len / 5},${-2} ${len / 3},0`} strokeOpacity="0.07" />
          ))}
        </g>
      ))}
    </g>
  );
}

export default function MapDecorations() {
  const spokes = [0, 30, 60, 90, 120, 150];
  const radial = (cx: number, cy: number, len: number) =>
    spokes.map((a) => {
      const r = (a * Math.PI) / 180;
      return {
        x2: cx + Math.sin(r) * len,
        y2: cy - Math.cos(r) * len,
      };
    });

  return (
    <g>
      <defs>
        {/* Paper grain */}
        <filter id="vellumGrain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.55 0 0 0 0 0.42 0 0 0 0 0.28 0 0 0 0.05 0" result="dots" />
          <feComposite in="SourceGraphic" in2="dots" operator="over" />
        </filter>
        {/* Soft paper lighting */}
        <radialGradient id="vellumBase" cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor="#e6d9b6" />
          <stop offset="55%" stopColor="#d9c79c" />
          <stop offset="100%" stopColor="#bfa57c" />
        </radialGradient>
        <radialGradient id="vellumVignette" cx="50%" cy="50%" r="72%">
          <stop offset="60%" stopColor="#6b5136" stopOpacity="0" />
          <stop offset="100%" stopColor="#2f2113" stopOpacity="0.55" />
        </radialGradient>
        <linearGradient id="cartouchePaper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0e5c6" />
          <stop offset="100%" stopColor="#d6c196" />
        </linearGradient>
        <filter id="softInk" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0.4" dy="0.6" stdDeviation="0.4" floodColor="#241606" floodOpacity="0.5" />
        </filter>
      </defs>

      {/* Paper sheet */}
      <rect x="0" y="0" width="1200" height="700" fill="url(#vellumBase)" filter="url(#vellumGrain)" />
      <rect x="0" y="0" width="1200" height="700" fill="url(#vellumVignette)" />

      {/* ── Rhumb lines (faint portolan chart threads) ── */}
      <g stroke={INK} strokeOpacity="0.07" strokeWidth="0.6">
        {radial(600, 360, 900).map((l, i) => (
          <line key={`r1-${i}`} x1="600" y1="360" x2={l.x2} y2={l.y2} />
        ))}
        {radial(300, 150, 700).map((l, i) => (
          <line key={`r2-${i}`} x1="300" y1="150" x2={l.x2} y2={l.y2} />
        ))}
        {radial(980, 540, 760).map((l, i) => (
          <line key={`r3-${i}`} x1="980" y1="540" x2={l.x2} y2={l.y2} />
        ))}
      </g>

      {/* ── Sea wave hachures (open water) ── */}
      <SeaWaves
        pts={[
          [150, 120], [330, 96], [500, 120], [700, 84], [920, 120],
          [150, 620], [340, 640], [520, 620], [720, 648], [920, 620],
        ]}
      />
      <SeaWaves
        pts={[[460, 160], [760, 200], [1120, 250], [90, 420], [400, 560]]}
        gap={11} len={12}
      />

      {/* ── Sea labels ── */}
      <g fontStyle="italic" fill={INK} fillOpacity="0.34">
        <text x="130" y="560" fontFamily="'Playfair Display', serif" fontSize="17" letterSpacing="3">Mare Occidentale</text>
        <text x="470" y="660" fontFamily="'Playfair Display', serif" fontSize="13" letterSpacing="2" fillOpacity="0.24">Oceanus Meridianus</text>
        <text x="880" y="86" fontFamily="'Playfair Display', serif" fontSize="16" letterSpacing="3">Mare Orientale</text>
        <text x="80" y="90" fontFamily="'Playfair Display', serif" fontSize="12" letterSpacing="2" fillOpacity="0.28">Septentrionis Aquae</text>
        <text x="1030" y="585" fontFamily="'Playfair Display', serif" fontSize="12" letterSpacing="2" fillOpacity="0.28">Aequator</text>
      </g>

      {/* ── Small sea monsters & ships in ink ── */}
      <g fill={INK} stroke={INK}>
        <path d="M150,200 q10,-14 26,-8 q10,-6 22,2 q8,8 -2,14 q-8,4 -16,-2 q-8,4 -16,-4 q-10,-4 -14,-2 z" fillOpacity="0.14" />
        <circle cx="170" cy="196" r="2" fillOpacity="0.22" />
        <path d="M980,300 l16,6 -20,8 -4,-10 z" fillOpacity="0.16" />
        <path d="M995,300 l0,-14 4,8 4,-6 z" fillOpacity="0.13" />
        <path d="M420,300 l12,4 -15,6 -3,-8 z" fillOpacity="0.13" />
        <path d="M432,300 l0,-10 3,6 3,-4 z" fillOpacity="0.11" />
      </g>

      {/* ── Trade routes between the realms (dotted) ── */}
      <g fill="none" stroke={INK} strokeDasharray="1.5,5" strokeLinecap="round">
        <path d="M745,302 Q690,360 655,425" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M655,425 Q730,500 900,470 L1030,430" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M745,302 L780,270 Q815,200 900,160" strokeWidth="0.9" strokeOpacity="0.45" />
        <path d="M600,180 L540,120 Q450,80 330,150 L230,210" strokeWidth="0.9" strokeOpacity="0.4" />
        <path d="M420,180 Q360,300 400,430" strokeWidth="0.9" strokeOpacity="0.4" />
      </g>
      <g fill={RUST} fillOpacity="0.6">
        {[[745, 302], [655, 425], [1030, 430], [780, 270], [330, 150], [230, 210], [400, 430]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />
        ))}
      </g>

      {/* ── Vignette ring / ink frame ── */}
      <rect x="14" y="14" width="1172" height="672" fill="none" stroke={INK_SOFT} strokeWidth="2" strokeOpacity="0.7" />
      <rect x="20" y="20" width="1160" height="660" fill="none" stroke={INK} strokeWidth="0.8" strokeOpacity="0.5" />
      <rect x="26" y="26" width="1148" height="648" fill="none" stroke={PAPER_EDGE} strokeWidth="3" strokeOpacity="0.55" />
      {/* Corner flourishes */}
      {[[20, 20], [1180, 20], [20, 680], [1180, 680]].map(([x, y]) => (
        <g key={`${x}-${y}`} stroke={INK} strokeOpacity="0.55" fill="none">
          <path d={`M${x - 8},${y} q10,-4 16,0 q4,6 0,14`} strokeWidth="1" />
          <circle cx={x} cy={y} r="3.4" fill={INK} fillOpacity="0.4" />
        </g>
      ))}

      {/* ── Compass rose (bottom-right) ── */}
      <g transform="translate(1095, 615)">
        <circle cx="0" cy="0" r="46" fill="none" stroke={INK} strokeOpacity="0.3" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="44" fill="#efe3c2" fillOpacity="0.65" stroke={INK} strokeOpacity="0.5" strokeWidth="1" />
        <g stroke={INK} strokeLinecap="round">
          {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((a, i) => {
            const r = (a * Math.PI) / 180;
            const isPrimary = i % 4 === 0;
            const isSecondary = i % 2 === 0 && !isPrimary;
            const len = isPrimary ? 30 : isSecondary ? 20 : 12;
            const w = isPrimary ? 3 : isSecondary ? 1.6 : 0.8;
            const op = isPrimary ? 0.95 : isSecondary ? 0.6 : 0.35;
            return (
              <line key={a} x1="0" y1="0" x2={Math.sin(r) * len} y2={-Math.cos(r) * len} strokeWidth={w} strokeOpacity={op} />
            );
          })}
        </g>
        {/* North point tinted rust */}
        <path d="M0,-34 L5,-8 L0,-14 L-5,-8 Z" fill={RUST} />
        <circle cx="0" cy="0" r="6" fill={INK} fillOpacity="0.35" />
        <circle cx="0" cy="0" r="2.5" fill={INK} fillOpacity="0.8" />
        <g fontFamily="'Cinzel', serif" fontSize="11" fontWeight="700" fill={INK}>
          <text x="0" y="-52" textAnchor="middle" fill={RUST}>N</text>
          <text x="0" y="62" textAnchor="middle">S</text>
          <text x="54" y="4" textAnchor="middle">E</text>
          <text x="-54" y="4" textAnchor="middle">W</text>
        </g>
      </g>

      {/* ── Title cartouche (bottom-left) ── */}
      <g>
        <path
          d="M40,560 Q34,564 40,570 L40,676 Q36,684 52,690 L252,690 Q266,684 262,676 L262,570 Q268,564 262,560 Z"
          fill="url(#cartouchePaper)"
          stroke={INK_SOFT}
          strokeWidth="1.4"
          filter="url(#softInk)"
        />
        <rect x="50" y="572" width="202" height="106" fill="none" stroke={INK} strokeOpacity="0.4" strokeWidth="0.7" />
        <text x="151" y="596" textAnchor="middle" fontFamily="'Cinzel', serif" fontSize="15" letterSpacing="3" fontWeight="700" fill={INK}>
          CARTA MVNDI
        </text>
        <path d="M60,602 q91,12 182,0" fill="none" stroke={INK} strokeOpacity="0.3" strokeWidth="0.8" />
        <text x="151" y="622" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="12" fontStyle="italic" fill={INK_SOFT}>
          The Realms of Arcadia
        </text>
        <text x="151" y="646" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="10" fontStyle="italic" fill={INK_SOFT} fillOpacity="0.8">
          a map of the world&apos;s sacred bean-lands
        </text>
        <text x="151" y="668" textAnchor="middle" fontFamily="'Cinzel', serif" fontSize="9" letterSpacing="2" fill={INK} fillOpacity="0.7">
          ✦ ANNO DOMINI MMXXIV ✦
        </text>
      </g>

      {/* ── Legend (top-right) ── */}
      <g transform="translate(1030, 40)">
        <rect x="0" y="0" width="150" height="86" fill="#efe3c2" fillOpacity="0.75" stroke={INK_SOFT} strokeWidth="1" />
        <text x="75" y="17" textAnchor="middle" fontFamily="'Cinzel', serif" fontSize="10" letterSpacing="2" fontWeight="700" fill={INK}>LEGENDA</text>
        <line x1="18" y1="24" x2="132" y2="24" stroke={INK} strokeOpacity="0.35" />
        <line x1="18" y1="38" x2="52" y2="38" stroke={INK} strokeDasharray="1.5,4" strokeOpacity="0.5" />
        <text x="62" y="41" fontFamily="'Playfair Display', serif" fontSize="9" fontStyle="italic" fill={INK_SOFT}>Trade Routes</text>
        <circle cx="24" cy="54" r="2.6" fill={RUST} fillOpacity="0.6" />
        <text x="62" y="57" fontFamily="'Playfair Display', serif" fontSize="9" fontStyle="italic" fill={INK_SOFT}>Sacred Harvests</text>
        <rect x="16" y="66" width="16" height="9" fill="#a5822f" fillOpacity="0.55" stroke={INK} strokeOpacity="0.4" strokeWidth="0.5" />
        <text x="62" y="74" fontFamily="'Playfair Display', serif" fontSize="9" fontStyle="italic" fill={INK_SOFT}>Coffee Kingdoms</text>
      </g>
    </g>
  );
}
