"use client";

import { useState, useRef, MouseEvent, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { Check, Plus, Sparkles, ArrowUpRight } from "lucide-react";

export interface CodexItemData {
  id: string;
  name: string;
  price: string;
  desc: string;
  strength?: number;
  origin?: string;
  level?: string;
  badge?: string;
  img?: string;
  svgIcon?: ReactNode;
}

interface SacredCodexCardProps {
  item: CodexItemData;
  tagColor?: "gold" | "emerald" | "purple" | "cyan";
}

export default function SacredCodexCard({
  item,
  tagColor = "gold",
}: SacredCodexCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt Physics using Framer Motion Spring
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 180 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

  // Holographic foil sheen coordinates
  const sheenX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), springConfig);
  const sheenY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), springConfig);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const handleAdd = () => {
    const priceNum = parseInt(item.price.replace(/[^0-9]/g, "")) || 18;
    addItem({
      id: item.id,
      name: item.name,
      price: priceNum,
      image: item.img,
      tag: item.level || item.badge,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const getTagBadgeColor = () => {
    switch (tagColor) {
      case "emerald":
        return "bg-emerald-950/60 text-emerald-300 border-emerald-800/40";
      case "purple":
        return "bg-purple-950/60 text-purple-300 border-purple-800/40";
      case "cyan":
        return "bg-cyan-950/60 text-cyan-300 border-cyan-800/40";
      default:
        return "bg-primary/20 text-primary border-primary/40";
    }
  };

  return (
    <div
      style={{ perspective: 1200 }}
      className="w-full h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full rounded-2xl bg-[#14100E] border border-primary/25 p-6 flex flex-col justify-between overflow-hidden shadow-2xl transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(198,168,124,0.15)] group"
      >
        {/* ══ 21st.dev Golden Foil Holographic Sheen Layer ══ */}
        <motion.div
          className="pointer-events-none absolute -inset-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(650px circle at ${sheenX.get()}% ${sheenY.get()}%, rgba(212, 175, 55, 0.22), rgba(212, 175, 55, 0.05) 40%, transparent 70%)`,
          }}
        />

        {/* Shimmer Light Sweep on Hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        {/* ══ Corner Relic Sigil Brackets ══ */}
        <div className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-primary/40 group-hover:border-primary transition-colors" />
        <div className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-primary/40 group-hover:border-primary transition-colors" />
        <div className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-primary/40 group-hover:border-primary transition-colors" />
        <div className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-primary/40 group-hover:border-primary transition-colors" />

        {/* ══ Content Layer (Preserves 3D Depth on Z-axis) ══ */}
        <div style={{ transform: "translateZ(30px)" }} className="relative z-10 flex flex-col h-full justify-between">
          <div>
            {/* Top Bar: Badges + Price */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-1.5">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-display font-bold uppercase tracking-wider border ${getTagBadgeColor()}`}
                >
                  {item.badge || item.level || "Sacred Item"}
                </span>
                {item.level && (
                  <span className="text-[10px] text-gray-400 font-mono">
                    ✦ {item.level}
                  </span>
                )}
              </div>
              <span className="font-display font-bold text-primary text-sm tracking-wider">
                {item.price}
              </span>
            </div>

            {/* Visual Media Showcase */}
            <Link
              href={`/codex/${item.id}`}
              className="block relative aspect-[4/3] rounded-xl overflow-hidden mb-4 border border-primary/20 bg-[#0C0A09] group/img"
            >
              {item.img ? (
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  className="object-cover group-hover/img:scale-108 transition-transform duration-700 ease-out"
                />
              ) : item.svgIcon ? (
                <div className="w-full h-full flex items-center justify-center p-6 bg-gradient-to-b from-[#181310] to-[#0D0A08]">
                  {item.svgIcon}
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#15110E] text-primary/40">
                  <Sparkles className="w-10 h-10" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover/img:opacity-30 transition-opacity" />

              <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 border border-primary/30 text-primary opacity-0 group-hover/img:opacity-100 transition-all duration-300">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </Link>

            {/* Title & Origin */}
            <Link href={`/codex/${item.id}`}>
              <h3 className="font-display text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors cursor-pointer flex items-center justify-between">
                <span>{item.name}</span>
              </h3>
            </Link>

            {item.origin && (
              <p className="text-[10px] text-primary/80 uppercase tracking-[0.2em] mb-2.5 font-display font-semibold">
                {item.origin}
              </p>
            )}

            <p className="font-serif italic text-gray-300 text-xs leading-relaxed mb-4 line-clamp-2">
              {item.desc}
            </p>

            {/* Strength Potency Runes */}
            {typeof item.strength === "number" && (
              <div className="flex items-center justify-between py-2 border-y border-primary/10 mb-4 text-[10px] font-display uppercase tracking-wider">
                <span className="text-gray-400">Potency Depth</span>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-3.5 h-1.5 rounded-full transition-all ${
                        idx < (item.strength || 0)
                          ? "bg-primary shadow-[0_0_6px_rgba(198,168,124,0.6)]"
                          : "bg-gray-800"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Actions */}
          <div className="pt-3 border-t border-primary/15 flex items-center justify-between gap-2 mt-auto">
            <Link
              href={`/codex/${item.id}`}
              className="text-[11px] font-display uppercase tracking-widest text-gray-400 hover:text-primary transition-colors flex items-center gap-1"
            >
              <span>Grimoire</span>
              <span className="font-serif">→</span>
            </Link>

            <button
              onClick={handleAdd}
              className="px-3.5 py-1.5 rounded-lg bg-primary/15 hover:bg-primary text-primary hover:text-bg-dark border border-primary/35 transition-all text-xs font-display font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              {added ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Enrolled</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add To Bag</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
