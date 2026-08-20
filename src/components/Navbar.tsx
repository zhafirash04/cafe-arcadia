"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { useCart } from "@/context/CartContext";
import AmbientSoundToggle from "@/components/AmbientSoundToggle";
import {
  ChevronDown,
  Search,
  X,
  Sparkles,
} from "lucide-react";

interface MegaSubItem {
  name: string;
  href: string;
  badge?: string;
  desc?: string;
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
        { name: "Golden Knight (Medium)", href: "/codex/golden-knight", badge: "Guild Fav" },
        { name: "Elf's Morning (Light)", href: "/codex/elfs-morning", badge: "Rare" },
        { name: "All Whole Beans & Blends", href: "/codex" },
      ],
      featured: {
        title: "Dragon's Breath",
        description: "Roasted over dragon flame with notes of smoky ash & dark chocolate.",
        image: "/images/dark-roast.png",
        href: "/codex/dragons-breath",
        ctaText: "Explore Roast",
        badge: "Signpost Offering",
      },
    },
    {
      title: "Potions & Elixirs",
      items: [
        { name: "Mystic Green Matcha", href: "/codex/mystic-green" },
        { name: "Healer's Chamomile", href: "/codex/healers-chamomile" },
        { name: "Royal Grey Infusion", href: "/codex/royal-grey" },
        { name: "Ancient Cold Brews", href: "/codex" },
      ],
      featured: {
        title: "Void Essence Cold Brew",
        description: "Steeped for 48 hours in absolute darkness for pure arcane clarity.",
        image: "/images/espresso-shot.png",
        href: "/codex/void-essence",
        ctaText: "View Formula",
        badge: "Alchemist Tier",
      },
    },
    {
      title: "Guild Provisions",
      items: [
        { name: "Traveler's Flasks", href: "/codex/travelers-flask" },
        { name: "Golden Chalices & Mugs", href: "/alchemist" },
        { name: "Winter's Solstice (Seasonal)", href: "/codex/winters-solstice" },
        { name: "Desert Mirage (Limited)", href: "/codex/desert-mirage" },
      ],
      featured: {
        title: "The Alchemist's Table",
        description: "Custom brew generator: Select your sacred base, essences, and vessel.",
        image: "/images/latte-art.png",
        href: "/alchemist",
        ctaText: "Begin Ritual",
        badge: "Interactive",
      },
    },
  ],
  sanctum: [
    {
      title: "Interactive Chambers",
      items: [
        { name: "The Oracle AI Fate Quiz", href: "/oracle", badge: "Gemini AI" },
        { name: "The Alchemist Drink Builder", href: "/alchemist", badge: "Customizer" },
        { name: "The Realms Cartography Map", href: "/cartography", badge: "7 Kingdoms" },
        { name: "The Guild Menu Scroll", href: "/#menu" },
      ],
      featured: {
        title: "The Oracle of Destiny",
        description: "Answer five mystic queries and let the stars reveal your true brew.",
        image: "/images/hero-bg.png",
        href: "/oracle",
        ctaText: "Consult Oracle",
        badge: "Prophecy",
      },
    },
    {
      title: "Lore & Craft",
      items: [
        { name: "The Scribe's Chronicle", href: "/#craft" },
        { name: "Dragon-Fire Roasting Method", href: "/#craft" },
        { name: "Monastic Lineage & Ethics", href: "/#craft" },
        { name: "Voices of the Realm", href: "/#testimonials" },
      ],
      featured: {
        title: "The Realms of Arcadia",
        description: "Explore the 7 coffee-producing kingdoms from Kefa to Ember Isles.",
        image: "/images/barista.png",
        href: "/cartography",
        ctaText: "Open Map",
        badge: "World Lore",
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
  const { theme, toggleTheme } = useTheme();
  const { totalItems, toggleCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ── Main Sticky Navigation ── */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed w-full z-40 top-0 transition-all duration-300 ${
          scrolled
            ? "bg-[#0f0c0a]/95 backdrop-blur-md border-b border-primary/20 shadow-[0_10px_30px_rgba(0,0,0,0.7)] py-2.5"
            : "bg-transparent py-4"
        }`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left Nav Menu Items */}
            <div className="hidden lg:flex items-center space-x-7 text-[11px] font-display font-bold tracking-[0.22em] uppercase text-text-dark">
              <button
                onMouseEnter={() => setActiveMenu("armory")}
                className={`flex items-center gap-1.5 py-2 hover:text-primary transition-colors cursor-pointer ${
                  activeMenu === "armory" ? "text-primary" : ""
                }`}
              >
                The Armory
                <ChevronDown className="w-3 h-3 text-primary/70" />
              </button>

              <button
                onMouseEnter={() => setActiveMenu("sanctum")}
                className={`flex items-center gap-1.5 py-2 hover:text-primary transition-colors cursor-pointer ${
                  activeMenu === "sanctum" ? "text-primary" : ""
                }`}
              >
                The Sanctum
                <ChevronDown className="w-3 h-3 text-primary/70" />
              </button>

              <Link
                href="/codex"
                className={`py-2 transition-colors hover:text-primary ${
                  pathname?.startsWith("/codex") ? "text-primary font-bold" : "text-text-dark/80"
                }`}
              >
                The Codex
              </Link>
              <Link
                href="/cartography"
                className={`py-2 transition-colors hover:text-primary ${
                  pathname === "/cartography" ? "text-primary font-bold" : "text-text-dark/80"
                }`}
              >
                The Realms
              </Link>
              <Link
                href="/oracle"
                className={`py-2 transition-colors hover:text-primary ${
                  pathname === "/oracle" ? "text-primary font-bold" : "text-text-dark/80"
                }`}
              >
                The Oracle
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle Navigation"
                className="p-2 -ml-2 text-primary hover:opacity-70 focus:outline-none"
              >
                <div className="w-6 h-4 flex flex-col justify-between">
                  <span className="h-0.5 w-full bg-primary" />
                  <span className="h-0.5 w-full bg-primary" />
                  <span className="h-0.5 w-full bg-primary" />
                </div>
              </button>
            </div>

            {/* Center Brand Monogram / Crest */}
            <div className="flex-1 lg:flex-none flex justify-center items-center">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative h-11 w-11 transition-transform group-hover:scale-105 duration-300">
                  <Image
                    src="/images/logo.svg"
                    alt="Café Arcadia Logo"
                    fill
                    className="object-contain drop-shadow-[0_0_12px_rgba(198,168,124,0.3)]"
                    priority
                  />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-display font-bold text-xl text-primary tracking-[0.25em] uppercase leading-none">
                    Café
                  </span>
                  <span className="font-display font-medium text-xs text-gray-400 tracking-[0.35em] uppercase leading-none mt-1">
                    Arcadia
                  </span>
                </div>
              </Link>
            </div>

            {/* Right Action Icons */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Search Modal Trigger */}
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search the Realm"
                className="p-2 hover:text-primary text-gray-300 transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>

              {/* Ambient Sound Toggle */}
              <div className="hidden sm:block">
                <AmbientSoundToggle />
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-primary/25 hover:border-primary transition-colors text-primary cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                    />
                  </svg>
                )}
              </button>

              {/* Cart Drawer Trigger */}
              <button
                onClick={toggleCart}
                className="relative w-9 h-9 flex items-center justify-center rounded-full border border-primary/25 hover:border-primary transition-colors text-primary cursor-pointer"
                aria-label="Open Guild Bag"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-primary text-bg-dark text-[9px] font-display font-bold rounded-full flex items-center justify-center border border-black">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Inner Circle Link */}
              <Link
                href="/#newsletter"
                className="hidden xl:inline-block px-5 py-2.5 bg-primary text-bg-dark font-display font-bold text-[10px] tracking-[0.2em] uppercase rounded-xs hover:bg-white transition-all shadow-md"
              >
                Inner Circle
              </Link>
            </div>
          </div>
        </div>

        {/* ── Luxury Mega Menu Dropdown ── */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="absolute top-full left-0 right-0 bg-[#120F0D]/98 border-b border-primary/25 backdrop-blur-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.9)] py-10 px-8"
              onMouseEnter={() => setActiveMenu(activeMenu)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                {MEGA_MENUS[activeMenu]?.map((cat, idx) => (
                  <div key={idx} className="flex flex-col space-y-4">
                    <h3 className="text-[11px] font-display font-bold tracking-[0.28em] uppercase text-primary/70 border-b border-primary/15 pb-2.5 flex items-center justify-between">
                      {cat.title}
                      <Sparkles className="w-3 h-3 text-primary/40" />
                    </h3>

                    <ul className="space-y-3">
                      {cat.items.map((item, itemIdx) => (
                        <li key={itemIdx}>
                          <Link
                            href={item.href}
                            onClick={() => setActiveMenu(null)}
                            className="group flex items-center justify-between text-xs font-display tracking-wider text-text-dark/85 hover:text-primary transition-colors"
                          >
                            <span className="group-hover:translate-x-1 transition-transform">
                              {item.name}
                            </span>
                            {item.badge && (
                              <span className="text-[9px] px-2 py-0.5 rounded-xs bg-primary/10 border border-primary/25 text-primary">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    {cat.featured && (
                      <div className="mt-4 pt-4 border-t border-primary/10 bg-[#1a1614]/70 p-4 rounded-sm border border-primary/15 relative overflow-hidden group">
                        <div className="w-full h-24 relative overflow-hidden mb-3 bg-black/40 rounded-xs">
                          <Image
                            src={cat.featured.image}
                            alt={cat.featured.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          {cat.featured.badge && (
                            <span className="absolute top-2 left-2 text-[8px] font-display font-bold uppercase tracking-widest px-2 py-0.5 bg-primary text-bg-dark">
                              {cat.featured.badge}
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs font-display font-bold tracking-wider text-white">
                          {cat.featured.title}
                        </h4>
                        <p className="text-[11px] text-gray-400 font-serif italic leading-relaxed mt-1 line-clamp-2">
                          {cat.featured.description}
                        </p>
                        <Link
                          href={cat.featured.href}
                          onClick={() => setActiveMenu(null)}
                          className="text-[10px] font-display font-bold tracking-[0.2em] uppercase text-primary underline underline-offset-4 mt-3 inline-block hover:text-white transition-colors"
                        >
                          {cat.featured.ctaText} →
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── Search Modal Overlay ── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-24 px-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              className="bg-[#161311] border border-primary/30 w-full max-w-3xl rounded-sm shadow-2xl p-6 md:p-8 relative"
            >
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="absolute top-6 right-6 text-primary hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="mb-6">
                <h2 className="text-[11px] font-display font-bold tracking-[0.3em] uppercase text-primary/70 mb-3">
                  Search the Codex & Realm Archives
                </h2>
                <div className="relative border-b-2 border-primary/50 flex items-center">
                  <Search className="w-5 h-5 text-primary/50 mr-3" />
                  <input
                    type="text"
                    placeholder="Search Dragon's Breath, Gesha, Cold Brew, Alchemist..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="w-full py-3 bg-transparent text-lg md:text-xl font-display font-medium text-white focus:outline-none placeholder:text-gray-600"
                  />
                </div>
              </div>

              {/* Quick links & tags */}
              <div>
                <p className="text-[10px] font-display font-bold tracking-[0.2em] uppercase text-gray-500 mb-3">
                  Sacred Inquiries
                </p>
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
                      className="px-3.5 py-1.5 text-xs bg-[#1a1614] border border-primary/20 text-gray-300 hover:border-primary hover:text-primary transition-colors font-display tracking-wider rounded-xs"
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

      {/* ── Mobile Navigation Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md lg:hidden flex justify-start"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-[#120F0D] border-r border-primary/25 w-4/5 max-w-sm h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-primary/20">
                  <div className="flex items-center gap-3">
                    <Image
                      src="/images/logo.svg"
                      alt="Arcadia Crest"
                      width={36}
                      height={36}
                      className="object-contain"
                    />
                    <span className="font-display font-bold text-lg text-primary tracking-widest uppercase">
                      Café Arcadia
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 text-primary cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="mt-8 space-y-6">
                  <div>
                    <h3 className="text-[10px] font-display font-bold tracking-[0.3em] uppercase text-primary/60 mb-3">
                      The Armory
                    </h3>
                    <div className="flex flex-col space-y-3 pl-2 text-sm font-display tracking-wider">
                      <Link
                        href="/codex"
                        onClick={() => setMobileOpen(false)}
                        className={`hover:text-primary transition-colors ${
                          pathname?.startsWith("/codex") ? "text-primary font-bold" : "text-gray-300"
                        }`}
                      >
                        The Codex (All Blends)
                      </Link>
                      <Link
                        href="/codex/dragons-breath"
                        onClick={() => setMobileOpen(false)}
                        className={`hover:text-primary transition-colors ${
                          pathname === "/codex/dragons-breath" ? "text-primary font-bold" : "text-gray-300"
                        }`}
                      >
                        Dragon&apos;s Breath Roast
                      </Link>
                      <Link
                        href="/codex/golden-knight"
                        onClick={() => setMobileOpen(false)}
                        className={`hover:text-primary transition-colors ${
                          pathname === "/codex/golden-knight" ? "text-primary font-bold" : "text-gray-300"
                        }`}
                      >
                        Golden Knight Signature
                      </Link>
                      <Link
                        href="/#menu"
                        onClick={() => setMobileOpen(false)}
                        className="text-gray-300 hover:text-primary transition-colors"
                      >
                        Guild Menu Scroll
                      </Link>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[10px] font-display font-bold tracking-[0.3em] uppercase text-primary/60 mb-3">
                      The Sanctum & Lore
                    </h3>
                    <div className="flex flex-col space-y-3 pl-2 text-sm font-display tracking-wider">
                      <Link
                        href="/alchemist"
                        onClick={() => setMobileOpen(false)}
                        className={`hover:text-primary transition-colors ${
                          pathname === "/alchemist" ? "text-primary font-bold" : "text-gray-300"
                        }`}
                      >
                        The Alchemist (Custom Drink)
                      </Link>
                      <Link
                        href="/oracle"
                        onClick={() => setMobileOpen(false)}
                        className={`hover:text-primary transition-colors ${
                          pathname === "/oracle" ? "text-primary font-bold" : "text-gray-300"
                        }`}
                      >
                        The Oracle (AI Fate Quiz)
                      </Link>
                      <Link
                        href="/cartography"
                        onClick={() => setMobileOpen(false)}
                        className={`hover:text-primary transition-colors ${
                          pathname === "/cartography" ? "text-primary font-bold" : "text-gray-300"
                        }`}
                      >
                        The Realms (Interactive Map)
                      </Link>
                      <Link
                        href="/#craft"
                        onClick={() => setMobileOpen(false)}
                        className="text-gray-300 hover:text-primary transition-colors"
                      >
                        The Scribe&apos;s Chronicle
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-primary/20 flex flex-col space-y-3">
                <Link
                  href="/#newsletter"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3.5 text-center text-xs font-display font-bold uppercase tracking-[0.2em] bg-primary text-bg-dark hover:bg-white transition-colors rounded-xs"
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
