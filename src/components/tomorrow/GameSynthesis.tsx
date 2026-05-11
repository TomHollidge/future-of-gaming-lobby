"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ConceptSection from "./ConceptSection";
import AiBadge from "@/components/layout/AiBadge";

type Phase = "idle" | "analyzing" | "math" | "assets" | "complete";

interface GeneratedGame {
  name: string;
  description: string;
  rtp: number;
  volatility: string;
  hue: number;
  tags: string[];
}

const promptChips: { label: string; tags: string[]; game: GeneratedGame }[] = [
  {
    label: "Space exploration crash game with crew management",
    tags: ["space", "crash", "crew", "exploration", "multiplayer"],
    game: {
      name: "Stellar Exodus",
      description: "Command a starship crew through uncharted space. Each orbit increases your multiplier, but push too far and cosmic radiation ends the run. Assign crew to shields, engines, or scanners to shift the odds.",
      rtp: 96.34,
      volatility: "high",
      hue: 220,
      tags: ["space", "crash", "crew-management"],
    },
  },
  {
    label: "Egyptian treasure hunt with cascading hieroglyphs",
    tags: ["egypt", "cascade", "hieroglyphs", "treasure", "ancient"],
    game: {
      name: "Pharaoh's Cascade",
      description: "Decipher cascading hieroglyphs across a pyramid grid. Matching sequences unlock tomb chambers with escalating multipliers. The Rosetta Wild translates any symbol into a match.",
      rtp: 96.72,
      volatility: "medium",
      hue: 35,
      tags: ["egyptian", "cascade", "puzzle"],
    },
  },
  {
    label: "Underwater bioluminescent slot with evolving creatures",
    tags: ["underwater", "bioluminescent", "evolution", "creatures", "slot"],
    game: {
      name: "Abyssal Glow",
      description: "Dive into the midnight zone where bioluminescent creatures evolve with every spin. Mutations unlock new symbol types. The Anglerfish Scatter lures in deep-sea bonus rounds with expanding ecosystems.",
      rtp: 96.15,
      volatility: "high",
      hue: 180,
      tags: ["underwater", "evolution", "bioluminescent"],
    },
  },
  {
    label: "Cyberpunk heist game with risk-reward hacking mechanics",
    tags: ["cyberpunk", "heist", "hacking", "risk-reward", "neon"],
    game: {
      name: "Neon Breach",
      description: "Hack your way through a megacorp vault. Each firewall you crack increases the loot multiplier, but triggering an alarm resets everything. Choose your tools: brute force for speed or stealth for safety.",
      rtp: 96.88,
      volatility: "high",
      hue: 290,
      tags: ["cyberpunk", "heist", "risk-reward"],
    },
  },
];

const assetCards = [
  { label: "Theme Assets", icon: "🎨" },
  { label: "Sound Design", icon: "🎵" },
  { label: "Symbol Set", icon: "💎" },
  { label: "Bonus Mechanics", icon: "⚡" },
];

export default function GameSynthesis() {
  const [selectedPromptIndex, setSelectedPromptIndex] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [rtpCounter, setRtpCounter] = useState(0);
  const [visibleAssets, setVisibleAssets] = useState(0);

  const selectedPrompt = selectedPromptIndex !== null ? promptChips[selectedPromptIndex] : null;

  const handleSelect = (index: number) => {
    if (phase !== "idle") return;
    setSelectedPromptIndex(index);
    setPhase("analyzing");
  };

  const handleReset = () => {
    setSelectedPromptIndex(null);
    setPhase("idle");
    setRtpCounter(0);
    setVisibleAssets(0);
  };

  // Phase progression
  useEffect(() => {
    if (phase === "analyzing") {
      const timer = setTimeout(() => setPhase("math"), 1200);
      return () => clearTimeout(timer);
    }
    if (phase === "math") {
      const timer = setTimeout(() => setPhase("assets"), 1800);
      return () => clearTimeout(timer);
    }
    if (phase === "assets") {
      const timer = setTimeout(() => setPhase("complete"), 2000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // RTP counter animation
  useEffect(() => {
    if (phase !== "math" || !selectedPrompt) return;
    const target = selectedPrompt.game.rtp;
    const duration = 1500;
    const steps = 30;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      current = Math.min(target, increment * step);
      setRtpCounter(Number(current.toFixed(2)));
      if (step >= steps) clearInterval(interval);
    }, duration / steps);

    return () => clearInterval(interval);
  }, [phase, selectedPrompt]);

  // Asset cards reveal
  useEffect(() => {
    if (phase !== "assets") return;
    let count = 0;
    const interval = setInterval(() => {
      count++;
      setVisibleAssets(count);
      if (count >= 4) clearInterval(interval);
    }, 400);
    return () => clearInterval(interval);
  }, [phase]);

  return (
    <ConceptSection
      title="Real-Time Game Synthesis"
      subtitle="AI doesn't recommend from a catalog — it creates new games on the fly. Describe your dream game. AI generates it in seconds."
      timeline="5-10 years"
      techBadge="Generative AI + Certified RNG Models"
    >
      {/* Prompt chips */}
      <div className="mb-8">
        <p className="text-sm text-text-muted text-center mb-4">Describe your dream game:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {promptChips.map((chip, i) => (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                selectedPromptIndex === i
                  ? "bg-neon-purple text-white"
                  : phase !== "idle"
                  ? "bg-lobby-card border border-lobby-border text-text-muted opacity-40 cursor-not-allowed"
                  : "bg-lobby-card border border-lobby-border text-text-secondary hover:text-text-primary hover:border-neon-purple/30"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Synthesis area */}
      <div className="rounded-2xl border border-lobby-border bg-lobby-card p-6 sm:p-8 min-h-[350px]">
        <AnimatePresence mode="wait">
          {phase === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-[300px] flex flex-col items-center justify-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-neon-purple/10 flex items-center justify-center mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <p className="text-sm text-text-muted">Select a prompt above to synthesize a game</p>
            </motion.div>
          )}

          {/* Phase: Analyzing */}
          {phase === "analyzing" && selectedPrompt && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <motion.div
                  className="w-4 h-4 border-2 border-neon-purple border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                />
                Analyzing prompt...
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedPrompt.tags.map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.5, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="px-3 py-1.5 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-xs text-neon-purple font-mono"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Phase: Math Model */}
          {phase === "math" && selectedPrompt && (
            <motion.div
              key="math"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <motion.div
                  className="w-4 h-4 border-2 border-casino-gold border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                />
                Generating certified math model...
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* RTP */}
                <div className="p-4 rounded-xl bg-lobby-surface border border-lobby-border text-center">
                  <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">RTP</p>
                  <p className="text-3xl font-bold font-mono text-neon-purple">
                    {rtpCounter}%
                  </p>
                </div>

                {/* Volatility curve */}
                <div className="p-4 rounded-xl bg-lobby-surface border border-lobby-border text-center">
                  <p className="text-[10px] uppercase tracking-wider text-text-muted mb-2">Volatility Curve</p>
                  <svg viewBox="0 0 100 40" className="w-full h-8">
                    <motion.path
                      d="M 0 35 Q 15 35 25 28 Q 35 20 45 10 Q 55 3 60 5 Q 70 12 80 25 Q 90 32 100 35"
                      fill="none"
                      stroke="rgba(245,158,11,0.8)"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                  </svg>
                  <p className="text-xs text-casino-gold capitalize mt-1">{selectedPrompt.game.volatility}</p>
                </div>

                {/* House edge */}
                <div className="p-4 rounded-xl bg-lobby-surface border border-lobby-border text-center">
                  <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">House Edge</p>
                  <p className="text-3xl font-bold font-mono text-text-primary">
                    {(100 - selectedPrompt.game.rtp).toFixed(2)}%
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Phase: Assets */}
          {phase === "assets" && (
            <motion.div
              key="assets"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <motion.div
                  className="w-4 h-4 border-2 border-accent-green border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                />
                Generating game assets...
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {assetCards.map((card, i) => (
                  <div
                    key={card.label}
                    className="relative p-4 rounded-xl border border-lobby-border overflow-hidden min-h-[100px] flex flex-col items-center justify-center text-center"
                  >
                    {i < visibleAssets ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="relative z-10"
                      >
                        <span className="text-2xl mb-1 block">{card.icon}</span>
                        <p className="text-xs font-medium text-text-primary">{card.label}</p>
                        <p className="text-[10px] text-accent-green mt-0.5">Generated</p>
                      </motion.div>
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-r from-lobby-surface via-lobby-card to-lobby-surface animate-shimmer" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Phase: Complete */}
          {phase === "complete" && selectedPrompt && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              {/* Generated game card */}
              <div
                className="relative rounded-xl overflow-hidden border border-neon-purple/30"
              >
                {/* Gradient thumbnail */}
                <div
                  className="h-40"
                  style={{
                    background: `linear-gradient(135deg, hsl(${selectedPrompt.game.hue}, 60%, 25%), hsl(${(selectedPrompt.game.hue + 60) % 360}, 50%, 15%))`,
                  }}
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-lobby-card to-transparent" />
                  <motion.div
                    className="absolute inset-0 border-2 border-neon-purple/30 rounded-xl"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                </div>

                <div className="relative p-5 bg-lobby-card">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-lg font-heading font-bold text-text-primary">
                        {selectedPrompt.game.name}
                      </h4>
                      <div className="mt-1">
                        <AiBadge tool="AI-Generated" />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-text-muted">RTP</p>
                      <p className="text-sm font-bold text-neon-purple">{selectedPrompt.game.rtp}%</p>
                    </div>
                  </div>

                  <p className="text-sm text-text-secondary mb-3">
                    {selectedPrompt.game.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {selectedPrompt.game.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full bg-neon-purple/10 text-[10px] text-neon-purple"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-text-muted">
                    <span className="capitalize">{selectedPrompt.game.volatility} volatility</span>
                    <span>•</span>
                    <span>House edge: {(100 - selectedPrompt.game.rtp).toFixed(2)}%</span>
                  </div>
                </div>
              </div>

              {/* Certification note */}
              <div className="flex items-center gap-2 p-3 rounded-lg bg-accent-green/5 border border-accent-green/20">
                <span className="text-accent-green text-sm">✓</span>
                <p className="text-xs text-text-secondary">
                  Math model verified by independent RNG auditor in 0.3s
                </p>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-2 rounded-xl border border-lobby-border text-text-secondary text-sm hover:text-text-primary transition-colors"
              >
                Try another prompt
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 p-4 rounded-xl bg-lobby-card border border-lobby-border">
        <p className="text-sm text-text-secondary">
          <span className="text-text-primary font-medium">The leap: </span>
          AI doesn&apos;t just recommend games — it creates them. Unique mechanics, certified math models, and complete assets generated in seconds. Every session is one-of-a-kind. This eliminates the entire game-provider supply chain.
        </p>
      </div>
    </ConceptSection>
  );
}
