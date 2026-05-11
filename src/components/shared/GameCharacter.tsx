"use client";

import { motion } from "framer-motion";
import { Game } from "@/lib/types";

interface GameCharacterProps {
  game: Game;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}

function getCharacter(tags: string[], category?: string): { emoji: string; name: string } {
  // Category-level characters first
  if (category === "crash")
    return { emoji: "🚀", name: "Pilot" };
  if (category === "gameshow")
    return { emoji: "🎡", name: "Host" };
  if (category === "instant")
    return { emoji: "🎲", name: "Lucky" };
  if (category === "table")
    return { emoji: "🃏", name: "Dealer" };

  const tagStr = tags.join(",");
  if (tagStr.includes("mythology") || tagStr.includes("ancient"))
    return { emoji: "⚡", name: "Zeus" };
  if (tagStr.includes("egypt"))
    return { emoji: "🏺", name: "Explorer" };
  if (tagStr.includes("candy") || tagStr.includes("sweet"))
    return { emoji: "🍭", name: "Candy Sprite" };
  if (tagStr.includes("cosmic") || tagStr.includes("gems"))
    return { emoji: "💎", name: "Star Being" };
  if (tagStr.includes("adventure"))
    return { emoji: "🧭", name: "Explorer" };
  if (tagStr.includes("safari") || tagStr.includes("wildlife"))
    return { emoji: "🦁", name: "Lion King" };
  if (tagStr.includes("western"))
    return { emoji: "🤠", name: "Sheriff" };
  if (tagStr.includes("alien") || tagStr.includes("cluster"))
    return { emoji: "👾", name: "Alien" };
  if (tagStr.includes("fruit"))
    return { emoji: "🍒", name: "Cherry" };
  if (tagStr.includes("roulette") || tagStr.includes("live"))
    return { emoji: "🎰", name: "Dealer" };
  if (tagStr.includes("jackpot") || tagStr.includes("progressive"))
    return { emoji: "🏆", name: "Champion" };
  return { emoji: "🎲", name: "Mascot" };
}

const sizeMap = { sm: "text-2xl", md: "text-4xl", lg: "text-6xl" };
const containerMap = { sm: "w-10 h-10", md: "w-16 h-16", lg: "w-24 h-24" };

export default function GameCharacter({
  game,
  size = "md",
  animated = true,
  className = "",
}: GameCharacterProps) {
  const { emoji } = getCharacter(game.tags, game.category);

  const hue =
    game.id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;

  return (
    <motion.div
      className={`relative flex items-center justify-center ${containerMap[size]} ${className}`}
      initial={animated ? { scale: 0, opacity: 0 } : undefined}
      animate={
        animated
          ? { scale: 1, opacity: 1, y: [0, -4, 0] }
          : { scale: 1, opacity: 1 }
      }
      transition={
        animated
          ? { y: { repeat: Infinity, duration: 2, ease: "easeInOut" }, scale: { duration: 0.3 } }
          : undefined
      }
      whileHover={animated ? { scale: 1.2, rotate: [0, -10, 10, 0] } : undefined}
    >
      {/* Glow behind character */}
      <div
        className="absolute inset-0 rounded-full blur-md opacity-40"
        style={{
          background: `radial-gradient(circle, hsla(${hue}, 70%, 50%, 0.4), transparent)`,
        }}
      />
      <span className={`relative z-10 ${sizeMap[size]} drop-shadow-lg`}>
        {emoji}
      </span>
    </motion.div>
  );
}

export function GameCharacterWithBubble({
  game,
  message,
  className = "",
}: {
  game: Game;
  message: string;
  className?: string;
}) {
  return (
    <div className={`flex items-end gap-2 ${className}`}>
      <GameCharacter game={game} size="sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="px-3 py-1.5 rounded-xl rounded-bl-none bg-white/10 backdrop-blur-sm border border-white/20 max-w-[200px]"
      >
        <p className="text-xs text-white/80">{message}</p>
      </motion.div>
    </div>
  );
}
