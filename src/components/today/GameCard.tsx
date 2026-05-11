"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Game } from "@/lib/types";
import { playHover } from "@/lib/soundFx";
import GameCharacter from "@/components/shared/GameCharacter";
import { useGeneratedImage } from "@/lib/hooks/useGeneratedImage";

interface GameCardProps {
  game: Game;
  index: number;
  onHover?: (game: Game) => void;
  onHoverEnd?: () => void;
  onClick?: (game: Game) => void;
}

function getThemeIcon(tags: string[], category?: string): string {
  // Category-level icons first
  if (category === "crash") return "🚀";
  if (category === "gameshow") return "🎡";
  if (category === "instant") return "🎲";
  if (category === "table") return "🃏";

  const tagStr = tags.join(",");
  if (tagStr.includes("mythology")) return "⚡";
  if (tagStr.includes("candy")) return "🍭";
  if (tagStr.includes("egypt")) return "👁️";
  if (tagStr.includes("cosmic") || tagStr.includes("gems")) return "💎";
  if (tagStr.includes("adventure")) return "🧭";
  if (tagStr.includes("safari") || tagStr.includes("wildlife")) return "🦁";
  if (tagStr.includes("western")) return "⭐";
  if (tagStr.includes("alien") || tagStr.includes("cluster")) return "👾";
  if (tagStr.includes("classic") || tagStr.includes("retro") || tagStr.includes("fruit"))
    return "🍒";
  if (tagStr.includes("roulette") || tagStr.includes("live")) return "🎰";
  if (tagStr.includes("jackpot")) return "🏆";
  return "🎲";
}

export default function GameCard({
  game,
  index,
  onHover,
  onHoverEnd,
  onClick,
}: GameCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isNarrating, setIsNarrating] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleHoverStart = useCallback(() => {
    setIsHovered(true);
    onHover?.(game);
    playHover();

    // Start voice narration after 800ms hover
    hoverTimerRef.current = setTimeout(async () => {
      try {
        setIsNarrating(true);
        const res = await fetch("/api/narrate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            gameId: game.id,
            text: game.description,
          }),
        });
        if (res.ok) {
          const contentType = res.headers.get("content-type") || "";
          if (contentType.includes("audio/mpeg")) {
            const blob = await res.blob();
            // Revoke previous URL if any
            if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
            const url = URL.createObjectURL(blob);
            objectUrlRef.current = url;
            audioRef.current = new Audio(url);
            audioRef.current.play();
            audioRef.current.onended = () => setIsNarrating(false);
          } else {
            // Speech synthesis fallback
            const data = await res.json();
            if (data.fallback === "speechSynthesis" && "speechSynthesis" in window) {
              const utterance = new SpeechSynthesisUtterance(data.text);
              utterance.rate = 1;
              utterance.pitch = 1;
              utterance.onend = () => setIsNarrating(false);
              window.speechSynthesis.speak(utterance);
            } else {
              setIsNarrating(false);
            }
          }
        } else {
          setIsNarrating(false);
        }
      } catch {
        setIsNarrating(false);
      }
    }, 800);
  }, [game, onHover]);

  const handleHoverEnd = useCallback(() => {
    setIsHovered(false);
    onHoverEnd?.();
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    // Cancel speech synthesis if active
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    // Revoke object URL
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setIsNarrating(false);
  }, [onHoverEnd]);

  const { imageUrl, isGenerating } = useGeneratedImage(game.id);

  // Placeholder gradient based on game id hash
  const hue = game.id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;
  const icon = getThemeIcon(game.tags, game.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      layout
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      onClick={() => onClick?.(game)}
      className="relative flex-shrink-0 w-[180px] cursor-pointer group"
    >
      <motion.div
        animate={isHovered ? { scale: 1.05, y: -8 } : { scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative rounded-xl overflow-hidden aspect-[3/4] bg-lobby-card"
        style={
          isHovered
            ? { boxShadow: `0 0 30px hsla(${hue}, 70%, 50%, 0.4)` }
            : undefined
        }
      >
        {/* AI-generated or fallback thumbnail */}
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={game.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <>
            {/* Gradient fallback */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(135deg, hsl(${hue}, 60%, 25%), hsl(${(hue + 60) % 360}, 50%, 15%))`,
              }}
            />
            {/* Pattern overlay */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)",
              }}
            />
            {/* Theme icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl opacity-30 group-hover:opacity-50 transition-opacity duration-300">
                {icon}
              </span>
            </div>
          </>
        )}

        {/* Shimmer loading state */}
        {isGenerating && !imageUrl && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        )}

        {/* Floating particles */}
        {isHovered && (
          <>
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-white/40"
                style={{ left: `${15 + i * 17}%`, bottom: 0 }}
                animate={{ y: [0, -180], opacity: [0.6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5 + i * 0.3,
                  delay: i * 0.2,
                  ease: "easeOut",
                }}
              />
            ))}
          </>
        )}

        {/* Shimmer on hover */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.06) 48%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.06) 52%, transparent 60%)",
            }}
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        )}

        {/* Game name overlay */}
        <div className="absolute inset-0 flex items-end p-3">
          <span className="text-white/90 text-sm font-medium text-center leading-tight drop-shadow-md w-full">
            {game.name}
          </span>
        </div>

        {/* Character peek on hover */}
        {isHovered && (
          <div className="absolute bottom-8 right-1">
            <GameCharacter game={game} size="sm" />
          </div>
        )}

        {/* Narration indicator */}
        {isNarrating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-neon-purple/80 flex items-center justify-center"
          >
            <div className="flex gap-0.5 items-end h-3">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-0.5 bg-white rounded-full"
                  animate={{ height: ["4px", "12px", "4px"] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.6,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* RTP badge */}
        <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 text-[10px] text-text-secondary">
          RTP {game.rtp}%
        </div>

        {/* Volatility */}
        <div
          className={`absolute bottom-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-medium ${
            game.volatility === "high"
              ? "bg-accent-red/20 text-accent-red"
              : game.volatility === "medium"
              ? "bg-casino-gold/20 text-casino-gold"
              : "bg-accent-green/20 text-accent-green"
          }`}
        >
          {game.volatility}
        </div>
      </motion.div>

      {/* Title + provider */}
      <div className="mt-2 px-1">
        <p className="text-sm font-medium text-text-primary truncate">
          {game.name}
        </p>
        <p className="text-xs text-text-muted truncate">{game.provider}</p>
      </div>

      {/* Jackpot badge */}
      {game.jackpot && (
        <div className="mt-1 px-1">
          <span className="text-[10px] font-bold text-casino-gold neon-text-gold">
            💰 £{game.jackpot.toLocaleString()}
          </span>
        </div>
      )}
    </motion.div>
  );
}
