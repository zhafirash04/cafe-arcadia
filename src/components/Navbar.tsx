"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";

interface MegaSubItem {
  name: string;
  href: string;
  badge?: string;
}

interface MegaCategory {
  title: string;
  items: MegaSubItem[];
  featured?: {
    title: string;
    description: string;
    image: string;
    href: string;
    ctaText: string;
    badge?: string;
  };
}

const MEGA_MENUS: Record<string, MegaCategory[]> = {
  armory: [
    {
      title: "Legendary Roasts",
      items: [
        { name: "Dragon's Breath (Dark)", href: "/codex/dragons-breath", badge: "Potent" },
        { name: "Golden Knight (Medium)", href: "/codex/golden-knight", badge: "Guild pick" },
        { name: "Elf's Morning (Light)", href: "/codex/elfs-morning", badge: "Rare" },
        { name: "All whole beans and blends", href: "/codex" },
      ],
      featured: {
        title: "Dragon's Breath",
        description: "Roasted over dragon flame with notes of smoky ash and dark chocolate.",
        image: "/images/dark-roast.jpg",
        href: "/codex/dragons-breath",
        ctaText: "Explore roast",
        badge: "House dark",
      },
    },
    {
      title: "Potions and Elixirs",
      items: [
        { name: "Mystic Green Matcha", href: "/codex/mystic-green" },
        { name: "Healer's Chamomile", href: "/codex/healers-chamomile" },
        { name: "Royal Grey Infusion", href: "/codex/royal-grey" },
        { name: "Ancient Cold Brews", href: "/codex" },
      ],
      featured: {
        title: "Void Essence Cold Brew",
        description: "Steeped for 48 hours in darkness for deep clarity.",
        image: "/images/espresso-shot.jpg",
        href: "/codex/void-essence",
        ctaText: "View formula",
        badge: "Alchemist tier",
      },
    },
    {
      title: "Guild Provisions",
      items: [
        { name: "Traveler's Flasks", href: "/codex/travelers-flask" },
        { name: "Golden Chalices and Mugs", href: "/alchemist" },
        { name: "Winter's Solstice (Seasonal)", href: "/codex/winters-solstice" },
        { name: "Desert Mirage (Limited)", href: "/codex/desert-mirage" },
      ],
      featured: {
        title: "The Alchemist's Table",
        description: "Custom brew builder: select your base, essences, and vessel.",
        image: "/images/latte-art.jpg",
        href: "/alchemist",
        ctaText: "Begin ritual",
        badge: "Interactive",
      },
    },
  ],
  sanctum: [
    {
      title: "Interactive Chambers",
      items: [
        { name: "The Oracle AI Fate Quiz", href: "/oracle", badge: "Gemini AI" },
        { name: "The Alchemist Drink Builder", href: "/alchemist", badge: "Custom" },
        { name: "The Realms Cartography Map", href: "/cartography", badge: "7 realms" },
        { name: "The Guild Menu Scroll", href: "/#menu" },
      ],
      featured: {
        title: "The Oracle of Destiny",
        description: "Answer five questions and let the Oracle reveal your roast.",
        image: "/images/hero-bg.jpg",
        href: "/oracle",
        ctaText: "Consult Oracle",
        badge: "Prophecy",
      },
    },
    {
      title: "Lore and Craft",
      items: [
        { name: "The Scribe's Chronicle", href: "/#craft-timeline" },
        { name: "Dragon-Fire Roasting Method", href: "/#craft-timeline" },
        { name: "Monastic Lineage and Ethics", href: "/#craft-timeline" },
        { name: "Voices of the Realm", href: "/#testimonials" },
      ],
      featured: {
        title: "The Realms of Arcadia",
        description: "Explore the 7 coffee-producing kingdoms from Kefa to Ember Isles.",
        image: "/images/barista.jpg",
        href: "/cartography",
        ctaText: "Open map",
        badge: "World lore",
      },
    },
  ],
};

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { totalItems, toggleCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`fixed inset-x-0 top-0 z-[300] transition-colors duration-300 ${
          scrolled
            ? "bg-surface-deep/95 backdrop-blur-md border-b border-rule"
            : "bg-surface-deep/40 backdrop-blur-sm border-b border-transparent"
        }`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="container mx-auto">
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Brand Wordmark */}
            <Link href="/" className="flex items-center gap-3 shrink-0 group">
              <div className="relative h-9 w-9 shrink-0">
                <Image
                  src="/images/logo.svg"
                  alt="Café Arcadia"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <span className="font-display text-lg font-bold text-text-dark whitespace-nowrap">
                Café Arcadia
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-7 text-sm font-body text-text-secondary">
              <button
                type="button"
                onMouseEnter={() => setActiveMenu("armory")}
                onClick={() => setActiveMenu(activeMenu === "armory" ? null : "armory")}
                aria-expanded={activeMenu === "armory"}
                className={`inline-flex items-center gap-1.5 py-2 whitespace-nowrap transition-colors hover:text-primary cursor-pointer ${
                  activeMenu === "armory" ? "text-primary" : ""
                }`}
              >
                The Armory
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onMouseEnter={() => setActiveMenu("sanctum")}
                onClick={() => setActiveMenu(activeMenu === "sanctum" ? null : "sanctum")}
                aria-expanded={activeMenu === "sanctum"}
                className={`inline-flex items-center gap-1.5 py-2 whitespace-nowrap transition-colors hover:text-primary cursor-pointer ${
                  activeMenu === "sanctum" ? "text-primary" : ""
                }`}
              >
                The Sanctum
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <Link
                href="/codex"
                className={`py-2 whitespace-nowrap transition-colors hover:text-primary ${
                  pathname?.startsWith("/codex") ? "text-primary font-bold" : ""
                }`}
              >
                The Codex
              </Link>
              <Link
                href="/cartography"
                className={`py-2 whitespace-nowrap transition-colors hover:text-primary ${
                  pathname === "/cartography" ? "text-primary font-bold" : ""
                }`}
              >
                The Realms
              </Link>
              <Link
                href="/oracle"
                className={`py-2 whitespace-nowrap transition-colors hover:text-primary ${
                  pathname === "/oracle" ? "text-primary font-bold" : ""
                }`}
              >
                The Oracle
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search the realm"
                className="inline-flex h-10 w-10 items-center justify-center rounded-card border border-transparent text-text-secondary transition-colors hover:border-rule hover:text-primary cursor-pointer"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={toggleCart}
                aria-label={`Open guild bag (${totalItems} items)`}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-card border border-rule text-text-dark transition-colors hover:border-primary hover:text-primary cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-accent-ink">
                    {totalItems}
                  </span>
                )}
              </button>

              <Link
                href="/#newsletter"
                className="hidden xl:inline-flex arcadia-btn-primary"
              >
                Inner Circle
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-card border border-rule text-text-dark transition-colors hover:border-primary hover:text-primary cursor-pointer"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-full border-b border-rule bg-surface-dark py-10"
              onMouseEnter={() => setActiveMenu(activeMenu)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="container mx-auto grid grid-cols-1 gap-10 md:grid-cols-3">
                {MEGA_MENUS[activeMenu]?.map((cat) => (
                  <div key={cat.title} className="flex flex-col gap-4">
                    <h3 className="border-b border-rule pb-2 font-body text-sm font-bold text-primary">
                      {cat.title}
                    </h3>

                    <ul className="space-y-3">
                      {cat.items.map((item) => (
                        <li key={item.name}>
                          <Link
                            href={item.href}
                            onClick={() => setActiveMenu(null)}
                            className="flex items-center justify-between gap-2 text-sm text-text-secondary transition-colors hover:text-primary"
                          >
                            <span>{item.name}</span>
                            {item.badge && (
                              <span className="rounded-card border border-rule bg-surface-raised px-2 py-0.5 text-xs text-primary whitespace-nowrap">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    {cat.featured && (
                      <Link
                        href={cat.featured.href}
                        onClick={() => setActiveMenu(null)}
                        className="mt-2 block overflow-hidden rounded-card border border-rule bg-bg-dark p-3 transition-colors hover:border-primary"
                      >
                        <div className="relative mb-3 h-24 w-full overflow-hidden rounded-card bg-surface-deep">
                          <Image
                            src={cat.featured.image}
                            alt={cat.featured.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <p className="font-display text-sm font-bold text-text-dark">
                          {cat.featured.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                          {cat.featured.description}
                        </p>
                        <span className="mt-2 inline-block text-xs font-bold text-primary underline underline-offset-4">
                          {cat.featured.ctaText}
                        </span>
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[400] flex items-start justify-center bg-surface-deep/85 px-4 pt-24 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Search the codex"
          >
            <motion.div
              initial={{ scale: 0.98, y: -12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: -12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl rounded-card border border-rule bg-surface-dark p-6 md:p-8 shadow-soft"
            >
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-card text-text-secondary transition-colors hover:text-primary cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="mb-6">
                <label
                  htmlFor="realm-search"
                  className="mb-3 block text-sm font-bold text-primary"
                >
                  Search the codex and realm archives
                </label>
                <div className="relative flex items-center border-b border-rule pb-2">
                  <Search className="mr-3 h-5 w-5 text-text-muted" aria-hidden="true" />
                  <input
                    id="realm-search"
                    type="text"
                    placeholder="Dragon's Breath, Gesha, cold brew, alchemist"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="w-full bg-transparent py-2 font-body text-base text-text-dark placeholder:text-text-muted focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs text-text-muted">Quick links</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Dragon's Breath", href: "/codex/dragons-breath" },
                    { label: "Golden Knight", href: "/codex/golden-knight" },
                    { label: "The Oracle Quiz", href: "/oracle" },
                    { label: "Alchemist Table", href: "/alchemist" },
                    { label: "The Realms Map", href: "/cartography" },
                    { label: "Void Essence", href: "/codex/void-essence" },
                  ].map((term) => (
                    <Link
                      key={term.label}
                      href={term.href}
                      onClick={() => setSearchOpen(false)}
                      className="rounded-card border border-rule bg-bg-dark px-3.5 py-2 text-xs text-text-secondary transition-colors hover:border-primary hover:text-primary"
                    >
                      {term.label}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[400] flex justify-start bg-surface-deep/85 backdrop-blur-sm lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full w-4/5 max-w-sm flex-col justify-between overflow-y-auto border-r border-rule bg-bg-dark p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-rule pb-5">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/logo.svg"
                      alt="Café Arcadia"
                      width={32}
                      height={32}
                      className="object-contain"
                    />
                    <span className="font-display text-lg font-bold text-text-dark">
                      Café Arcadia
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-card text-text-secondary transition-colors hover:text-primary cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-8 space-y-8">
                  <div>
                    <p className="mb-3 text-xs font-bold text-primary">The Armory</p>
                    <div className="flex flex-col space-y-3 text-sm">
                      <Link
                        href="/codex"
                        onClick={() => setMobileOpen(false)}
                        className={`transition-colors hover:text-primary ${
                          pathname?.startsWith("/codex") ? "font-bold text-primary" : "text-text-secondary"
                        }`}
                      >
                        The Codex (All Blends)
                      </Link>
                      <Link
                        href="/codex/dragons-breath"
                        onClick={() => setMobileOpen(false)}
                        className={`transition-colors hover:text-primary ${
                          pathname === "/codex/dragons-breath" ? "font-bold text-primary" : "text-text-secondary"
                        }`}
                      >
                        Dragon&apos;s Breath Roast
                      </Link>
                      <Link
                        href="/codex/golden-knight"
                        onClick={() => setMobileOpen(false)}
                        className={`transition-colors hover:text-primary ${
                          pathname === "/codex/golden-knight" ? "font-bold text-primary" : "text-text-secondary"
                        }`}
                      >
                        Golden Knight Signature
                      </Link>
                      <Link
                        href="/#menu"
                        onClick={() => setMobileOpen(false)}
                        className="text-text-secondary transition-colors hover:text-primary"
                      >
                        Guild Menu Scroll
                      </Link>
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-xs font-bold text-primary">The Sanctum and Lore</p>
                    <div className="flex flex-col space-y-3 text-sm">
                      <Link
                        href="/alchemist"
                        onClick={() => setMobileOpen(false)}
                        className={`transition-colors hover:text-primary ${
                          pathname === "/alchemist" ? "font-bold text-primary" : "text-text-secondary"
                        }`}
                      >
                        The Alchemist (Custom Drink)
                      </Link>
                      <Link
                        href="/oracle"
                        onClick={() => setMobileOpen(false)}
                        className={`transition-colors hover:text-primary ${
                          pathname === "/oracle" ? "font-bold text-primary" : "text-text-secondary"
                        }`}
                      >
                        The Oracle (AI Fate Quiz)
                      </Link>
                      <Link
                        href="/cartography"
                        onClick={() => setMobileOpen(false)}
                        className={`transition-colors hover:text-primary ${
                          pathname === "/cartography" ? "font-bold text-primary" : "text-text-secondary"
                        }`}
                      >
                        The Realms (Interactive Map)
                      </Link>
                      <Link
                        href="/#craft-timeline"
                        onClick={() => setMobileOpen(false)}
                        className="text-text-secondary transition-colors hover:text-primary"
                      >
                        The Dragon-Fire Ritual
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-rule pt-6">
                <Link
                  href="/#newsletter"
                  onClick={() => setMobileOpen(false)}
                  className="arcadia-btn-primary w-full"
                >
                  Join Inner Circle
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
