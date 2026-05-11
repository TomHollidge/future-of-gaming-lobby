"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { games } from "@/data/games";

type AssetType = "images" | "video" | "music";
type GameStatus = "pending" | "generating" | "completed" | "error";

interface GameAssetStatus {
  gameId: string;
  gameName: string;
  images: GameStatus;
  video: GameStatus;
}

const musicThemes = [
  { id: "lobby-ambient", label: "Lobby Ambient" },
  { id: "high-energy", label: "High Energy" },
  { id: "elegant-live", label: "Elegant Live" },
  { id: "crash-tension", label: "Crash Tension" },
  { id: "gameshow-fun", label: "Game Show Fun" },
] as const;

export default function AssetGeneratorPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [statuses, setStatuses] = useState<GameAssetStatus[]>(() =>
    games.map((g) => ({
      gameId: g.id,
      gameName: g.name,
      images: "pending",
      video: "pending",
    }))
  );
  const [musicStatuses, setMusicStatuses] = useState<
    Record<string, GameStatus>
  >(() =>
    Object.fromEntries(musicThemes.map((t) => [t.id, "pending"]))
  );
  const [generating, setGenerating] = useState<AssetType | null>(null);

  // Keyboard shortcut: Ctrl+Shift+G
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === "G") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const generateAllImages = useCallback(async () => {
    setGenerating("images");
    for (let i = 0; i < games.length; i++) {
      const game = games[i];
      setStatuses((prev) =>
        prev.map((s) =>
          s.gameId === game.id ? { ...s, images: "generating" } : s
        )
      );
      try {
        const res = await fetch("/api/generate-image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ gameId: game.id }),
        });
        const data = await res.json();
        setStatuses((prev) =>
          prev.map((s) =>
            s.gameId === game.id
              ? { ...s, images: data.url ? "completed" : "error" }
              : s
          )
        );
      } catch {
        setStatuses((prev) =>
          prev.map((s) =>
            s.gameId === game.id ? { ...s, images: "error" } : s
          )
        );
      }
    }
    setGenerating(null);
  }, []);

  const generateAllVideos = useCallback(async () => {
    setGenerating("video");
    try {
      await fetch("/api/generate-video/batch", { method: "POST" });
      // Update all to generating
      setStatuses((prev) =>
        prev.map((s) => ({ ...s, video: "generating" }))
      );

      // Poll for completion
      const pollInterval = setInterval(async () => {
        try {
          const res = await fetch("/api/generate-video/batch");
          const data = await res.json();
          let allDone = true;

          setStatuses((prev) =>
            prev.map((s) => {
              const gameStatus = data.statuses?.[s.gameId];
              const newStatus = gameStatus?.status === "completed" ? "completed" : "generating";
              if (newStatus !== "completed") allDone = false;
              return { ...s, video: newStatus };
            })
          );

          if (allDone) {
            clearInterval(pollInterval);
            setGenerating(null);
          }
        } catch {
          // Keep polling
        }
      }, 5000);
    } catch {
      setGenerating(null);
    }
  }, []);

  const generateAllMusic = useCallback(async () => {
    setGenerating("music");
    for (const theme of musicThemes) {
      setMusicStatuses((prev) => ({ ...prev, [theme.id]: "generating" }));
      try {
        const res = await fetch("/api/generate-music", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ theme: theme.id }),
        });
        const data = await res.json();
        setMusicStatuses((prev) => ({
          ...prev,
          [theme.id]: data.url ? "completed" : "error",
        }));
      } catch {
        setMusicStatuses((prev) => ({ ...prev, [theme.id]: "error" }));
      }
    }
    setGenerating(null);
  }, []);

  const statusIcon = (s: GameStatus) => {
    switch (s) {
      case "pending": return "⏳";
      case "generating": return "🔄";
      case "completed": return "✅";
      case "error": return "❌";
    }
  };

  const completedImages = statuses.filter((s) => s.images === "completed").length;
  const completedVideos = statuses.filter((s) => s.video === "completed").length;
  const completedMusic = Object.values(musicStatuses).filter((s) => s === "completed").length;

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-20 right-4 z-50 px-3 py-1.5 rounded-lg bg-lobby-surface/90 border border-lobby-border text-xs text-text-muted hover:text-text-primary hover:border-neon-purple/50 transition-colors backdrop-blur-sm"
      >
        {isOpen ? "Close" : "Asset Generator"}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: "spring", bounce: 0.15 }}
            className="fixed top-16 right-0 bottom-0 w-[400px] z-40 bg-lobby-surface/95 backdrop-blur-xl border-l border-lobby-border overflow-y-auto"
          >
            <div className="p-4 space-y-6">
              <div>
                <h2 className="text-lg font-heading font-bold text-text-primary">
                  Asset Generator
                </h2>
                <p className="text-xs text-text-muted mt-1">
                  Pre-generate AI assets for demo preparation (Ctrl+Shift+G)
                </p>
              </div>

              {/* Action buttons */}
              <div className="space-y-2">
                <button
                  onClick={generateAllImages}
                  disabled={generating !== null}
                  className="w-full px-4 py-2 rounded-lg bg-neon-purple/20 hover:bg-neon-purple/30 text-neon-purple text-sm font-medium transition-colors disabled:opacity-40"
                >
                  {generating === "images"
                    ? `Generating Images... (${completedImages}/${games.length})`
                    : `Generate All Images (${completedImages}/${games.length})`}
                </button>

                <button
                  onClick={generateAllVideos}
                  disabled={generating !== null}
                  className="w-full px-4 py-2 rounded-lg bg-casino-gold/20 hover:bg-casino-gold/30 text-casino-gold text-sm font-medium transition-colors disabled:opacity-40"
                >
                  {generating === "video"
                    ? `Generating Videos... (${completedVideos}/${games.length})`
                    : `Generate All Videos (${completedVideos}/${games.length})`}
                </button>

                <button
                  onClick={generateAllMusic}
                  disabled={generating !== null}
                  className="w-full px-4 py-2 rounded-lg bg-accent-green/20 hover:bg-accent-green/30 text-accent-green text-sm font-medium transition-colors disabled:opacity-40"
                >
                  {generating === "music"
                    ? `Generating Music... (${completedMusic}/${musicThemes.length})`
                    : `Generate All Music (${completedMusic}/${musicThemes.length})`}
                </button>
              </div>

              {/* Music themes */}
              <div>
                <h3 className="text-sm font-medium text-text-secondary mb-2">
                  Music Themes
                </h3>
                <div className="space-y-1">
                  {musicThemes.map((theme) => (
                    <div
                      key={theme.id}
                      className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-lobby-card text-xs"
                    >
                      <span className="text-text-secondary">{theme.label}</span>
                      <span>{statusIcon(musicStatuses[theme.id])}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Game statuses */}
              <div>
                <h3 className="text-sm font-medium text-text-secondary mb-2">
                  Game Assets ({games.length} games)
                </h3>
                <div className="space-y-1">
                  {statuses.map((s) => (
                    <div
                      key={s.gameId}
                      className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-lobby-card text-xs"
                    >
                      <span className="text-text-secondary truncate max-w-[200px]">
                        {s.gameName}
                      </span>
                      <div className="flex gap-2">
                        <span title="Image">{statusIcon(s.images)}</span>
                        <span title="Video">{statusIcon(s.video)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
