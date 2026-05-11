"use client";

import { useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { games } from "@/data/games";
import ConceptSection from "./ConceptSection";
import GameVideoPlaceholder from "@/components/shared/GameVideoPlaceholder";
import { GameCharacterWithBubble } from "@/components/shared/GameCharacter";

const discoveryGames = games.slice(0, 6);

export default function TikTokDiscovery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [videoError, setVideoError] = useState<Record<string, boolean>>({});

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y < -50 && currentIndex < discoveryGames.length - 1) {
      setDirection(-1);
      setCurrentIndex((prev) => prev + 1);
    } else if (info.offset.y > 50 && currentIndex > 0) {
      setDirection(1);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const game = discoveryGames[currentIndex];
  const showVideo = game.videoPreview && !videoError[game.id];

  return (
    <ConceptSection
      title="TikTok-Style Discovery"
      subtitle="Full-screen, swipeable game previews powered by AI that learns what you love"
      timeline="6-12 months"
      techBadge="Recommendation AI + Runway Gen-3"
    >
      <div className="flex flex-col lg:flex-row items-center gap-10">
        {/* Phone frame */}
        <div className="phone-frame relative mx-auto shadow-2xl shadow-neon-purple/20">
          <div className="phone-notch" />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={game.id}
              custom={direction}
              initial={{ y: direction > 0 ? -680 : 680, opacity: 0.5 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: direction > 0 ? 680 : -680, opacity: 0.5 }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="absolute inset-0 flex flex-col"
            >
              {/* Full-bleed video/placeholder */}
              <div className="absolute inset-0">
                {showVideo ? (
                  <video
                    src={game.videoPreview}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    onError={() =>
                      setVideoError((prev) => ({ ...prev, [game.id]: true }))
                    }
                  />
                ) : (
                  <GameVideoPlaceholder game={game} />
                )}
              </div>

              {/* Bottom gradient overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

              {/* Content overlay at bottom (TikTok style) */}
              <div className="relative flex-1 flex flex-col justify-end z-10">
                {/* Game character with speech bubble */}
                <div className="px-4 mb-3">
                  <GameCharacterWithBubble
                    game={game}
                    message={`${game.volatility} volatility with ${game.rtp}% RTP — perfect for you!`}
                  />
                </div>

                {/* Game info */}
                <div className="px-4 mb-2">
                  <h3 className="text-xl font-bold text-white drop-shadow-lg">
                    {game.name}
                  </h3>
                  <p className="text-sm text-white/60 mt-0.5">{game.provider}</p>
                </div>

                {/* Animated caption */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mx-4 mb-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20"
                >
                  <p className="text-xs text-white/70 leading-relaxed line-clamp-2">
                    <span className="text-neon-purple font-medium">AI says: </span>
                    {game.description.slice(0, 120)}...
                  </p>
                </motion.div>

                {/* Action buttons */}
                <div className="flex justify-center gap-6 pb-8">
                  <button
                    onClick={() => {
                      if (currentIndex < discoveryGames.length - 1) {
                        setDirection(-1);
                        setCurrentIndex((prev) => prev + 1);
                      }
                    }}
                    className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/60 text-xl"
                  >
                    ✕
                  </button>
                  <button className="w-14 h-14 rounded-full bg-neon-purple flex items-center justify-center text-white text-xl shadow-lg shadow-neon-purple/40">
                    ▶
                  </button>
                  <button
                    onClick={() => {
                      if (currentIndex < discoveryGames.length - 1) {
                        setDirection(-1);
                        setCurrentIndex((prev) => prev + 1);
                      }
                    }}
                    className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-accent-green text-xl"
                  >
                    ♥
                  </button>
                </div>
              </div>

              {/* Sound toggle button (top-right) */}
              <div className="absolute top-10 right-3 z-20">
                <button className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white/60 text-sm">
                  🔊
                </button>
              </div>

              {/* Scroll indicator */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 z-20">
                {discoveryGames.map((_, i) => (
                  <div
                    key={i}
                    className={`w-1 rounded-full transition-all ${
                      i === currentIndex
                        ? "h-6 bg-white"
                        : "h-1.5 bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Explanation */}
        <div className="max-w-md space-y-4">
          <div className="p-4 rounded-xl bg-lobby-card border border-lobby-border">
            <h4 className="text-sm font-bold text-text-primary mb-2">
              How it works
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li className="flex gap-2">
                <span className="text-neon-purple">→</span>
                AI curates a personalized feed of game previews
              </li>
              <li className="flex gap-2">
                <span className="text-neon-purple">→</span>
                Each preview uses AI-generated video (Runway Gen-3)
              </li>
              <li className="flex gap-2">
                <span className="text-neon-purple">→</span>
                Swipe behavior trains the recommendation model in real-time
              </li>
              <li className="flex gap-2">
                <span className="text-neon-purple">→</span>
                Engagement metrics show 3-5x improvement over grid browsing
              </li>
            </ul>
          </div>

          <p className="text-xs text-text-muted">
            Swipe up/down on the phone or use the buttons to navigate. This
            concept combines short-form video discovery patterns with AI
            personalization for dramatically improved game discovery.
          </p>
        </div>
      </div>
    </ConceptSection>
  );
}
