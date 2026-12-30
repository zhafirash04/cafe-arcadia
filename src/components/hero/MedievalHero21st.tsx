"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

export default function MedievalHero21st() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <header
      ref={containerRef}
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-surface-deep px-4 pt-28 pb-20 sm:px-6 lg:px-8"
    >
      {/* Parallax atmospheric background */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt="The Grand Sanctuary of Café Arcadia"
          fill
          priority
          className="object-cover object-center brightness-75 contrast-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, var(--color-scrim-strong), var(--color-scrim-mid) 50%, var(--color-paper))",
          }}
        />
      </motion.div>

      {/* Main editorial focal point */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <h1 className="font-display font-bold text-text-dark">
          Café Arcadia
        </h1>

        <p className="mt-6 max-w-xl font-serif text-lg italic leading-relaxed text-text-secondary sm:text-xl">
          Volcanic dragon-fire roasts and monastic beans brewed for quiet mornings and long nights.
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
          <Link href="#chapter-roasts" className="arcadia-btn-primary w-full sm:w-auto">
            Enter the Armory
          </Link>
          <Link href="/oracle" className="arcadia-btn-outline w-full sm:w-auto">
            Consult the Oracle
          </Link>
        </div>
      </motion.div>
    </header>
  );
}
