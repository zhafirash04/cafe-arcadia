"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Mountain, Flame, Moon, CupSoda, ChevronRight, ChevronLeft } from "lucide-react";

export interface CraftRitualStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  icon: typeof Mountain;
  originRealm: string;
  duration: string;
  description: string;
  keyAspects: string[];
  image: string;
  quote: string;
}

export const craftRitualSteps: CraftRitualStep[] = [
  {
    id: "step-1",
    stepNumber: "Phase 1",
    title: "Harvesting The Cloud Plateaus",
    subtitle: "Highland hand-picking at sunrise",
    icon: Mountain,
    originRealm: "Kefa Volcanic Highlands",
    duration: "Dawn twilight window",
    description:
      "Cherries are hand-foraged strictly by morning mist when sugar Brix levels peak at 24°+. Only deep crimson cherries are permitted into the woven monastic baskets.",
    keyAspects: [
      "100% volcanic soil sourcing",
      "Manual sugar Brix refractometry",
      "Ethical realm guild agreements",
    ],
    image: "/images/hero-bg.jpg",
    quote: "The bean takes its heart from the height of the sky and the breath of the clouds.",
  },
  {
    id: "step-2",
    stepNumber: "Phase 2",
    title: "Dragon-Flame Pyrolysis",
    subtitle: "Seasoned oak and volcanic embers",
    icon: Flame,
    originRealm: "Northern Hearth Roastery",
    duration: "13m 45s curve",
    description:
      "Direct flame conduction over aged oak embers unlocks complex caramelization without scorching the bean's delicate floral lipids. First crack rings like distant monastery bells.",
    keyAspects: [
      "Dynamic flame gradient curve",
      "Acoustic first crack monitoring",
      "Aged oak charcoal fuel",
    ],
    image: "/images/dark-roast.jpg",
    quote: "Fire is not an enemy to be feared, but a crucible to reveal inner spirit.",
  },
  {
    id: "step-3",
    stepNumber: "Phase 3",
    title: "Monastic Moonlit Resting",
    subtitle: "Degassing in aged casks",
    icon: Moon,
    originRealm: "Sanctuary Cellars",
    duration: "7 days and nights",
    description:
      "Freshly roasted beans rest in toasted charred casks under cellar stillness, allowing volatile carbon dioxide to dissipate while locking in subtle berry aromatics.",
    keyAspects: [
      "Oak cask micro-oxygenation",
      "Cellar humidity stabilization",
      "Zero nitrogen flushing",
    ],
    image: "/images/barista.jpg",
    quote: "Patience transmutes raw fire into velvet tranquility.",
  },
  {
    id: "step-4",
    stepNumber: "Phase 4",
    title: "The Sacred Golden Extraction",
    subtitle: "Pure mineral spring infusion",
    icon: CupSoda,
    originRealm: "The Alchemist's Crucible",
    duration: "3m 30s pour meditation",
    description:
      "Water sourced from mountain springs is brought to precise ritual temperature, cascading across grounds in concentric spirals to extract optimal sweetness and body.",
    keyAspects: [
      "Precision gooseneck spiral pour",
      "Triple micro-mesh cloth filtration",
      "Crema and clarity equilibrium",
    ],
    image: "/images/latte-art.jpg",
    quote: "The final drop is the culmination of earth, fire, time, and water.",
  },
];

export default function AlchemicalCraftTimeline() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = craftRitualSteps[activeStepIndex];

  return (
    <section
      id="craft-timeline"
      className="relative w-full border-y border-rule bg-surface-deep py-24 md:py-32"
    >
      <div className="container mx-auto">
        <div className="mb-12 max-w-2xl md:mb-16">
          <h2 className="font-display font-bold text-text-dark">
            The Dragon-Fire Ritual
          </h2>
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-text-secondary">
            Four stages from sunrise highland harvest to the final alchemical pour.
          </p>
        </div>

        {/* Phase selector */}
        <div
          className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="Roasting ritual phases"
        >
          {craftRitualSteps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStepIndex(idx)}
                className={`rounded-card border p-5 text-left transition-colors cursor-pointer ${
                  isActive
                    ? "border-primary bg-surface-raised"
                    : "border-rule bg-surface-dark hover:border-primary/60"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <Icon
                    className={`h-5 w-5 ${isActive ? "text-primary" : "text-text-muted"}`}
                    aria-hidden="true"
                  />
                  <span className={`text-xs ${isActive ? "text-primary" : "text-text-muted"}`}>
                    {step.stepNumber}
                  </span>
                </div>
                <span className={`block font-display text-sm font-bold leading-snug ${isActive ? "text-text-dark" : "text-text-secondary"}`}>
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active phase panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.id}
            role="tabpanel"
            initial={{ opacity: 0.4, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.4, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-card border border-rule bg-surface-dark p-6 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col gap-4 lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-rule bg-bg-dark">
                  <Image
                    src={currentStep.image}
                    alt={currentStep.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <blockquote className="font-serif text-sm italic leading-relaxed text-text-secondary">
                  &ldquo;{currentStep.quote}&rdquo;
                </blockquote>
                <dl className="grid grid-cols-2 gap-4 border-t border-rule pt-4 text-sm">
                  <div>
                    <dt className="text-xs text-text-muted">Origin realm</dt>
                    <dd className="mt-1 text-text-dark">{currentStep.originRealm}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-text-muted">Cadence</dt>
                    <dd className="mt-1 text-text-dark">{currentStep.duration}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col lg:col-span-7">
                <p className="text-sm text-primary">{currentStep.subtitle}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-text-dark sm:text-3xl">
                  {currentStep.title}
                </h3>
                <p className="mt-4 font-serif text-base italic leading-relaxed text-text-secondary sm:text-lg">
                  {currentStep.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-rule pt-6 text-sm text-text-dark">
                  {currentStep.keyAspects.map((aspect) => (
                    <li key={aspect} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                      <span>{aspect}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-rule pt-6">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStepIndex((prev) =>
                        prev === 0 ? craftRitualSteps.length - 1 : prev - 1
                      )
                    }
                    className="arcadia-btn-outline"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveStepIndex((prev) =>
                        prev === craftRitualSteps.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="arcadia-btn-primary"
                  >
                    <span>
                      {activeStepIndex === craftRitualSteps.length - 1
                        ? "Repeat ritual"
                        : "Next phase"}
                    </span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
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
