"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AiBadge from "@/components/layout/AiBadge";
import { createAmbientAudio, AmbientAudio } from "@/lib/synthAudio";

// Pre-computed random values to avoid Math.random() in render
const eqBars = [
  { id: 1, height: 12, duration: 0.7 },
  { id: 2, height: 14, duration: 0.55 },
  { id: 3, height: 10, duration: 0.8 },
  { id: 4, height: 15, duration: 0.6 },
  { id: 5, height: 11, duration: 0.75 },
];

export default function LobbyMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [audioAvailable, setAudioAvailable] = useState(true);
  const [usingSynth, setUsingSynth] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [usingGenerated, setUsingGenerated] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<AmbientAudio | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);

  const initializedRef = useRef(false);

  // Try AI-generated music first, then synth fallback
  const ensureAudio = useCallback(async () => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    // Try loading cached AI-generated music
    try {
      const res = await fetch("/generated/audio/lobby-ambient.wav", { method: "HEAD" });
      if (res.ok) {
        const audio = new Audio("/generated/audio/lobby-ambient.wav");
        audio.loop = true;
        audio.volume = 0.3;
        audioRef.current = audio;
        setUsingGenerated(true);
        return;
      }
    } catch {
      // Not cached
    }

    // Try generating via API
    try {
      setIsGenerating(true);
      const res = await fetch("/api/generate-music", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: "lobby-ambient" }),
      });
      const data = await res.json();
      setIsGenerating(false);

      if (data.url) {
        const audio = new Audio(data.url);
        audio.loop = true;
        audio.volume = 0.3;
        audioRef.current = audio;
        setUsingGenerated(true);
        return;
      }
    } catch {
      setIsGenerating(false);
    }

    // Fall back to Web Audio synth
    try {
      ctxRef.current = new AudioContext();
      synthRef.current = createAmbientAudio(ctxRef.current);
      setUsingSynth(true);
    } catch {
      setAudioAvailable(false);
    }
  }, []);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      synthRef.current?.stop();
      ctxRef.current?.close();
    };
  }, []);

  const togglePlay = async () => {
    await ensureAudio();
    if (!audioAvailable) return;

    if (isPlaying) {
      if (usingSynth) {
        synthRef.current?.stop();
        // Recreate synth for next play
        if (ctxRef.current) {
          ctxRef.current.close();
          ctxRef.current = new AudioContext();
          synthRef.current = createAmbientAudio(ctxRef.current);
        }
      } else {
        audioRef.current?.pause();
      }
      setIsPlaying(false);
    } else {
      if (usingSynth) {
        if (ctxRef.current?.state === "suspended") {
          await ctxRef.current.resume();
        }
        synthRef.current?.start();
        setIsPlaying(true);
      } else {
        audioRef.current?.play().catch(() => {
          // If play fails, try synth
          setUsingSynth(true);
          setUsingGenerated(false);
          try {
            ctxRef.current = new AudioContext();
            synthRef.current = createAmbientAudio(ctxRef.current);
            synthRef.current.start();
            setIsPlaying(true);
          } catch {
            setAudioAvailable(false);
            setIsPlaying(false);
          }
        });
        setIsPlaying(true);
      }
    }
  };

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, type: "spring", bounce: 0.2 }}
      className="fixed bottom-0 left-0 right-0 z-40"
    >
      <div className="bg-lobby-surface/95 backdrop-blur-xl border-t border-lobby-border px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              disabled={!audioAvailable || isGenerating}
              className="w-9 h-9 rounded-full bg-neon-purple/20 hover:bg-neon-purple/30 flex items-center justify-center transition-colors disabled:opacity-40"
            >
              {isGenerating ? (
                <motion.div
                  className="w-4 h-4 border-2 border-neon-purple border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                />
              ) : isPlaying ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" className="text-neon-purple">
                  <rect x="2" y="1" width="3.5" height="12" rx="1" />
                  <rect x="8.5" y="1" width="3.5" height="12" rx="1" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" className="text-neon-purple ml-0.5">
                  <polygon points="2,1 12,7 2,13" />
                </svg>
              )}
            </button>

            <div>
              <p className="text-xs font-medium text-text-primary">
                {isGenerating
                  ? "Generating Soundtrack..."
                  : !audioAvailable
                  ? "Audio Unavailable"
                  : usingSynth
                  ? "Ambient Synthesizer"
                  : usingGenerated
                  ? "AI-Generated Lobby Mix"
                  : "Lobby Ambient Mix"}
              </p>
              <p className="text-[10px] text-text-muted">
                {isGenerating
                  ? "Gemini is composing music..."
                  : usingSynth
                  ? "Web Audio Generated"
                  : usingGenerated
                  ? "Generated with Gemini Audio"
                  : "AI-Generated Soundtrack"}
              </p>
            </div>

            {/* Equalizer bars */}
            {isPlaying && (
              <div className="flex gap-0.5 items-end h-4 ml-2">
                {eqBars.map(({ id, height, duration }) => (
                  <motion.div
                    key={id}
                    className="w-0.5 bg-neon-purple rounded-full"
                    animate={{ height: ["2px", `${height}px`, "2px"] }}
                    transition={{
                      repeat: Infinity,
                      duration,
                      delay: id * 0.1,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <AiBadge tool="Gemini" label="Music by Gemini Audio" className="hidden sm:flex" />
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-text-muted hover:text-text-primary text-xs transition-colors"
            >
              {isExpanded ? "▼" : "▲"}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-3 pb-1 text-xs text-text-muted max-w-7xl mx-auto">
                <p>
                  {usingSynth
                    ? "This ambient soundscape is generated in real-time using the Web Audio API — a multi-layered synthesizer combining low drones, pad harmonics, and filtered noise to create an immersive casino atmosphere."
                    : usingGenerated
                    ? "This ambient lobby music was generated using Gemini's audio generation capabilities. The track was composed by AI with a prompt describing a smooth, electronic lounge atmosphere suitable for a premium gaming environment."
                    : "This ambient lobby music was generated using AI — creating a smooth, electronic lounge atmosphere suitable for a premium gaming environment."}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
