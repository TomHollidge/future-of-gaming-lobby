"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Game } from "@/lib/types";
import AiBadge from "@/components/layout/AiBadge";
import GameVideoPlaceholder from "@/components/shared/GameVideoPlaceholder";
import GameCharacter from "@/components/shared/GameCharacter";
import { playReveal } from "@/lib/soundFx";
import { useGeneratedVideo } from "@/lib/hooks/useGeneratedVideo";
import { useGeneratedImage } from "@/lib/hooks/useGeneratedImage";

interface GamePreviewModalProps {
  game: Game | null;
  onClose: () => void;
}

export default function GamePreviewModal({
  game,
  onClose,
}: GamePreviewModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const [narrationPlaying, setNarrationPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [prevGameId, setPrevGameId] = useState<string | null>(null);

  // AI-generated assets
  const currentGameId = game?.id ?? "placeholder";
  const { videoUrl: generatedVideoUrl } = useGeneratedVideo(currentGameId);
  const { imageUrl: generatedImageUrl } = useGeneratedImage(currentGameId);

  // Track game changes via state instead of ref
  const gameId = game?.id ?? null;
  if (gameId !== prevGameId) {
    setPrevGameId(gameId);
    if (gameId && videoError) {
      setVideoError(false);
    }
  }

  useEffect(() => {
    if (!game) return;

    playReveal();

    // Play narration
    const playNarration = async () => {
      try {
        setNarrationPlaying(true);
        const res = await fetch("/api/narrate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ gameId: game.id, text: game.description }),
        });
        if (res.ok) {
          const contentType = res.headers.get("content-type") || "";
          if (contentType.includes("audio/mpeg")) {
            const blob = await res.blob();
            if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
            const url = URL.createObjectURL(blob);
            objectUrlRef.current = url;
            audioRef.current = new Audio(url);
            audioRef.current.play();
            audioRef.current.onended = () => setNarrationPlaying(false);
          } else {
            // Speech synthesis fallback
            const data = await res.json();
            if (data.fallback === "speechSynthesis" && "speechSynthesis" in window) {
              const utterance = new SpeechSynthesisUtterance(data.text);
              utterance.rate = 1;
              utterance.pitch = 1;
              utterance.onend = () => setNarrationPlaying(false);
              window.speechSynthesis.speak(utterance);
            } else {
              setNarrationPlaying(false);
            }
          }
        } else {
          setNarrationPlaying(false);
        }
      } catch {
        setNarrationPlaying(false);
      }
    };

    playNarration();

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, [game]);

  // Escape key handler
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!game) return null;

  const videoSrc = generatedVideoUrl || (game.videoPreview && !videoError ? game.videoPreview : null);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", bounce: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl rounded-2xl overflow-hidden bg-lobby-surface border border-lobby-border"
        >
          {/* Video / image / placeholder area */}
          <div className="relative aspect-video">
            {videoSrc ? (
              <video
                ref={videoRef}
                src={videoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                onError={() => setVideoError(true)}
              />
            ) : generatedImageUrl ? (
              <div className="relative w-full h-full">
                <img src={generatedImageUrl} alt={game.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            ) : (
              <GameVideoPlaceholder game={game} />
            )}

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
            >
              ✕
            </button>

            {/* Character next to title overlay */}
            <div className="absolute bottom-3 right-3">
              <GameCharacter game={game} size="md" />
            </div>

            {/* Narration indicator */}
            {narrationPlaying && (
              <div className="absolute bottom-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-neon-purple/80 text-white text-xs">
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
                AI Narrating...
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-xl font-heading font-bold text-text-primary">
                  {game.name}
                </h3>
                <p className="text-sm text-text-muted">
                  {game.provider} • RTP {game.rtp}% •{" "}
                  <span className="capitalize">{game.volatility}</span>{" "}
                  volatility
                </p>
              </div>
              {game.jackpot && (
                <div className="text-right">
                  <p className="text-xs text-text-muted">Jackpot</p>
                  <p className="text-lg font-bold text-casino-gold neon-text-gold">
                    £{game.jackpot.toLocaleString()}
                  </p>
                </div>
              )}
            </div>

            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              {game.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {game.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full bg-lobby-card text-xs text-text-muted border border-lobby-border"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <AiBadge tool="Veo" label="Video by Veo 3.1" />
                <AiBadge tool="ElevenLabs" label="Voice by ElevenLabs" />
              </div>
              <button className="px-6 py-2 rounded-full bg-neon-purple hover:bg-neon-purple/80 text-white text-sm font-medium transition-colors">
                Play Demo
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
