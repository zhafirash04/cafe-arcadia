"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mountain,
  Flame,
  Moon,
  CupSoda,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Compass,
} from "lucide-react";

export interface CraftRitualStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  icon: typeof Mountain;
  originRealm: string;
  elevation: string;
  duration: string;
  description: string;
  alchemicalRune: string;
  keyAspects: string[];
  image: string;
  quote: string;
}

export const craftRitualSteps: CraftRitualStep[] = [
  {
    id: "step-1",
    stepNumber: "Ritual I",
    title: "Harvesting The Cloud Plateaus",
    subtitle: "Highland Hand-Picking At Sunrise",
    icon: Mountain,
    originRealm: "Kefa Volcanic Highlands",
    elevation: "2,200m+ Above Sea Level",
    duration: "Dawn Twilight Window",
    description:
      "Cherries are hand-foraged strictly by morning mist when sugar Brix levels peak at 24°+. Only deep crimson cherries are permitted into the woven monastic baskets.",
    alchemicalRune: "⛰️",
    keyAspects: [
      "100% Volcanic Soil Sourcing",
      "Manual Sugar Brix Refractometry",
      "Ethical Realm Guild Agreements",
    ],
    image: "/images/hero-bg.png",
    quote: "The bean takes its heart from the height of the sky and the breath of the clouds.",
  },
  {
    id: "step-2",
    stepNumber: "Ritual II",
    title: "Dragon-Flame Pyrolysis",
    subtitle: "Seasoned Oak & Volcanic Embers",
    icon: Flame,
    originRealm: "Northern Hearth Roastery",
    elevation: "418.5°F Pyrolysis Temp",
    duration: "13m 45s Curve",
    description:
      "Direct flame conduction over aged oak embers unlocks complex caramelization without scorching the bean's delicate floral lipids. First crack rings like distant monastery bells.",
    alchemicalRune: "🔥",
    keyAspects: [
      "Dynamic Flame Gradient Curve",
      "Acoustic First Crack Monitoring",
      "Aged Oak Charcoal Fuel",
    ],
    image: "/images/dark-roast.png",
    quote: "Fire is not an enemy to be feared, but a crucible to reveal inner spirit.",
  },
  {
    id: "step-3",
    stepNumber: "Ritual III",
    title: "Monastic Moonlit Resting",
    subtitle: "Degassing In Aged Casks",
    icon: Moon,
    originRealm: "Sanctuary Cellars",
    elevation: "Cool Dark Humidity (62%)",
    duration: "7 Days & Nights",
    description:
      "Freshly roasted beans rest in toasted charred casks under cellar stillness, allowing volatile carbon dioxide to dissipate while locking in subtle berry aromatics.",
    alchemicalRune: "🌙",
    keyAspects: [
      "Oak Cask Micro-Oxygenation",
      "Cellar Humidity Stabilization",
      "Zero Nitrogen Flushing",
    ],
    image: "/images/barista.png",
    quote: "Patience transmutes raw fire into velvet tranquility.",
  },
  {
    id: "step-4",
    stepNumber: "Ritual IV",
    title: "The Sacred Golden Extraction",
    subtitle: "Pure Mineral Spring Infusion",
    icon: CupSoda,
    originRealm: "The Alchemist's Crucible",
    elevation: "93.5°C Spring Water",
    duration: "3m 30s Pour Meditation",
    description:
      "Water sourced from mountain springs is brought to precise ritual temperature, cascading across grounds in concentric spirals to extract optimal sweetness and body.",
    alchemicalRune: "☕",
    keyAspects: [
      "Precision Gooseneck Spiral Pour",
      "Triple Micro-Mesh Cloth Filtration",
      "Crema & Clarity Equilibrium",
    ],
    image: "/images/latte-art.png",
    quote: "The final drop is the culmination of earth, fire, time, and water.",
  },
];

export default function AlchemicalCraftTimeline() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = craftRitualSteps[activeStepIndex];

  return (
    <section id="craft-timeline" className="relative w-full py-24 md:py-32 bg-[#0E0B0A] overflow-hidden border-y border-primary/20 font-body">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-primary/[0.04] rounded-full blur-[160px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-[#8B2500]/[0.05] rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-[10px] sm:text-[11px] font-display font-bold uppercase tracking-[0.3em] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span>Monastic Lineage • 21st Craft Stepper</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-4">
            The Dragon-Fire <span className="gilded-text">Ritual</span>
          </h2>

          <p className="font-serif italic text-base sm:text-lg text-gray-300 leading-relaxed">
            Trace the four sacred stages of our coffee lineage, from sunrise mountain harvesting to the final alchemical pour.
          </p>
        </div>

        {/* ══ Step Selector Navigation Bar (Horizontal on Desktop, Scrollable on Mobile) ══ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {craftRitualSteps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStepIndex(idx)}
                className={`relative p-4 sm:p-5 rounded-xl border text-left transition-all duration-300 cursor-pointer overflow-hidden group ${
                  isActive
                    ? "bg-[#181412] border-primary shadow-[0_0_25px_rgba(198,168,124,0.2)]"
                    : "bg-[#120F0D]/80 border-primary/20 hover:border-primary/50 hover:bg-[#15110F]"
                }`}
              >
                {/* Active golden highlight indicator line */}
                {isActive && (
                  <motion.div
                    layoutId="activeRitualIndicator"
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-[#D4B98E] to-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                <div className="flex items-center justify-between gap-2 mb-2">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors ${
                      isActive
                        ? "bg-primary text-bg-dark border-primary"
                        : "bg-primary/10 text-primary border-primary/30 group-hover:bg-primary/20"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-[10px] font-display uppercase tracking-widest font-semibold ${
                      isActive ? "text-primary" : "text-gray-500"
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                </div>

                <h4
                  className={`font-display text-xs sm:text-sm font-bold leading-snug transition-colors ${
                    isActive ? "text-white" : "text-gray-300 group-hover:text-white"
                  }`}
                >
                  {step.title}
                </h4>
              </button>
            );
          })}
        </div>

        {/* ══ Active Step Showcase (2-Column Editorial Master Card) ══ */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="rounded-2xl bg-[#14100E] border border-primary/30 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden"
          >
            {/* Ambient inner glow */}
            <div className="pointer-events-none absolute top-0 right-0 w-[400px] h-[400px] bg-primary/[0.05] rounded-full blur-[100px]" />

            {/* Corner medieval brackets */}
            <div className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-primary/40" />
            <div className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-primary/40" />
            <div className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-primary/40" />
            <div className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-primary/40" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              {/* Left Column: Visual Artwork & Telemetry */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-primary/30 bg-[#0A0807] shadow-xl group">
                  <Image
                    src={currentStep.image}
                    alt={currentStep.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70" />

                  {/* Badge floating over image */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-primary/30 text-primary text-[10px] font-display uppercase tracking-widest font-bold">
                    {currentStep.stepNumber} • {currentStep.alchemicalRune}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-black/80 backdrop-blur-md border border-primary/20 text-white">
                    <p className="font-serif italic text-xs text-gray-300 leading-snug">
                      &ldquo;{currentStep.quote}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Telemetry Metric Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-black/40 border border-primary/20">
                    <div className="flex items-center gap-1 text-[9px] font-display text-primary uppercase tracking-widest mb-1">
                      <Compass className="w-3 h-3 text-primary" />
                      <span>Realm Territory</span>
                    </div>
                    <span className="text-xs font-medium text-gray-200 block truncate">
                      {currentStep.originRealm}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-black/40 border border-primary/20">
                    <div className="flex items-center gap-1 text-[9px] font-display text-primary uppercase tracking-widest mb-1">
                      <ShieldCheck className="w-3 h-3 text-primary" />
                      <span>Process Cadence</span>
                    </div>
                    <span className="text-xs font-medium text-gray-200 block truncate">
                      {currentStep.duration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative Lore & Alchemical Key Aspects */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-primary font-display text-[11px] font-bold tracking-[0.25em] uppercase mb-2">
                  <span>{currentStep.subtitle}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold text-white mb-4 tracking-tight leading-tight">
                  {currentStep.title}
                </h3>

                <p className="font-serif italic text-gray-200 text-base sm:text-lg leading-relaxed mb-6">
                  {currentStep.description}
                </p>

                {/* Key Alchemical Aspects */}
                <div className="space-y-2.5 mb-8">
                  <span className="text-[10px] font-display text-primary uppercase tracking-[0.2em] font-semibold block mb-2">
                    Sacred Execution Pillars
                  </span>
                  {currentStep.keyAspects.map((aspect, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-2.5 rounded-lg bg-black/30 border border-primary/15"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-xs text-gray-300 font-medium">
                        {aspect}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Step navigation buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-primary/20">
                  <button
                    onClick={() =>
                      setActiveStepIndex((prev) =>
                        prev === 0 ? craftRitualSteps.length - 1 : prev - 1
                      )
                    }
                    className="text-xs font-display uppercase tracking-widest text-gray-400 hover:text-primary transition-colors cursor-pointer"
                  >
                    ← Previous Phase
                  </button>

                  <button
                    onClick={() =>
                      setActiveStepIndex((prev) =>
                        prev === craftRitualSteps.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="px-5 py-2.5 rounded-lg bg-primary text-bg-dark text-xs font-display font-bold uppercase tracking-widest hover:bg-[#D4B98E] transition-all flex items-center gap-2 shadow-lg shadow-primary/20 cursor-pointer"
                  >
                    <span>
                      {activeStepIndex === craftRitualSteps.length - 1
                        ? "Repeat Ritual"
                        : "Next Phase"}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
