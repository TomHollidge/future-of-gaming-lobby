"use client";

import { motion } from "framer-motion";
import { Game } from "@/lib/types";

interface GameVideoPlaceholderProps {
  game: Game;
  className?: string;
}

function getSymbols(tags: string[], category?: string): string[] {
  // Category-level symbols first
  if (category === "crash") return ["🚀", "📈", "💥", "🌌", "⚡"];
  if (category === "gameshow") return ["🎡", "🎪", "🎯", "🎉", "🌟"];
  if (category === "instant") return ["🎲", "💎", "⚡", "🎯", "✨"];
  if (category === "table") return ["🃏", "♠️", "♦️", "♣️", "♥️"];

  const tagStr = tags.join(",");
  if (tagStr.includes("mythology") || tagStr.includes("ancient"))
    return ["⚡", "🏛️", "🌩️", "👑", "⚔️"];
  if (tagStr.includes("candy") || tagStr.includes("sweet"))
    return ["🍬", "🍭", "🧁", "🍰", "🎂"];
  if (tagStr.includes("egypt")) return ["🏺", "👁️", "📜", "💀", "🔱"];
  if (tagStr.includes("cosmic") || tagStr.includes("gems"))
    return ["💎", "⭐", "✨", "🌟", "💫"];
  if (tagStr.includes("adventure")) return ["🧭", "🗺️", "⛏️", "🏔️", "🔦"];
  if (tagStr.includes("safari") || tagStr.includes("wildlife"))
    return ["🦁", "🐘", "🦬", "🌿", "🌅"];
  if (tagStr.includes("western")) return ["⭐", "🤠", "🌵", "🐴", "💰"];
  if (tagStr.includes("alien") || tagStr.includes("cluster"))
    return ["👾", "🛸", "🌀", "💜", "🔮"];
  if (tagStr.includes("fruit")) return ["🍒", "🍊", "🍇", "🫙", "🎵"];
  if (tagStr.includes("roulette") || tagStr.includes("live"))
    return ["🎰", "♠️", "♦️", "♣️", "♥️"];
  if (tagStr.includes("jackpot") || tagStr.includes("progressive"))
    return ["💰", "🎰", "🏆", "💵", "🌟"];
  return ["🎰", "⭐", "💎", "🔥", "✨"];
}

// Slot reel column component
function SlotReel({
  symbols,
  delay,
  duration,
}: {
  symbols: string[];
  delay: number;
  duration: number;
}) {
  const doubled = [...symbols, ...symbols, ...symbols];
  return (
    <div className="h-full overflow-hidden relative">
      <motion.div
        className="flex flex-col items-center gap-4"
        animate={{ y: [0, -(symbols.length * 48)] }}
        transition={{
          repeat: Infinity,
          duration,
          delay,
          ease: "linear",
        }}
      >
        {doubled.map((sym, i) => (
          <span key={i} className="text-3xl h-10 flex items-center">
            {sym}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function GameVideoPlaceholder({
  game,
  className = "",
}: GameVideoPlaceholderProps) {
  const hue =
    game.id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;
  const symbols = getSymbols(game.tags, game.category);

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(180deg, hsl(${hue}, 60%, 12%), hsl(${(hue + 40) % 360}, 50%, 6%))`,
      }}
    >
      {/* Animated slot reels */}
      <div className="absolute inset-0 flex items-center justify-center gap-6 opacity-60">
        {[0, 1, 2].map((col) => (
          <div key={col} className="h-32 w-12">
            <SlotReel
              symbols={symbols}
              delay={col * 0.3}
              duration={2 + col * 0.5}
            />
          </div>
        ))}
      </div>

      {/* Floating particles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${10 + (i * 80) / 8}%`,
            background: `hsl(${hue + i * 30}, 70%, 60%)`,
          }}
          animate={{
            y: ["100%", "-20%"],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + i * 0.4,
            delay: i * 0.5,
            ease: "easeOut",
          }}
          initial={{ y: "100%" }}
        />
      ))}

      {/* Pulsing glow center */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full"
        style={{
          background: `radial-gradient(circle, hsla(${hue}, 70%, 50%, 0.15), transparent 70%)`,
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ repeat: Infinity, duration: 3 }}
      />

      {/* Game name with cinematic sweep */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <motion.h3
          className="text-2xl font-heading font-bold text-white drop-shadow-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {game.name}
        </motion.h3>
        <motion.p
          className="text-sm text-white/50 mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {game.provider}
        </motion.p>
      </div>

      {/* Diagonal shimmer sweep */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 55%, transparent 60%)",
        }}
        animate={{ x: ["-100%", "200%"] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", repeatDelay: 2 }}
      />
    </div>
  );
}
