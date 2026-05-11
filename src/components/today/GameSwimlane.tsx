"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Game } from "@/lib/types";
import GameCard from "./GameCard";

interface GameSwimlaneProps {
  title: string;
  subtitle?: string;
  games: Game[];
  onGameClick?: (game: Game) => void;
}

export default function GameSwimlane({
  title,
  subtitle,
  games,
  onGameClick,
}: GameSwimlaneProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeft(scrollLeft > 10);
    setShowRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.7;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      layout
      className="relative"
    >
      <div className="mb-4 px-4 sm:px-6">
        <h3 className="text-lg font-heading font-bold text-text-primary">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm text-text-muted mt-0.5">{subtitle}</p>
        )}
      </div>

      <div className="relative group">
        {/* Left arrow */}
        {showLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-0 bottom-8 z-10 w-12 bg-gradient-to-r from-lobby-bg to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <div className="w-8 h-8 rounded-full bg-lobby-surface border border-lobby-border flex items-center justify-center text-text-primary">
              ‹
            </div>
          </button>
        )}

        {/* Right arrow */}
        {showRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-0 bottom-8 z-10 w-12 bg-gradient-to-l from-lobby-bg to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <div className="w-8 h-8 rounded-full bg-lobby-surface border border-lobby-border flex items-center justify-center text-text-primary">
              ›
            </div>
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="swimlane-scroll flex gap-4 overflow-x-auto px-4 sm:px-6 pb-2 snap-x snap-mandatory"
        >
          {games.map((game, i) => (
            <GameCard
              key={game.id}
              game={game}
              index={i}
              onClick={onGameClick}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
