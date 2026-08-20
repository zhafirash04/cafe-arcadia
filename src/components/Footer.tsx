"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0C0A09] pt-24 pb-12 border-t border-primary/20 text-text-dark font-body">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Upper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-primary/15">
          {/* Col 1: Brand & Lore */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="relative h-10 w-10">
                <Image
                  src="/images/logo.svg"
                  alt="Café Arcadia Crest"
                  fill
                  className="object-contain drop-shadow-[0_0_8px_rgba(198,168,124,0.3)]"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl text-primary tracking-[0.25em] uppercase leading-none">
                  Café Arcadia
                </span>
                <span className="font-display font-medium text-[10px] text-gray-500 tracking-[0.35em] uppercase leading-none mt-1">
                  Sanctuary of Flavor
                </span>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-serif italic max-w-sm">
              &ldquo;Forged in the age of myth, where single-origin craftsmanship meets ancient alchemy. Every roast honors the sacred lineage of the realm.&rdquo;
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xs bg-primary/10 border border-primary/25 text-primary text-[10px] font-display font-semibold uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Ethical Monastic Fair Trade
            </div>
          </div>

          {/* Col 2: The Armory */}
          <div>
            <h4 className="font-display font-bold text-primary uppercase tracking-[0.25em] mb-5 text-xs flex items-center gap-2">
              The Armory
            </h4>
            <ul className="space-y-3 text-xs font-display tracking-wider text-gray-400">
              <li>
                <Link href="/codex/dragons-breath" className="hover:text-primary transition-colors">
                  Dragon&apos;s Breath (Dark)
                </Link>
              </li>
              <li>
                <Link href="/codex/golden-knight" className="hover:text-primary transition-colors">
                  Golden Knight (Medium)
                </Link>
              </li>
              <li>
                <Link href="/codex/elfs-morning" className="hover:text-primary transition-colors">
                  Elf&apos;s Morning (Light)
                </Link>
              </li>
              <li>
                <Link href="/codex/void-essence" className="hover:text-primary transition-colors">
                  Void Essence Cold Brew
                </Link>
              </li>
              <li>
                <Link href="/codex" className="text-primary hover:underline">
                  All Blends & Codex →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: The Sanctum */}
          <div>
            <h4 className="font-display font-bold text-primary uppercase tracking-[0.25em] mb-5 text-xs">
              The Sanctum
            </h4>
            <ul className="space-y-3 text-xs font-display tracking-wider text-gray-400">
              <li>
                <Link href="/alchemist" className="hover:text-primary transition-colors">
                  The Alchemist Table
                </Link>
              </li>
              <li>
                <Link href="/oracle" className="hover:text-primary transition-colors">
                  The Oracle AI Quiz
                </Link>
              </li>
              <li>
                <Link href="/cartography" className="hover:text-primary transition-colors">
                  The Realms Cartography
                </Link>
              </li>
              <li>
                <Link href="/#menu" className="hover:text-primary transition-colors">
                  Guild Menu Scroll
                </Link>
              </li>
              <li>
                <Link href="/#craft" className="hover:text-primary transition-colors">
                  The Scribe&apos;s Chronicle
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Sanctuary Taverns */}
          <div>
            <h4 className="font-display font-bold text-primary uppercase tracking-[0.25em] mb-5 text-xs">
              Tavern Hours
            </h4>
            <ul className="space-y-3 text-xs text-gray-400 font-display tracking-wider">
              <li className="flex justify-between border-b border-primary/10 pb-2">
                <span>Solar Days (M-F)</span>
                <span className="text-white font-mono">06:00 - 22:00</span>
              </li>
              <li className="flex justify-between border-b border-primary/10 pb-2">
                <span>Lunar Days (S-S)</span>
                <span className="text-white font-mono">08:00 - 00:00</span>
              </li>
              <li className="text-[11px] text-gray-500 font-serif italic pt-1">
                King&apos;s Landing Square & Mage Tower
              </li>
            </ul>
          </div>
        </div>

        {/* Lower Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 font-display tracking-wider">
          <p className="mb-4 sm:mb-0">
            © 2026 Café Arcadia. All proprietary lore & blends preserved within the realm.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/codex" className="hover:text-primary transition-colors">
              The Codex
            </Link>
            <span>•</span>
            <Link href="/oracle" className="hover:text-primary transition-colors">
              Oracle Prophecy
            </Link>
            <span>•</span>
            <Link href="/cartography" className="hover:text-primary transition-colors">
              Cartography
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
