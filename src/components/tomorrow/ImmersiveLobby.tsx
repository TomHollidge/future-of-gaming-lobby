"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ConceptSection from "./ConceptSection";
import GaussianSplatViewer from "./GaussianSplatViewer";

// Pre-computed star positions to avoid Math.random() in render
const stars = [
  { top: 12, left: 8, dur: 3.2, del: 0.1 },
  { top: 25, left: 45, dur: 4.1, del: 0.8 },
  { top: 8, left: 72, dur: 2.5, del: 1.3 },
  { top: 42, left: 18, dur: 3.8, del: 0.5 },
  { top: 55, left: 85, dur: 4.5, del: 1.7 },
  { top: 68, left: 35, dur: 2.8, del: 0.3 },
  { top: 15, left: 92, dur: 3.5, del: 1.1 },
  { top: 78, left: 55, dur: 4.2, del: 0.9 },
  { top: 35, left: 65, dur: 2.3, del: 1.5 },
  { top: 48, left: 28, dur: 3.9, del: 0.7 },
  { top: 82, left: 12, dur: 4.8, del: 1.9 },
  { top: 22, left: 78, dur: 2.6, del: 0.4 },
  { top: 62, left: 48, dur: 3.1, del: 1.2 },
  { top: 5, left: 38, dur: 4.4, del: 0.6 },
  { top: 72, left: 72, dur: 2.9, del: 1.8 },
  { top: 38, left: 5, dur: 3.6, del: 0.2 },
  { top: 52, left: 92, dur: 4.0, del: 1.4 },
  { top: 88, left: 42, dur: 2.4, del: 1.0 },
  { top: 18, left: 58, dur: 3.3, del: 1.6 },
  { top: 45, left: 82, dur: 4.3, del: 0.0 },
];

const hotspots = [
  {
    id: "slots",
    label: "AI Slots Zone",
    x: 25,
    y: 40,
    description:
      "Procedurally generated slot environments using Google Genie 2. Each player sees a unique world tailored to their preferences.",
  },
  {
    id: "live",
    label: "Live Casino Floor",
    x: 65,
    y: 35,
    description:
      "AI dealers with photorealistic avatars powered by neural rendering. Natural conversation and personalized game pacing.",
  },
  {
    id: "social",
    label: "Social Lounge",
    x: 45,
    y: 65,
    description:
      "AI-generated social spaces where players gather, share wins, and discover games together through multiplayer experiences.",
  },
];

export default function ImmersiveLobby() {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  }, []);

  return (
    <ConceptSection
      title="Immersive 3D Lobby"
      subtitle="Step inside a fully navigable AI-generated casino environment"
      timeline="2-4 years"
      techBadge="Google Genie 2/3 + WebGPU"
    >
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative rounded-2xl overflow-hidden border border-lobby-border"
      >
        {/* Enhanced 3D concept scene */}
        <div className="relative aspect-[21/9] bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 overflow-hidden">
          {/* Animated star field */}
          <div className="absolute inset-0">
            {stars.map((s, i) => (
              <motion.div
                key={`star-${i}`}
                className="absolute w-px h-px bg-white rounded-full"
                style={{
                  top: `${s.top}%`,
                  left: `${s.left}%`,
                }}
                animate={{
                  opacity: [0.2, 0.8, 0.2],
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: s.dur,
                  delay: s.del,
                }}
              />
            ))}
          </div>

          {/* 3D objects with parallax */}
          <div className="absolute inset-0">
            {/* Slot machine (left) */}
            <motion.div
              className="absolute top-1/4 left-[15%]"
              animate={{
                x: (mousePos.x - 0.5) * -20,
                y: (mousePos.y - 0.5) * -10,
              }}
              transition={{ type: "spring", stiffness: 50, damping: 20 }}
            >
              <div className="relative">
                <div className="w-28 h-36 rounded-lg border border-neon-purple/30 bg-gradient-to-b from-neon-purple/15 to-neon-purple/5 backdrop-blur-sm flex flex-col items-center justify-center gap-1">
                  <div className="flex gap-1">
                    {["🍒", "⭐", "💎"].map((s, i) => (
                      <motion.span
                        key={i}
                        className="text-lg"
                        animate={{ y: [0, -3, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1,
                          delay: i * 0.2,
                        }}
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                  <span className="text-[10px] text-neon-purple/60 mt-1">SLOTS</span>
                </div>
                {/* Neon glow */}
                <div className="absolute -inset-2 rounded-xl bg-neon-purple/10 blur-xl -z-10" />
                {/* Point light */}
                <motion.div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-neon-purple"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              </div>
            </motion.div>

            {/* Roulette table (right) */}
            <motion.div
              className="absolute top-1/4 right-[15%]"
              animate={{
                x: (mousePos.x - 0.5) * 20,
                y: (mousePos.y - 0.5) * 10,
              }}
              transition={{ type: "spring", stiffness: 50, damping: 20 }}
            >
              <div className="relative">
                <div className="w-32 h-32 rounded-full border border-casino-gold/30 bg-gradient-to-br from-casino-gold/15 to-casino-gold/5 backdrop-blur-sm flex items-center justify-center">
                  <motion.div
                    className="text-3xl"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                  >
                    🎡
                  </motion.div>
                </div>
                {/* Gold glow */}
                <div className="absolute -inset-2 rounded-full bg-casino-gold/10 blur-xl -z-10" />
                <motion.div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-casino-gold"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                />
              </div>
            </motion.div>

            {/* Grid floor effect with perspective */}
            <div
              className="absolute bottom-0 left-0 right-0 h-1/2"
              style={{
                background:
                  "linear-gradient(transparent 60%, rgba(168,85,247,0.05) 100%)",
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(168,85,247,0.08) 0px, transparent 1px, transparent 80px), repeating-linear-gradient(0deg, rgba(168,85,247,0.04) 0px, transparent 1px, transparent 80px)",
                transform: "perspective(500px) rotateX(30deg)",
                transformOrigin: "bottom",
              }}
            />

            {/* Reflective floor shimmer */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-8"
              style={{
                background: "linear-gradient(to top, rgba(168,85,247,0.08), transparent)",
              }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ repeat: Infinity, duration: 3 }}
            />
          </div>

          {/* Floating LUXBET text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              className="text-3xl sm:text-5xl font-heading font-bold"
              style={{
                background: "linear-gradient(135deg, rgba(168,85,247,0.4), rgba(245,158,11,0.3))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 0 40px rgba(168,85,247,0.2)",
              }}
              animate={{
                y: [0, -5, 0],
                filter: ["brightness(1)", "brightness(1.3)", "brightness(1)"],
              }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              LUXBET 3D
            </motion.span>
          </div>

          {/* Hotspots */}
          {hotspots.map((spot) => (
            <button
              key={spot.id}
              onClick={() =>
                setActiveHotspot(activeHotspot === spot.id ? null : spot.id)
              }
              className="absolute group"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              <div className="relative">
                <div className="w-4 h-4 rounded-full bg-neon-purple animate-hotspot-pulse" />
                <div className="absolute -top-1 -left-1 w-6 h-6 rounded-full border-2 border-neon-purple/50 animate-ping" />
              </div>
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-neon-purple opacity-0 group-hover:opacity-100 transition-opacity bg-lobby-bg/80 px-2 py-0.5 rounded">
                {spot.label}
              </span>
            </button>
          ))}
        </div>

        {/* Hotspot detail panel */}
        <AnimatePresence>
          {activeHotspot && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-lobby-border bg-lobby-card"
            >
              <div className="p-4">
                <h4 className="font-bold text-text-primary mb-1">
                  {hotspots.find((h) => h.id === activeHotspot)?.label}
                </h4>
                <p className="text-sm text-text-secondary">
                  {hotspots.find((h) => h.id === activeHotspot)?.description}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Gaussian Splatting concept card */}
      <GaussianSplatViewer />

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            title: "AI World Generation",
            desc: "Entire casino environments generated procedurally, unique to each player",
          },
          {
            title: "Real-Time Rendering",
            desc: "WebGPU enables browser-native 3D with ray tracing at 60fps",
          },
          {
            title: "Spatial Audio",
            desc: "AI-composed soundscapes that respond to player position and activity",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="p-4 rounded-xl bg-lobby-card border border-lobby-border"
          >
            <h4 className="text-sm font-bold text-text-primary mb-1">
              {item.title}
            </h4>
            <p className="text-xs text-text-muted">{item.desc}</p>
          </div>
        ))}
      </div>
    </ConceptSection>
  );
}
