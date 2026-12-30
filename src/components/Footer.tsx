"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-surface-deep pt-20 pb-12 font-body text-text-dark">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 gap-12 border-b border-rule pb-14 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Brand & Lore */}
          <div className="lg:col-span-2">
            <Link href="/" className="mb-5 inline-flex items-center gap-3">
              <div className="relative h-9 w-9 shrink-0">
                <Image
                  src="/images/logo.svg"
                  alt="Café Arcadia"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold leading-none text-text-dark">
                  Café Arcadia
                </span>
                <span className="mt-1 text-xs text-text-muted">
                  Sanctuary of Flavor
                </span>
              </div>
            </Link>

            <p className="mb-6 max-w-sm font-serif text-sm italic leading-relaxed text-text-secondary">
              &ldquo;Forged in the age of myth, where single-origin craftsmanship meets ancient alchemy. Every roast honors the sacred lineage of the realm.&rdquo;
            </p>

            <div className="inline-flex items-center gap-2 rounded-card border border-rule bg-surface-dark px-3 py-1.5 text-xs text-primary">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>100% Ethical Monastic Fair Trade</span>
            </div>
          </div>

          {/* The Armory */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-primary">The Armory</h4>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li>
                <Link href="/codex/dragons-breath" className="transition-colors hover:text-primary">
                  Dragon&apos;s Breath (Dark)
                </Link>
              </li>
              <li>
                <Link href="/codex/golden-knight" className="transition-colors hover:text-primary">
                  Golden Knight (Medium)
                </Link>
              </li>
              <li>
                <Link href="/codex/elfs-morning" className="transition-colors hover:text-primary">
                  Elf&apos;s Morning (Light)
                </Link>
              </li>
              <li>
                <Link href="/codex/void-essence" className="transition-colors hover:text-primary">
                  Void Essence Cold Brew
                </Link>
              </li>
              <li>
                <Link href="/codex" className="text-primary underline underline-offset-4 transition-colors hover:text-text-dark">
                  All blends and codex
                </Link>
              </li>
            </ul>
          </div>

          {/* The Sanctum */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-primary">The Sanctum</h4>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li>
                <Link href="/alchemist" className="transition-colors hover:text-primary">
                  The Alchemist Table
                </Link>
              </li>
              <li>
                <Link href="/oracle" className="transition-colors hover:text-primary">
                  The Oracle AI Quiz
                </Link>
              </li>
              <li>
                <Link href="/cartography" className="transition-colors hover:text-primary">
                  The Realms Cartography
                </Link>
              </li>
              <li>
                <Link href="/#menu" className="transition-colors hover:text-primary">
                  Guild Menu Scroll
                </Link>
              </li>
              <li>
                <Link href="/#craft-timeline" className="transition-colors hover:text-primary">
                  The Dragon-Fire Ritual
                </Link>
              </li>
            </ul>
          </div>

          {/* Tavern Hours */}
          <div>
            <h4 className="mb-4 text-sm font-bold text-primary">Tavern Hours</h4>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li className="flex justify-between gap-2 border-b border-rule pb-2">
                <span>Solar Days (Mon to Fri)</span>
                <span className="num text-text-dark">06:00 to 22:00</span>
              </li>
              <li className="flex justify-between gap-2 border-b border-rule pb-2">
                <span>Lunar Days (Sat to Sun)</span>
                <span className="num text-text-dark">08:00 to 00:00</span>
              </li>
              <li className="pt-1 font-serif text-xs italic text-text-muted">
                King&apos;s Landing Square and Mage Tower
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-text-muted sm:flex-row">
          <p>
            © 2026 Café Arcadia. All proprietary lore and blends preserved within the realm.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/codex" className="transition-colors hover:text-primary">
              The Codex
            </Link>
            <Link href="/oracle" className="transition-colors hover:text-primary">
              Oracle Prophecy
            </Link>
            <Link href="/cartography" className="transition-colors hover:text-primary">
              Cartography
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
