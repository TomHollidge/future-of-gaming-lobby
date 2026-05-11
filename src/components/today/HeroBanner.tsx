"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AiBadge from "@/components/layout/AiBadge";

const banners = [
  {
    id: 1,
    title: "Gates of Olympus",
    subtitle: "Divine multipliers await — up to 500x!",
    gradient: "from-purple-900 via-indigo-800 to-blue-900",
    accent: "text-purple-300",
    theme: "olympus" as const,
  },
  {
    id: 2,
    title: "Mega Moolah Millions",
    subtitle: "Progressive jackpot now over £14M",
    gradient: "from-amber-900 via-orange-800 to-red-900",
    accent: "text-amber-300",
    theme: "safari" as const,
  },
  {
    id: 3,
    title: "New: Buffalo King Megaways",
    subtitle: "200,704 ways to win on every spin",
    gradient: "from-emerald-900 via-teal-800 to-cyan-900",
    accent: "text-emerald-300",
    theme: "buffalo" as const,
  },
];

// Lightning bolt SVG paths for Olympus theme
function LightningBolts() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[0, 1, 2].map((i) => (
        <motion.svg
          key={i}
          className="absolute"
          style={{
            right: `${10 + i * 20}%`,
            top: `${5 + i * 15}%`,
            width: 30,
            height: 80,
          }}
          viewBox="0 0 30 80"
          animate={{ opacity: [0, 0.8, 0], strokeDashoffset: [100, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            delay: i * 0.7 + 0.5,
            repeatDelay: 2,
          }}
        >
          <path
            d="M15 0 L8 35 L18 35 L5 80"
            stroke="rgba(196, 181, 253, 0.6)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="100"
          />
        </motion.svg>
      ))}
      {/* Floating cloud particles */}
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={`cloud-${i}`}
          className="absolute w-16 h-8 rounded-full bg-purple-300/5 blur-lg"
          style={{ top: `${20 + i * 15}%`, left: `${60 + i * 8}%` }}
          animate={{
            x: [-10, 10, -10],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + i,
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  );
}

// Gold coin cascade for Mega Moolah
function GoldCoins() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-xl"
          style={{ left: `${55 + (i % 3) * 15}%` }}
          animate={{
            y: [-20, 300],
            rotate: [0, 360],
            opacity: [0.7, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.5 + i * 0.3,
            delay: i * 0.5,
            ease: "easeIn",
          }}
        >
          🪙
        </motion.div>
      ))}
      {/* Safari silhouettes */}
      <div className="absolute bottom-0 right-0 flex items-end gap-1 opacity-10">
        <div className="w-8 h-12 bg-amber-300 rounded-t-full" />
        <div className="w-6 h-16 bg-amber-300 rounded-t-full" />
        <div className="w-10 h-10 bg-amber-300 rounded-t-full" />
      </div>
    </div>
  );
}

// Pre-computed dust particle positions
const dustParticles = [
  { bottom: 22, left: 15, xEnd: 42, yEnd: -25, dur: 2.4 },
  { bottom: 35, left: 32, xEnd: 38, yEnd: -18, dur: 3.1 },
  { bottom: 18, left: 48, xEnd: 45, yEnd: -32, dur: 2.7 },
  { bottom: 28, left: 65, xEnd: 35, yEnd: -22, dur: 3.5 },
  { bottom: 12, left: 78, xEnd: 48, yEnd: -28, dur: 2.2 },
  { bottom: 38, left: 8, xEnd: 40, yEnd: -15, dur: 3.8 },
  { bottom: 25, left: 55, xEnd: 32, yEnd: -35, dur: 2.9 },
  { bottom: 15, left: 88, xEnd: 44, yEnd: -20, dur: 3.3 },
  { bottom: 30, left: 42, xEnd: 38, yEnd: -30, dur: 2.6 },
  { bottom: 20, left: 72, xEnd: 50, yEnd: -24, dur: 3.0 },
];

// Dust particles for Buffalo King
function DustParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {dustParticles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-emerald-300/30"
          style={{
            bottom: `${p.bottom}%`,
            left: `${p.left}%`,
          }}
          animate={{
            x: [0, p.xEnd],
            y: [0, p.yEnd],
            opacity: [0.5, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: p.dur,
            delay: i * 0.3,
          }}
        />
      ))}
      {/* Stampede silhouettes */}
      <motion.div
        className="absolute bottom-2 flex gap-3 opacity-5"
        animate={{ x: ["-20%", "120%"] }}
        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
      >
        {["🦬", "🦬", "🦬", "🦬"].map((b, i) => (
          <span key={i} className="text-3xl">
            {b}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

const themeDecorations: Record<string, React.ComponentType> = {
  olympus: LightningBolts,
  safari: GoldCoins,
  buffalo: DustParticles,
};

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  const banner = banners[current];
  const ThemeDecoration = themeDecorations[banner.theme];

  return (
    <section className="relative px-4 sm:px-6">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative overflow-hidden rounded-2xl h-[200px] sm:h-[280px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={banner.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.7 }}
            className={`absolute inset-0 bg-gradient-to-r ${banner.gradient} flex items-center`}
          >
            {/* Decorative circles with parallax */}
            <motion.div
              className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/5"
              animate={{
                x: (mousePos.x - 0.5) * 20,
                y: (mousePos.y - 0.5) * 20,
              }}
              transition={{ type: "spring", stiffness: 100, damping: 30 }}
            />
            <motion.div
              className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-white/5"
              animate={{
                x: (mousePos.x - 0.5) * -15,
                y: (mousePos.y - 0.5) * -15,
              }}
              transition={{ type: "spring", stiffness: 100, damping: 30 }}
            />

            {/* Theme-specific animations */}
            {ThemeDecoration && <ThemeDecoration />}

            <div className="relative z-10 p-6 sm:p-10 max-w-2xl">
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className={`text-2xl sm:text-4xl font-heading font-bold ${banner.accent}`}
              >
                {banner.title}
              </motion.h2>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="text-base sm:text-lg text-white/80 mt-2"
              >
                {banner.subtitle}
              </motion.p>
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="group relative mt-4 px-6 py-2 rounded-full bg-white/20 hover:bg-white/30 text-white text-sm font-medium transition-colors backdrop-blur-sm overflow-hidden"
              >
                {/* Shimmer on button */}
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "easeInOut",
                    repeatDelay: 3,
                  }}
                />
                <span className="relative">Play Now</span>
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="absolute bottom-3 right-4 flex gap-2 z-10">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === current ? "bg-white w-6" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="mt-2 flex justify-end">
        <AiBadge tool="Gemini" label="Banners generated with Gemini Image" />
      </div>
    </section>
  );
}
