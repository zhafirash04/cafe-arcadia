"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

/* ── Ember particle simulation for ambient fantasy atmosphere ── */
function EmberCanvas({ count = 12 }: { count?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute bottom-0 rounded-full bg-gradient-to-t from-primary/90 to-amber-200"
          style={{
            left: `${4 + (i * 7.1) % 92}%`,
            width: `${(i % 3) + 2}px`,
            height: `${(i % 3) + 2}px`,
            boxShadow: "0 0 8px rgba(198, 168, 124, 0.8)",
          }}
          animate={{
            y: [0, -180 - (i % 5) * 60],
            x: [0, (i % 2 === 0 ? 1 : -1) * (20 + (i % 4) * 10)],
            opacity: [0, 0.9, 0.6, 0],
            scale: [0.6, 1.3, 0.9, 0.2],
          }}
          transition={{
            duration: 4 + (i % 5) * 1.2,
            repeat: Infinity,
            delay: (i * 0.28) % 4,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

export default function MedievalHero21st() {
  const containerRef = useRef<HTMLElement>(null);

  /* Parallax Motion */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  /* 3D Mouse Parallax Effect for 21st UI style */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 16);
    mouseY.set(y * 16);
  }

  return (
    <header
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] md:min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-20 px-4 sm:px-6 lg:px-8 font-body"
    >
      {/* ── 1. Parallax Cinematic Background ── */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt="The Grand Sanctuary of Café Arcadia"
          fill
          priority
          className="object-cover object-center brightness-75 contrast-110"
        />
        {/* Layered luxury gradient scrims */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e0b09]/90 via-[#120F0D]/60 to-[#120F0D]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120F0D]/80 via-transparent to-[#120F0D]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(198,168,124,0.12),transparent_70%)]" />
      </motion.div>

      {/* ── 2. Ambient Particles ── */}
      <EmberCanvas count={12} />

      {/* ── 3. 21st.dev Subtle Glowing Geometric Rings ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] lg:w-[1050px] h-[600px] sm:h-[850px] lg:h-[1050px] rounded-full border border-primary/10 pointer-events-none z-10 animate-[spin_140s_linear_infinite]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary/40 blur-xs" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-amber-400/40 blur-xs" />
      </div>

      {/* ── 4. Main Clean Centered Editorial Content ── */}
      <motion.div
        style={{ opacity: contentOpacity, x: springX, y: springY }}
        className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center justify-center my-auto"
      >
        {/* 21st.dev Glowing Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="group inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#161210]/90 border border-primary/35 backdrop-blur-xl mb-6 shadow-[0_0_20px_rgba(198,168,124,0.15)]"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span className="font-display text-[10px] sm:text-[11px] font-bold tracking-[0.28em] text-primary uppercase">
            Royal Guild Registry • Year DCCXXVI
          </span>
          <span className="text-gray-400 text-xs font-serif">
            ✦
          </span>
        </motion.div>

        {/* Hero Title with 21st luxury editorial typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3 mb-6"
        >
          <div className="font-serif italic text-primary/85 text-base sm:text-xl md:text-2xl font-normal tracking-[0.25em]">
            Sanctuary of Ancient Flavor &amp; Alchemy
          </div>

          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-white leading-[0.95] drop-shadow-2xl">
            <span className="inline-block bg-gradient-to-b from-[#FFF5E6] via-[#E5D3B3] to-[#C6A87C] bg-clip-text text-transparent">
              CAFÉ ARCADIA
            </span>
          </h1>
        </motion.div>

        {/* Illuminated Lore Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif italic text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10 px-4"
        >
          &ldquo;Where volcanic dragon-fire roasts meet sacred monastic beans. Every chalice is brewed by royal alchemists to awaken the dormant soul.&rdquo;
        </motion.p>

        {/* ── Call to Action Buttons (Clean & Symmetrical Dual CTA) ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-4"
        >
          <Link
            href="#chapter-roasts"
            className="relative group w-full sm:w-auto overflow-hidden rounded-xs px-8 py-4 bg-gradient-to-r from-primary via-[#D4B98E] to-primary text-bg-dark font-display text-xs font-bold tracking-[0.25em] uppercase transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,168,124,0.4)]"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>Enter The Armory</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>

          <Link
            href="/oracle"
            className="group w-full sm:w-auto px-8 py-4 rounded-xs border border-primary/40 bg-black/50 backdrop-blur-md text-primary font-display text-xs font-bold tracking-[0.25em] uppercase hover:bg-primary/10 hover:border-primary transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-primary group-hover:rotate-12 transition-transform" />
            <span>Consult The Oracle</span>
          </Link>
        </motion.div>
      </motion.div>

      {/* ── 5. Clean, Perfectly Centered Symmetrical Bottom Scroll Indicator ── */}
      <div className="w-full flex justify-center mt-auto pt-8 pb-4 relative z-20">
        <motion.button
          onClick={() => {
            document.getElementById("chapter-roasts")?.scrollIntoView({ behavior: "smooth" });
          }}
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="group inline-flex flex-col items-center gap-2 px-5 py-2 rounded-full bg-[#120F0D]/90 border border-primary/25 hover:border-primary/60 backdrop-blur-md transition-all shadow-[0_4px_20px_rgba(0,0,0,0.5)] cursor-pointer text-center"
        >
          <span className="text-[10px] text-primary/80 group-hover:text-primary font-display uppercase tracking-[0.3em] font-semibold transition-colors">
            Descend Into The Realms
          </span>
          <ChevronDown className="w-4 h-4 text-primary group-hover:translate-y-0.5 transition-transform" />
        </motion.button>
      </div>
    </header>
  );
}
