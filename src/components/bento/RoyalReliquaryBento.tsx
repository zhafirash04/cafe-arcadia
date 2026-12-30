"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useCart } from "@/context/CartContext";
import ScrollAnimation from "@/components/ScrollAnimation";
import { Flame, Compass, Plus, Check } from "lucide-react";

const tastingNotes = ["Dark Cocoa", "Smoky Ash", "Wild Molasses"];

const sacredRealms = [
  { name: "Kefa Highlands", type: "Volcanic", alt: "2,200 m" },
  { name: "King's Valley", type: "Meadow", alt: "480 m" },
  { name: "Ancient Canopy", type: "Mistwood", alt: "1,100 m" },
];

function ReliquaryPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-card border border-rule bg-surface-dark ${className}`}
    >
      {children}
    </article>
  );
}

export default function RoyalReliquaryBento() {
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (item: {
    id: string;
    name: string;
    price: number;
    image: string;
    tag: string;
  }) => {
    addItem(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  return (
    <section
      id="chapter-roasts"
      className="relative w-full border-y border-rule bg-surface-deep py-20 md:py-28"
    >
      <div className="container mx-auto">
        <ScrollAnimation className="mb-12 max-w-2xl md:mb-16">
          <h2 className="font-display font-bold text-text-dark">
            The Royal Reliquary
          </h2>
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-text-secondary">
            Single-origin harvests, live hearth readings, and direct routes to our seven growing realms.
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Featured Roast: Dragon's Breath */}
          <ReliquaryPanel className="lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-b border-rule px-6 py-4 sm:px-8">
              <span className="text-sm font-bold text-primary">
                Master origin spotlight
              </span>
              <span className="num text-xs text-text-muted">
                Harvest ARC-892
              </span>
            </div>

            <div className="grid flex-1 grid-cols-1 md:grid-cols-5">
              <div className="relative min-h-[240px] border-b border-rule bg-bg-dark md:col-span-2 md:min-h-0 md:border-b-0 md:border-r">
                <Image
                  src="/images/dark-roast.jpg"
                  alt="Dragon's Breath Dark Roast"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center px-6 py-8 sm:px-8 md:col-span-3">
                <p className="text-xs text-primary">
                  Northern Volcanic Peaks, Kefa Highlands
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold text-text-dark">
                  Dragon&apos;s Breath
                </h3>

                <ul className="my-5 flex flex-wrap gap-2 border-y border-rule py-3 text-xs text-text-secondary">
                  {tastingNotes.map((note) => (
                    <li
                      key={note}
                      className="rounded-card border border-rule bg-bg-dark px-2.5 py-1"
                    >
                      {note}
                    </li>
                  ))}
                </ul>

                <p className="font-serif text-sm italic leading-relaxed text-text-secondary">
                  Harvested at high altitude and roasted over raw oak embers. Intense, smoky, with dark cacao and wild molasses.
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="num font-display text-2xl font-bold text-primary">
                    18 GP
                  </span>
                  <span className="text-xs text-text-muted">
                    Potency level IV, Dark Roast
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule px-6 py-4 sm:px-8">
              <span className="text-xs text-text-muted">
                Available in roastery
              </span>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/codex/dragons-breath"
                  className="arcadia-btn-outline"
                >
                  Read legend
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    handleQuickAdd({
                      id: "dragons-breath",
                      name: "Dragon's Breath",
                      price: 18,
                      image: "/images/dark-roast.jpg",
                      tag: "Dark Roast",
                    })
                  }
                  className="arcadia-btn-primary"
                >
                  {addedId === "dragons-breath" ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Acquire roast</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </ReliquaryPanel>

          {/* Right Stacked Panels */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            {/* Hearth Telemetry */}
            <ReliquaryPanel className="flex-1">
              <div className="flex-1 p-6 sm:p-8">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
                    <Flame className="h-4 w-4" aria-hidden="true" />
                    Hearth telemetry
                  </span>
                  <span className="text-xs text-text-muted">Roastery log</span>
                </div>

                <h4 className="font-display text-lg font-bold text-text-dark">
                  Dragon-Flame Pyrolysis
                </h4>
                <p className="mt-1.5 font-serif text-sm italic leading-relaxed text-text-secondary">
                  Copper chamber held steady at optimal atmospheric density.
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-rule pt-4">
                  <div>
                    <dt className="text-xs text-text-muted">Hearth temp</dt>
                    <dd className="num mt-1 font-display text-2xl font-bold text-primary">
                      418.5°F
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-text-muted">Elevation</dt>
                    <dd className="num mt-1 font-display text-2xl font-bold text-text-dark">
                      2,200 m
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex items-center justify-between border-t border-rule px-6 py-3 text-xs text-text-muted sm:px-8">
                <span>Next drop in 4 bells</span>
                <span className="text-primary">100% Ethical Trade</span>
              </div>
            </ReliquaryPanel>

            {/* Known Realms */}
            <ReliquaryPanel className="flex-1">
              <div className="flex-1 p-6 sm:p-8">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    Kingdom map
                  </span>
                  <span className="text-xs text-text-muted">7 sacred realms</span>
                </div>

                <h4 className="font-display text-lg font-bold text-text-dark">
                  The Known Realms
                </h4>

                <ul className="mt-4 divide-y divide-rule border-t border-rule">
                  {sacredRealms.map((realm) => (
                    <li
                      key={realm.name}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <span className="font-serif italic text-text-dark">
                        {realm.name}
                      </span>
                      <span className="text-xs text-text-muted">{realm.type}</span>
                      <span className="num text-xs text-primary">{realm.alt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/cartography"
                className="block border-t border-rule px-6 py-4 text-sm font-bold text-primary transition-colors hover:bg-surface-raised sm:px-8"
              >
                Open interactive cartography
              </Link>
            </ReliquaryPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
