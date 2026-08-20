"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollAnimation from "@/components/ScrollAnimation";
import MedievalHero21st from "@/components/hero/MedievalHero21st";
import RoyalReliquaryBento from "@/components/bento/RoyalReliquaryBento";
import HeraldicMarquee from "@/components/marquee/HeraldicMarquee";
import AlchemicalCraftTimeline from "@/components/timeline/AlchemicalCraftTimeline";
import {
  FlaskConical,
  Leaf,
  Snowflake,
  Flame,
  Compass,
  Sparkles,
  Shield,
  Feather,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

/* ── data ────────────────────────────────────────────── */
const roasts = [
  {
    id: "dragons-breath",
    name: "Dragon's Breath",
    tag: "Dark Roast",
    tagStyle: "bg-bg-dark text-primary border border-primary/30",
    desc: "Smoky, intense, with notes of dark chocolate and ash. A brew forged for the bold who dare to wield dragon fire.",
    tastingNotes: ["Dark Chocolate", "Smoky Ash", "Molasses", "Black Pepper"],
    price: "18 Gold Pieces",
    priceNum: 18,
    intensity: 4,
    img: "/images/dark-roast.png",
    sigil: "🐉",
    origin: "Northern Volcanic Peaks",
    realmHref: "/cartography",
  },
  {
    id: "golden-knight",
    name: "Golden Knight",
    tag: "Signature Blend",
    tagStyle: "bg-primary text-bg-dark",
    desc: "A balanced medium roast with hints of honey, vanilla, and toasted almond. Smooth as enchanted silk armor.",
    tastingNotes: ["Wild Honey", "Toasted Almond", "Caramel", "Vanilla Silk"],
    price: "22 Gold Pieces",
    priceNum: 22,
    intensity: 2,
    img: "/images/latte-art.png",
    featured: true,
    sigil: "🛡",
    origin: "The King's Valley",
    realmHref: "/cartography",
  },
  {
    id: "elfs-morning",
    name: "Elf's Morning",
    tag: "Light Roast",
    tagStyle: "bg-bg-dark text-primary border border-primary/30",
    desc: "Bright, floral, and impossibly light. A delicate bloom of citrus blossom and chamomile whispers.",
    tastingNotes: ["Citrus Blossom", "Chamomile", "White Tea", "Bergamot"],
    price: "20 Gold Pieces",
    priceNum: 20,
    intensity: 1,
    img: "/images/espresso-shot.png",
    sigil: "🌿",
    origin: "Ancient Forest Canopy",
    realmHref: "/cartography",
  },
];

const menuCategories = [
  {
    icon: <FlaskConical className="w-5 h-5" strokeWidth={1.5} />,
    title: "Potions of Awakening",
    items: [
      { name: "Knight's Espresso", price: "5 GP", desc: "Double shot of pure concentrated energy. Served black as the void." },
      { name: "Merchant's Mocha", price: "6 GP", desc: "Rich espresso blended with cocoa dust from the Southern Isles and steamed milk." },
      { name: "Paladin's Pour-Over", price: "7 GP", desc: "Slow-dripped for clarity of mind. Notes of citrus and mountain jasmine." },
    ],
  },
  {
    icon: <Leaf className="w-5 h-5" strokeWidth={1.5} />,
    title: "Elixirs of Vitality",
    items: [
      { name: "Elven Morning Mist", price: "6 GP", desc: "Earl Grey tea latte infused with lavender syrup and frothed milk." },
      { name: "Healer's Matcha", price: "7 GP", desc: "Ceremonial grade green tea whisked with honey and almond milk." },
    ],
  },
  {
    icon: <Snowflake className="w-5 h-5" strokeWidth={1.5} />,
    title: "Ancient Cold Brews",
    items: [
      { name: "Dwarven Stout Brew", price: "7 GP", desc: "Nitro cold brew. Thick, creamy, and dark as the mines under the mountain." },
      { name: "Mystic's Essence", price: "6 GP", desc: "Slow-steeped for 24 hours. Smooth, potent, and surprisingly sweet." },
    ],
  },
];

export default function HomePage() {
  const { addItem } = useCart();

  const handleAddToCart = (roast: typeof roasts[0]) => {
    addItem({
      id: roast.id,
      name: roast.name,
      price: roast.priceNum,
      image: roast.img,
      tag: roast.tag,
    });
  };

  return (
    <main className="relative min-h-screen bg-bg-dark text-text-dark overflow-x-hidden font-body">
      {/* ══════════════════════════════════════════════════════════════════
          1. 21ST MODERN MEDIEVAL HERO SECTION
      ══════════════════════════════════════════════════════════════════ */}
      <MedievalHero21st />

      {/* ══════════════════════════════════════════════════════════════════
          2. 21ST SPOTLIGHT BENTO GRID — THE ROYAL RELIQUARY
      ══════════════════════════════════════════════════════════════════ */}
      <RoyalReliquaryBento />

      {/* ══════════════════════════════════════════════════════════════════
          3. EDITORIAL CHAPTER 1 — THE DRAGON'S BREATH SPOTLIGHT (2-Col Split)
      ══════════════════════════════════════════════════════════════════ */}
      <section id="chapter-roasts" className="w-full py-20 md:py-28 px-6 md:px-12 lg:px-20 onyx-editorial-border bg-bg-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Media: High-res visual card */}
          <ScrollAnimation direction="left">
            <div className="relative aspect-[4/3] md:aspect-square overflow-hidden rounded-xs border border-primary/25 group bg-[#161311]">
              <Image
                src="/images/dark-roast.png"
                alt="Dragon's Breath Dark Roast"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-black/80 text-primary text-[10px] font-display font-bold uppercase tracking-widest border border-primary/30 backdrop-blur-md">
                  Northern Volcanic Peaks
                </span>
                <span className="px-3 py-1 bg-primary text-bg-dark text-[10px] font-display font-bold uppercase tracking-widest">
                  Dark Roast
                </span>
              </div>

              {/* Potency Seal */}
              <div className="absolute bottom-4 right-4 bg-black/80 border border-primary/30 p-3 flex items-center gap-2 rounded-xs backdrop-blur-md">
                <Flame className="w-4 h-4 text-primary" />
                <span className="text-[10px] font-display font-bold uppercase tracking-widest text-white">
                  Potency Level IV
                </span>
              </div>
            </div>
          </ScrollAnimation>

          {/* Right Narrative & Cupping Notes */}
          <ScrollAnimation direction="right">
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-primary/40" />
                <span className="text-primary font-display text-[11px] font-bold tracking-[0.3em] uppercase">
                  Signature Roast Spotlight
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
                Dragon&apos;s <span className="text-primary">Breath</span>
              </h2>

              {/* Tasting notes bar */}
              <div className="py-2.5 mb-6 border-y border-primary/15 flex flex-wrap gap-2 text-xs font-display tracking-widest text-primary">
                {roasts[0].tastingNotes.map((note, idx) => (
                  <span key={idx} className="flex items-center gap-2">
                    {note}
                    {idx < roasts[0].tastingNotes.length - 1 && <span className="text-primary/40 font-serif">✦</span>}
                  </span>
                ))}
              </div>

              <p className="font-serif italic text-gray-300 text-lg leading-relaxed mb-4">
                Legend speaks of a slumbering drake whose embers still heat the volcanic soil of the Northern Peaks. Harvested at high altitude and roasted over raw flame, this offering yields an intense, smoky cup with deep notes of dark cacao and rich molasses.
              </p>

              <div className="flex items-center gap-3 mb-8 text-xs font-display uppercase tracking-widest text-gray-400">
                <span>Origin: Kefa Highlands</span>
                <span>•</span>
                <span className="text-primary font-bold">18 Gold Pieces</span>
              </div>

              <div className="flex flex-wrap gap-4 items-center">
                <button
                  onClick={() => handleAddToCart(roasts[0])}
                  className="arcadia-btn-primary"
                >
                  Acquire Roast — 18 GP
                </button>
                <Link
                  href="/codex/dragons-breath"
                  className="arcadia-btn-outline"
                >
                  Read The Legend →
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          3. ATMOSPHERIC HERO SPLIT — THE ALCHEMIST'S SANCTUM (Full-Bleed Banner)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-[520px] md:min-h-[640px] flex items-center justify-center overflow-hidden bg-black py-20 px-6 md:px-12 border-b border-primary/20">
        {/* Background visual */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/barista.png"
            alt="The Alchemist Craft"
            fill
            className="object-cover object-center filter contrast-125 brightness-50"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-bg-dark/80" />
        </div>

        {/* Content Box */}
        <div className="relative z-10 max-w-3xl text-white flex flex-col items-center text-center px-4">
          <div className="flex items-center gap-3 mb-4">
            <FlaskConical className="w-5 h-5 text-primary" />
            <span className="text-primary font-display text-[11px] font-bold tracking-[0.35em] uppercase">
              The Alchemy Chamber
            </span>
            <FlaskConical className="w-5 h-5 text-primary" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            The Alchemist&apos;s <span className="gilded-text">Table</span>
          </h2>

          <p className="font-serif italic text-base sm:text-lg md:text-xl text-gray-200 max-w-xl mb-8 leading-relaxed font-light">
            Every legend requires custom fuel. Formulate your bespoke brew: choose your extraction base, infuse rare essences of vanilla and dragon fire, and seal it within an enchanted vessel.
          </p>

          <Link
            href="/alchemist"
            className="arcadia-btn-primary"
          >
            Enter The Alchemist Table
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          4. EDITORIAL CHAPTER 2 — THE GOLDEN KNIGHT (2-Col Split Inverted)
      ══════════════════════════════════════════════════════════════════ */}
      <section className="w-full py-20 md:py-28 px-6 md:px-12 lg:px-20 onyx-editorial-border bg-[#161311]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Narrative */}
          <ScrollAnimation direction="left" className="order-2 lg:order-1">
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-primary/40" />
                <span className="text-primary font-display text-[11px] font-bold tracking-[0.3em] uppercase">
                  Guild Signature Offering
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight leading-tight">
                Golden <span className="text-primary">Knight</span>
              </h2>

              <div className="py-2.5 mb-6 border-y border-primary/15 flex flex-wrap gap-2 text-xs font-display tracking-widest text-primary">
                {roasts[1].tastingNotes.map((note, idx) => (
                  <span key={idx} className="flex items-center gap-2">
                    {note}
                    {idx < roasts[1].tastingNotes.length - 1 && <span className="text-primary/40 font-serif">✦</span>}
                  </span>
                ))}
              </div>

              <p className="font-serif italic text-gray-300 text-lg leading-relaxed mb-4">
                Sir Aldric the Gilded swore by this medium roast before riding into the King&apos;s Valley. Silky and aromatic, it harmonizes raw clover honey with toasted almonds, yielding a refined cup smooth as knightly armor.
              </p>

              <div className="flex items-center gap-3 mb-8 text-xs font-display uppercase tracking-widest text-gray-400">
                <span>Origin: Eastern Honey Meadows</span>
                <span>•</span>
                <span className="text-primary font-bold">22 Gold Pieces</span>
              </div>

              <div className="flex flex-wrap gap-4 items-center">
                <button
                  onClick={() => handleAddToCart(roasts[1])}
                  className="arcadia-btn-primary"
                >
                  Acquire Roast — 22 GP
                </button>
                <Link
                  href="/codex/golden-knight"
                  className="arcadia-btn-outline"
                >
                  Read The Legend →
                </Link>
              </div>
            </div>
          </ScrollAnimation>

          {/* Right Media */}
          <ScrollAnimation direction="right" className="order-1 lg:order-2">
            <div className="relative aspect-[4/3] md:aspect-square overflow-hidden rounded-xs border border-primary/25 group bg-[#1a1614]">
              <Image
                src="/images/latte-art.png"
                alt="Golden Knight Signature Coffee"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />

              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-primary text-bg-dark text-[10px] font-display font-bold uppercase tracking-widest">
                  Guild Favorite
                </span>
                <span className="px-3 py-1 bg-black/80 text-primary text-[10px] font-display font-bold uppercase tracking-widest border border-primary/30 backdrop-blur-md">
                  Medium Roast
                </span>
              </div>

              <div className="absolute bottom-4 right-4 bg-black/80 border border-primary/30 p-3 flex items-center gap-2 rounded-xs backdrop-blur-md">
                <Shield className="w-4 h-4 text-primary" />
                <span className="text-[10px] font-display font-bold uppercase tracking-widest text-white">
                  Potency Level II
                </span>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          5. INTERACTIVE FEATURE — THE ORACLE PROPHECY
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-bg-dark relative overflow-hidden onyx-editorial-border">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-primary/[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
          <ScrollAnimation>
            <div className="bg-[#1a1614] border border-primary/25 rounded-xs p-8 md:p-14 relative overflow-hidden shadow-2xl">
              {/* Corner Ornaments */}
              <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-primary/40" />
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-primary/40" />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-primary/40" />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-primary/40" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3 mb-3">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="font-display text-primary text-xs font-bold tracking-[0.3em] uppercase">
                      Gemini-Powered Fate Engine
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                    What Is Your <span className="text-primary">Destined Brew</span>?
                  </h2>

                  <p className="font-serif italic text-gray-300 text-lg mb-6 leading-relaxed">
                    Let the Oracle divine your true coffee alignment. Answer five mystic questions regarding your journey, temperament, and taste, and receive an authentic prophecy crafted for your soul.
                  </p>

                  <div className="flex flex-wrap gap-4 items-center">
                    <Link
                      href="/oracle"
                      className="arcadia-btn-primary"
                    >
                      Consult The Oracle
                    </Link>
                    <span className="text-xs text-gray-500 font-display uppercase tracking-widest">
                      ✦ 5 Inquiries to Destiny
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-4 flex justify-center items-center">
                  <div className="relative w-48 h-64 sm:w-56 sm:h-72 flex items-center justify-center">
                    {/* Mystical Alchemical Backing Circle */}
                    <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl animate-pulse pointer-events-none" />

                    <svg
                      viewBox="0 0 200 420"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full h-full object-contain filter drop-shadow-[0_0_20px_rgba(198,168,124,0.4)]"
                    >
                      <defs>
                        <radialGradient id="landingOracleGrad" cx="50%" cy="50%" r="60%">
                          <stop offset="0%" stopColor="#DFBA73" stopOpacity="0.45" />
                          <stop offset="60%" stopColor="#C6A87C" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#120F0D" stopOpacity="0.8" />
                        </radialGradient>
                        <radialGradient id="landingEyeGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#FFF2D4" stopOpacity="1" />
                          <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                        </radialGradient>
                        <filter id="landingStaffGlow" x="-50%" y="-50%" width="200%" height="200%">
                          <feGaussianBlur stdDeviation="4" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Ambient base aura */}
                      <ellipse cx="100" cy="405" rx="75" ry="14" fill="#C6A87C" fillOpacity="0.25" />

                      {/* Flowing Outer Robe */}
                      <path
                        d="M60 190 C45 250 25 320 18 415 L182 415 C175 320 155 250 140 190 Z"
                        fill="url(#landingOracleGrad)"
                        stroke="#C6A87C"
                        strokeOpacity="0.5"
                        strokeWidth="1.5"
                      />

                      {/* Inner Robe Drape */}
                      <path
                        d="M75 190 C68 250 64 320 62 415 L138 415 C136 320 132 250 125 190 Z"
                        fill="#120F0D"
                        fillOpacity="0.5"
                        stroke="#C6A87C"
                        strokeOpacity="0.3"
                        strokeWidth="1"
                      />

                      {/* Torso */}
                      <path
                        d="M62 108 C60 142 58 168 60 190 L140 190 C142 168 140 142 138 108 Z"
                        fill="url(#landingOracleGrad)"
                        stroke="#C6A87C"
                        strokeOpacity="0.4"
                        strokeWidth="1"
                      />

                      {/* Left Sleeve */}
                      <path
                        d="M63 118 C50 140 34 165 26 200"
                        stroke="#C6A87C"
                        strokeOpacity="0.6"
                        strokeWidth="20"
                        strokeLinecap="round"
                        fill="none"
                      />

                      {/* Right Sleeve */}
                      <path
                        d="M137 118 C150 140 166 165 174 200"
                        stroke="#C6A87C"
                        strokeOpacity="0.6"
                        strokeWidth="20"
                        strokeLinecap="round"
                        fill="none"
                      />

                      {/* Hooded Cowl Shape */}
                      <path
                        d="M54 108 C50 68 62 40 100 32 C138 40 150 68 146 108 Z"
                        fill="#1a1512"
                        stroke="#C6A87C"
                        strokeOpacity="0.7"
                        strokeWidth="2"
                      />

                      {/* Hood Rim / Folds */}
                      <path
                        d="M68 108 C66 78 74 54 100 46 C126 54 134 78 132 108"
                        fill="none"
                        stroke="#DFBA73"
                        strokeOpacity="0.4"
                        strokeWidth="1.5"
                      />

                      {/* Face in Deep Shadow */}
                      <ellipse cx="100" cy="80" rx="22" ry="26" fill="#080706" />

                      {/* Glowing Golden Eyes */}
                      <ellipse cx="89" cy="74" rx="4" ry="2.5" fill="url(#landingEyeGlow)" />
                      <circle cx="89" cy="74" r="2" fill="#FFF2D4" />
                      <ellipse cx="111" cy="74" rx="4" ry="2.5" fill="url(#landingEyeGlow)" />
                      <circle cx="111" cy="74" r="2" fill="#FFF2D4" />

                      {/* Mystic Runes on Robe */}
                      <path d="M96 220 L104 220 M100 216 L100 224" stroke="#DFBA73" strokeWidth="1.5" opacity="0.6" />
                      <circle cx="100" cy="245" r="3" fill="none" stroke="#DFBA73" strokeWidth="1" opacity="0.6" />
                      <path d="M97 270 L103 270 M100 266 L100 274" stroke="#DFBA73" strokeWidth="1.5" opacity="0.6" />

                      {/* Oracle Staff */}
                      <line
                        x1="172"
                        y1="170"
                        x2="182"
                        y2="415"
                        stroke="#C6A87C"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />

                      {/* Crystal Staff Orb with High Glow */}
                      <circle cx="172" cy="162" r="14" fill="#D4AF37" fillOpacity="0.3" filter="url(#landingStaffGlow)" />
                      <circle cx="172" cy="162" r="8" fill="#FFF2D4" filter="url(#landingStaffGlow)" />
                      <circle cx="172" cy="162" r="4" fill="#FFFFFF" />

                      {/* Floating Mystical Sparks */}
                      <circle cx="45" cy="160" r="2" fill="#DFBA73" opacity="0.7" />
                      <circle cx="30" cy="240" r="1.5" fill="#DFBA73" opacity="0.5" />
                      <circle cx="160" cy="120" r="2.5" fill="#DFBA73" opacity="0.8" />
                      <circle cx="180" cy="230" r="1.5" fill="#DFBA73" opacity="0.6" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          6. ATMOSPHERIC HERO SPLIT 2 — THE REALMS CARTOGRAPHY
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden bg-black py-20 px-6 md:px-12 border-b border-primary/20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.png"
            alt="The 7 Realms of Coffee"
            fill
            className="object-cover object-center filter contrast-125 brightness-40 opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-transparent to-bg-dark" />
        </div>

        <div className="relative z-10 max-w-3xl text-white flex flex-col items-center text-center px-4">
          <div className="flex items-center gap-3 mb-4">
            <Compass className="w-5 h-5 text-primary" />
            <span className="text-primary font-display text-[11px] font-bold tracking-[0.35em] uppercase">
              The Grand Cartography
            </span>
            <Compass className="w-5 h-5 text-primary" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            The Seven <span className="gilded-text">Realms</span> of Origin
          </h2>

          <p className="font-serif italic text-base sm:text-lg md:text-xl text-gray-200 max-w-xl mb-8 leading-relaxed font-light">
            From the cloud-piercing plateaus of Kefa to the misty volcanic isles of the Far East, trace the sacred soil where our beans are harvested and blessed.
          </p>

          <Link
            href="/cartography"
            className="arcadia-btn-primary"
          >
            Explore The Interactive Map
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          7. THE GUILD MENU SCROLL — ROYAL DECREE
      ══════════════════════════════════════════════════════════════════ */}
      <section id="menu" className="py-28 bg-bg-dark relative onyx-editorial-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollAnimation>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="h-px w-12 bg-primary/30" />
                <span className="font-uncial text-primary text-xs tracking-[0.2em]">By Royal Decree</span>
                <span className="h-px w-12 bg-primary/30" />
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
                The Guild&apos;s Selection
              </h2>
              <p className="font-serif italic text-primary/60 text-sm">
                — Official Tavern & Sanctuary Scroll —
              </p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={0.2}>
            <div className="bg-[#1a1614] p-8 md:p-14 shadow-2xl border border-primary/20 relative mx-auto max-w-3xl rounded-xs">
              <div className="space-y-12 relative z-10">
                {menuCategories.map((cat, ci) => (
                  <div key={cat.title} className={ci > 0 ? "border-t border-primary/15 pt-10" : ""}>
                    <div className="flex items-center justify-center gap-3 mb-6">
                      <span className="text-primary/70">{cat.icon}</span>
                      <h3 className="font-display font-bold text-lg text-primary uppercase tracking-[0.22em] text-center">
                        {cat.title}
                      </h3>
                      <span className="text-primary/70">{cat.icon}</span>
                    </div>
                    <div className="space-y-6">
                      {cat.items.map((item) => (
                        <div key={item.name} className="group">
                          <div className="flex justify-between items-baseline w-full">
                            <h4 className="font-display font-bold text-base text-white group-hover:text-primary transition-colors">
                              {item.name}
                            </h4>
                            <div className="flex-grow border-b border-dotted border-primary/25 mx-3 relative -top-1" />
                            <span className="font-display font-bold text-primary text-sm">
                              {item.price}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 mt-1 leading-relaxed font-light">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center pt-8 border-t border-primary/15">
                <Link
                  href="/codex"
                  className="arcadia-btn-outline"
                >
                  View Complete Codex Catalog →
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          8. THE SCRIBE'S CRAFT & MONASTIC HERITAGE (21st Alchemical Stepper)
      ══════════════════════════════════════════════════════════════════ */}
      <AlchemicalCraftTimeline />

      {/* ══════════════════════════════════════════════════════════════════
          9. VOICES FROM THE REALM (21st Infinite Heraldic Marquee)
      ══════════════════════════════════════════════════════════════════ */}
      <HeraldicMarquee />

      {/* ══════════════════════════════════════════════════════════════════
          10. THE RAVEN'S CALL — NEWSLETTER (Dispatch Box)
      ══════════════════════════════════════════════════════════════════ */}
      <section id="newsletter" className="py-24 bg-[#161311] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <ScrollAnimation>
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-primary/30 bg-primary/10 text-primary mb-6">
              <Feather className="w-6 h-6" />
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              The <span className="gilded-text">Raven&apos;s Call</span>
            </h2>

            <p className="font-serif italic text-gray-300 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Subscribe to dispatch ravens regarding secret seasonal micro-lots, midnight harvest ceremonies, and priority allocation of rare elixirs.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your raven address (email)..."
                className="flex-1 px-5 py-3.5 bg-[#120F0D] border border-primary/30 text-white font-body text-xs focus:outline-none focus:border-primary placeholder:text-gray-600 rounded-xs"
              />
              <button
                type="submit"
                className="arcadia-btn-primary"
              >
                Join Guild
              </button>
            </form>

            <p className="text-[10px] font-display uppercase tracking-[0.25em] text-gray-500 mt-5">
              ⚜ No spam scrolls • Only authentic magical dispatches ⚜
            </p>
          </ScrollAnimation>
        </div>
      </section>
    </main>
  );
}
