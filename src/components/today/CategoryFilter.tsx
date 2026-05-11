"use client";

import { motion } from "framer-motion";
import { GameCategory } from "@/lib/types";

interface CategoryFilterProps {
  activeCategory: GameCategory | "all";
  onChange: (category: GameCategory | "all") => void;
  hidden?: boolean;
}

const categories: { id: GameCategory | "all"; label: string; icon: string }[] = [
  { id: "all", label: "All", icon: "🎯" },
  { id: "slots", label: "Slots", icon: "🎰" },
  { id: "crash", label: "Crash", icon: "🚀" },
  { id: "live", label: "Live", icon: "🎬" },
  { id: "gameshow", label: "Game Shows", icon: "🎡" },
  { id: "instant", label: "Instant", icon: "⚡" },
  { id: "table", label: "Table", icon: "🃏" },
  { id: "jackpot", label: "Jackpot", icon: "💰" },
];

export default function CategoryFilter({
  activeCategory,
  onChange,
  hidden = false,
}: CategoryFilterProps) {
  if (hidden) return null;

  return (
    <div className="px-4 sm:px-6 sticky top-16 z-20 py-3 bg-lobby-bg/80 backdrop-blur-lg">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <motion.button
              key={cat.id}
              onClick={() => onChange(cat.id)}
              whileTap={{ scale: 0.95 }}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? "bg-neon-purple text-white"
                  : "bg-lobby-card text-text-muted hover:text-text-primary hover:bg-lobby-card/80 border border-lobby-border"
              }`}
            >
              <span className="mr-1.5">{cat.icon}</span>
              {cat.label}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
