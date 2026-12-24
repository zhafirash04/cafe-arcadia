/* Real coffee-origin geography, projected to the 1200×700 chart.

   Each territory's outline is authored in real (longitude, latitude) degrees,
   then magnified around its own centroid and smoothed into an organic,
   hand-inked coastline — so the realms sit at believable world positions
   instead of arbitrary blobs.
*/

export interface Region {
  id: string;
  fantasyName: string;
  realOrigin: string;
  position: { x: number; y: number };
  brew: string;
  brewPath: string;
  elevation: string;
  climate: string;
  harvestSeason: string;
  tasteProfile: string;
  lore: string;
  color: string;
  hoverColor: string;
  path: string;
}

export interface MapState {
  hoveredRegion: string | null;
  selectedRegion: string | null;
  zoom: number;
  translateX: number;
  translateY: number;
}

/* ── Map projection (lon,lat) → SVG point ─────────────────────────────── */
const LON_MIN = -112;
const LON_MAX = 128;
const LAT_MAX = 35;
const LAT_MIN = -28;
const PAD_X = 46;
const PAD_Y = 56;
const PAD_W = 1200 - PAD_X * 2;
const PAD_H = 700 - PAD_Y * 2;

const projX = (lon: number) => ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * PAD_W + PAD_X;
const projY = (lat: number) => ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * PAD_H + PAD_Y;

type Point = [number, number];

function centroid(pts: Point[]): Point {
  let x = 0;
  let y = 0;
  for (const [lon, lat] of pts) {
    x += projX(lon);
    y += projY(lat);
  }
  return [x / pts.length, y / pts.length];
}

/* ── Organic coastline renderer ───────────────────────────────────────
   A territory outline is first projected + magnified, then re-sampled into
   a dense curve and displaced radially with smooth noise, so coastlines get
   natural bays, headlands and inlets instead of perfect smooth blobs.
   A few hand-inked islets are scattered offshore for archipelago realism. */

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedStr(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function smoothNoise(seed: number, count: number) {
  const rnd = mulberry32(seed);
  const src = Array.from({ length: count }, () => rnd() * 2 - 1);
  const win = 6;
  const avg = (a: number[]) => {
    const o = new Array(a.length);
    for (let i = 0; i < a.length; i++) {
      let s = 0;
      for (let w = -win; w <= win; w++) s += a[(i + w + a.length) % a.length];
      o[i] = s / (win * 2 + 1);
    }
    return o;
  };
  return avg(avg(src));
}

function scaledPts(pts: Point[], zoom: number): Point[] {
  const cx = pts.length ? centroid(pts)[0] : 0;
  const cy = pts.length ? centroid(pts)[1] : 0;
  return pts.map(([lon, lat]) => {
    const x = projX(lon);
    const y = projY(lat);
    return [cx + (x - cx) * zoom, cy + (y - cy) * zoom];
  });
}

function organicLoop(pts: Point[], amp: number, seed: number): string {
  const n = pts.length;
  if (n < 3) return "";
  const per = 6;
  const raw: Point[] = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    for (let s = 0; s < per; s++) {
      const t = s / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1[0] +
          (-p0[0] + p2[0]) * t +
          (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
          (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const y =
        0.5 *
        (2 * p1[1] +
          (-p0[1] + p2[1]) * t +
          (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
          (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      raw.push([x, y]);
    }
  }
  let gx = 0;
  let gy = 0;
  for (const p of raw) {
    gx += p[0];
    gy += p[1];
  }
  gx /= raw.length;
  gy /= raw.length;
  const noise = smoothNoise(seed, raw.length);
  let d = "";
  for (let i = 0; i < raw.length; i++) {
    const p = raw[i];
    const dx = p[0] - gx;
    const dy = p[1] - gy;
    const L = Math.hypot(dx, dy) || 1;
    const o = noise[i] * amp;
    const x = p[0] + (dx / L) * o;
    const y = p[1] + (dy / L) * o;
    d += i === 0 ? `M${x.toFixed(1)},${y.toFixed(1)}` : ` L${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d + " Z";
}

function blob(cx: number, cy: number, r: number, seed: number): string {
  const rnd = mulberry32(seed);
  let d = "";
  const k = 8;
  for (let i = 0; i < k; i++) {
    const a = (i / k) * Math.PI * 2;
    const rr = r * (0.72 + rnd() * 0.56);
    const x = cx + Math.cos(a) * rr;
    const y = cy + Math.sin(a) * rr;
    d += i === 0 ? `M${x.toFixed(1)},${y.toFixed(1)}` : ` L${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d + " Z";
}

function shapeToPath(shapes: Point[][], zoom: number, id: string, islets: number): string {
  const base = seedStr(id);
  const loops: string[] = [];
  let biggest: Point[] | null = null;
  let biggestSize = -1;
  for (let li = 0; li < shapes.length; li++) {
    const sc = scaledPts(shapes[li], zoom);
    let minX = 1e9;
    let minY = 1e9;
    let maxX = -1e9;
    let maxY = -1e9;
    for (const p of sc) {
      minX = Math.min(minX, p[0]);
      maxX = Math.max(maxX, p[0]);
      minY = Math.min(minY, p[1]);
      maxY = Math.max(maxY, p[1]);
    }
    const size = Math.max(maxX - minX, maxY - minY);
    if (size > biggestSize) {
      biggestSize = size;
      biggest = sc;
    }
    const amp = Math.min(Math.max(size / 24, 1.4), 3.8);
    loops.push(organicLoop(sc, amp, base ^ li));
  }
  if (biggest && islets > 0) {
    const sc = biggest;
    let gx = 0;
    let gy = 0;
    for (const p of sc) {
      gx += p[0];
      gy += p[1];
    }
    gx /= sc.length;
    gy /= sc.length;
    const rnd = mulberry32(base >>> 1);
    for (let k = 0; k < islets; k++) {
      const idx = Math.floor(((k + 0.5) / islets) * sc.length);
      const p = sc[idx];
      const dx = p[0] - gx;
      const dy = p[1] - gy;
      const L = Math.hypot(dx, dy) || 1;
      const dist = biggestSize * (0.045 + rnd() * 0.05) + 7;
      const ang = rnd() * 0.5 - 0.25;
      const ix = p[0] + ((dx / L) * Math.cos(ang) - (dy / L) * Math.sin(ang)) * dist;
      const iy = p[1] + ((dx / L) * Math.sin(ang) + (dy / L) * Math.cos(ang)) * dist;
      const r = Math.min(Math.max(biggestSize * 0.012, 1.7), 3.6);
      loops.push(blob(ix, iy, r, (base ^ (k + 7)) >>> 0));
    }
  }
  return loops.join(" ");
}

const isletCount: Record<string, number> = {
  kefa_highlands: 0,
  cloud_kingdoms: 2,
  ember_isles: 5,
  verdant_plateau: 3,
  silver_coast: 2,
  jade_mountains: 2,
  crimson_steppes: 2,
};

/* Region silhouettes — simplified from the real terrain, in lon/lat. */

const kefa: Point[] = [
  [34.9, 6.6], [35.6, 9.0], [37.0, 11.4], [39.3, 13.0], [41.4, 14.2],
  [43.0, 12.9], [43.7, 10.4], [42.5, 7.8], [40.4, 5.6], [37.9, 4.8],
  [35.6, 5.4],
];
const cloud: Point[] = [
  [-77.8, -1.2], [-76.4, 2.2], [-74.8, 5.8], [-73.2, 9.2], [-71.6, 11.2],
  [-70.6, 11.6], [-70, 9.6], [-69.8, 6.2], [-70.6, 1.6], [-71.8, -2],
  [-74, -3.4], [-76.2, -2.6],
];
const ember: Point[] = [
  [95.3, 5.4], [96.8, 6.2], [98.9, 4.2], [100.9, 2.0], [103.1, -0.6],
  [103.7, -4.6], [102.2, -6.6], [99.0, -5.6], [96.8, -3.0], [95.5, 0.4],
  [95.2, 3.2],
];
const emberJava: Point[] = [
  [105.0, -6.2], [107.6, -7.4], [110.2, -7.8], [112.8, -7.5], [114.2, -6.6],
  [111.8, -8.2], [108.8, -8.3], [106.2, -7.6],
];
const emberIslet: Point[] = [[108.0, -9.8], [108.6, -10.3], [109.2, -9.6], [108.5, -9.2]];
const verdant: Point[] = [
  [-53.6, -12.2], [-50.6, -9.6], [-47.0, -10.6], [-44.2, -13.2],
  [-43.0, -17.4], [-45.2, -21.6], [-49.8, -23.0], [-52.9, -18.2],
  [-54.4, -15.0],
];
const silver: Point[] = [
  [-92.4, 14.6], [-91.3, 15.6], [-90.0, 17.3], [-88.4, 16.5],
  [-88.9, 14.6], [-90.7, 13.5],
];
const jade: Point[] = [
  [46.5, 13.2], [47.4, 16.0], [49.0, 17.2], [50.7, 14.8], [51.9, 12.2],
  [50.5, 11.4], [49.0, 12.4], [47.5, 12.6],
];
const crimson: Point[] = [
  [36.2, -1.8], [38.0, 0.6], [40.2, -0.6], [41.4, -3.2], [39.8, -4.9],
  [37.6, -4.2], [35.7, -2.8],
];

/* Magnification per territory (visual prominence, still truthful to shape) */
const zoom: Record<string, number> = {
  kefa_highlands: 1.15,
  cloud_kingdoms: 1.5,
  ember_isles: 1.7,
  verdant_plateau: 1.45,
  silver_coast: 1.7,
  jade_mountains: 1.35,
  crimson_steppes: 1.6,
};

const center = (pts: Point[]): Point => centroid(pts);

const regionDefs: Array<{
  id: string;
  fantasyName: string;
  realOrigin: string;
  at: Point;
  brew: string;
  brewPath: string;
  elevation: string;
  climate: string;
  harvestSeason: string;
  tasteProfile: string;
  lore: string;
  color: string;
  hoverColor: string;
  shapes: Point[][];
}> = [
  {
    id: "kefa_highlands",
    fantasyName: "The Ancient Highlands of Kefa",
    realOrigin: "Ethiopia",
    at: center(kefa),
    brew: "Dragon's Breath",
    brewPath: "/codex#dragons-breath",
    elevation: "2,200m above the realm's floor",
    climate: "Mist-covered highlands, volcanic soil",
    harvestSeason: "The Season of Long Rains (Oct–Dec)",
    tasteProfile: "Dark chocolate, smoky earth, wild berry",
    lore: `Long before maps were drawn, the monks of Kefa discovered that the cherries growing wild on their misty slopes carried a fire within them. They called it 'the gift of the mountain gods' — a warmth that sustained them through the coldest highland nights. Arcadia's Dragon's Breath is the direct descendant of that ancient discovery. Nothing has been added. Nothing needed to be.`,
    color: "#a0522d",
    hoverColor: "#7c3a17",
    shapes: [kefa],
  },
  {
    id: "cloud_kingdoms",
    fantasyName: "The Cloud Kingdoms of the Andes",
    realOrigin: "Colombia",
    at: center(cloud),
    brew: "Golden Knight",
    brewPath: "/codex#golden-knight",
    elevation: "1,800m — where clouds rest at midday",
    climate: "Temperate, rich rainfall, mineral-dense soil",
    harvestSeason: "The Twin Harvests (Mar–Jun, Sep–Dec)",
    tasteProfile: "Honey, toasted almond, caramel warmth",
    lore: `The Cloud Kingdoms are governed by an ancient pact between the sun and the rain — neither dominates, both serve. This balance is not coincidence; it is the character of the land itself. The beans grown here inherit that equilibrium. Golden Knight does not shout. It does not need to. It simply endures — cup after cup, season after season.`,
    color: "#a5822f",
    hoverColor: "#6f5418",
    shapes: [cloud],
  },
  {
    id: "ember_isles",
    fantasyName: "The Ember Isles of the Far East",
    realOrigin: "Indonesia (Java & Sumatra)",
    at: center([...ember, ...emberJava]),
    brew: "Mystic's Essence",
    brewPath: "/codex#mystics-essence",
    elevation: "1,500m — volcanic archipelago",
    climate: "Humid, volcanic ash soil, equatorial heat",
    harvestSeason: "The Dry Wind Season (Jul–Sep)",
    tasteProfile: "Cedar, dark earth, low acidity, full body",
    lore: `The Ember Isles were formed by fire and have never forgotten it. The soil here is the memory of eruptions — dense, mineral, unconventional. Beans grown in volcanic earth carry a depth that defies easy description. Mystic's Essence was named not for its maker, but for the island itself. Some flavors cannot be engineered. They must simply be discovered.`,
    color: "#4f7d46",
    hoverColor: "#2f5527",
    shapes: [ember, emberJava, emberIslet],
  },
  {
    id: "verdant_plateau",
    fantasyName: "The Verdant Plateau of the South",
    realOrigin: "Brazil",
    at: center(verdant),
    brew: "Elven Morning Mist",
    brewPath: "/codex#elven-morning",
    elevation: "900–1,100m — vast rolling highlands",
    climate: "Dry winters, warm summers, cerrado savanna",
    harvestSeason: "The Great Harvest (May–Sep)",
    tasteProfile: "Milk chocolate, nutty, mild sweetness",
    lore: `No realm produces more than the Verdant Plateau, and yet it has never once been arrogant about it. There is a generosity to this land — a willingness to give that manifests in every mild, approachable cup it yields. The elves chose this origin for their morning ritual because it asks nothing difficult of you before the day has properly begun.`,
    color: "#5d7f3e",
    hoverColor: "#3b541f",
    shapes: [verdant],
  },
  {
    id: "silver_coast",
    fantasyName: "The Silver Coast of the West",
    realOrigin: "Guatemala",
    at: center(silver),
    brew: "Void Essence",
    brewPath: "/codex#void-essence",
    elevation: "1,500–1,800m — near ancient volcanic lakes",
    climate: "Rainy season alternates with dry highland winds",
    harvestSeason: "The Twilight Harvest (Jan–Apr)",
    tasteProfile: "Brown sugar, apple, subtle smoke",
    lore: `The Silver Coast sits where two ancient weather systems collide — the warm breath of the ocean and the cold descent of the mountain winds. That conflict produces something extraordinary: a bean with more personality per gram than almost any other in the known realms. Void Essence was built around it. The darkness in the cup is not emptiness — it is complexity, compressed.`,
    color: "#6b648a",
    hoverColor: "#48426a",
    shapes: [silver],
  },
  {
    id: "jade_mountains",
    fantasyName: "The Jade Mountains of the Orient",
    realOrigin: "Yemen & Ethiopia (Heirloom varieties)",
    at: center(jade),
    brew: "Elf's Morning",
    brewPath: "/codex#elfs-morning",
    elevation: "2,500m — among the highest in the realm",
    climate: "Arid, ancient terraced farms, minimal rainfall",
    harvestSeason: "The Ancient Harvest (Nov–Feb)",
    tasteProfile: "Floral, blueberry, wine-like, ethereal",
    lore: `Coffee itself was born somewhere in these mountains. The oldest varieties still grow here, largely unchanged for a thousand years, tended by families who have never written down their methods because no writing could contain them. Elf's Morning is Arcadia's most delicate expression — and the one we are most careful not to disturb. Some things are best left close to what they always were.`,
    color: "#3f7a6b",
    hoverColor: "#285a4e",
    shapes: [jade],
  },
  {
    id: "crimson_steppes",
    fantasyName: "The Crimson Steppes of the North",
    realOrigin: "Kenya",
    at: center(crimson),
    brew: "Cloud Walker",
    brewPath: "/codex#cloud-walker",
    elevation: "1,700–2,200m — equatorial highlands",
    climate: "Dual rainy seasons, deep red volcanic soil",
    harvestSeason: "The Red Earth Season (Oct–Dec, Jun–Aug)",
    tasteProfile: "Blackcurrant, tomato, bright citrus acidity",
    lore: `The red soil of the Crimson Steppes is unlike anything else in the realm — iron-rich, ancient, almost aggressively fertile. Beans grown here are not subtle. They announce themselves. Cloud Walker earns its name not from lightness, but from the way it seems to lift you — a brightness so pronounced it feels like elevation. The steppes demand attention. This cup delivers it.`,
    color: "#a03a2a",
    hoverColor: "#6f2113",
    shapes: [crimson],
  },
];

export const regions: Region[] = regionDefs.map((def) => {
  const [x, y] = def.at;
  return {
    id: def.id,
    fantasyName: def.fantasyName,
    realOrigin: def.realOrigin,
    position: { x: Math.round(x), y: Math.round(y) },
    brew: def.brew,
    brewPath: def.brewPath,
    elevation: def.elevation,
    climate: def.climate,
    harvestSeason: def.harvestSeason,
    tasteProfile: def.tasteProfile,
    lore: def.lore,
    color: def.color,
    hoverColor: def.hoverColor,
    path: shapeToPath(def.shapes, zoom[def.id] ?? 1.5, def.id, isletCount[def.id] ?? 0),
  } satisfies Region;
});
