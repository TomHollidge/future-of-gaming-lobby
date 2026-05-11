"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { games } from "@/data/games";
import ConceptSection from "./ConceptSection";

type Surface = "desktop" | "voice" | "ar" | "watch";

interface SurfaceConfig {
  id: Surface;
  label: string;
  icon: string;
  description: string;
}

const surfaces: SurfaceConfig[] = [
  { id: "desktop", label: "Desktop Rich", icon: "🖥️", description: "Traditional full UI" },
  { id: "voice", label: "Voice / AirPods", icon: "🎧", description: "Audio-only assistant" },
  { id: "ar", label: "AR Glasses", icon: "👓", description: "Spatial interface" },
  { id: "watch", label: "Watch Glance", icon: "⌚", description: "44mm micro-UI" },
];

const sampleGame = games[0]; // Gates of Olympus

const protocolPayload = {
  protocol: "casino-data/v1",
  game: {
    id: sampleGame.id,
    name: sampleGame.name,
    provider: sampleGame.provider,
    category: sampleGame.category,
    rtp: sampleGame.rtp,
    volatility: sampleGame.volatility,
    tags: sampleGame.tags,
    description: sampleGame.description,
    jackpot: sampleGame.jackpot,
    certification: { rng: "GLI-19", jurisdiction: "MGA", auditor: "eCOGRA" },
    assets: {
      thumbnail: "cdn://assets/gates-of-olympus/thumb.webp",
      video_preview: "cdn://assets/gates-of-olympus/preview.mp4",
      audio_theme: "cdn://assets/gates-of-olympus/theme.mp3",
    },
  },
  session: {
    min_bet: 0.2,
    max_bet: 100,
    currency: "USD",
    launch_url: "wss://provider.example/launch",
  },
};

function DesktopSurface() {
  const hue = sampleGame.id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;
  return (
    <div className="rounded-xl overflow-hidden bg-lobby-card border border-lobby-border max-w-xs mx-auto">
      <div
        className="aspect-[3/4]"
        style={{
          background: `linear-gradient(135deg, hsl(${hue}, 60%, 25%), hsl(${(hue + 60) % 360}, 50%, 15%))`,
        }}
      />
      <div className="p-4">
        <p className="font-bold text-text-primary">{sampleGame.name}</p>
        <p className="text-xs text-text-muted mb-2">{sampleGame.provider}</p>
        <p className="text-xs text-text-secondary line-clamp-2 mb-3">{sampleGame.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <span className="text-xs text-neon-purple">RTP {sampleGame.rtp}%</span>
            <span className="text-xs text-casino-gold capitalize">{sampleGame.volatility} vol</span>
          </div>
          <div className="px-3 py-1 rounded-full bg-neon-purple text-white text-xs font-medium">
            Play
          </div>
        </div>
        {sampleGame.jackpot && (
          <div className="mt-2 text-xs text-casino-gold font-medium">
            Jackpot: ${sampleGame.jackpot.toLocaleString()}
          </div>
        )}
      </div>
    </div>
  );
}

function VoiceSurface() {
  return (
    <div className="max-w-sm mx-auto space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
          <span className="text-white text-lg">S</span>
        </div>
        <div>
          <p className="text-sm font-medium text-text-primary">Siri</p>
          <p className="text-[10px] text-accent-green">Listening...</p>
        </div>
      </div>

      {/* Waveform visualization */}
      <div className="flex items-center justify-center gap-0.5 h-16">
        {Array.from({ length: 32 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-1 rounded-full bg-gradient-to-t from-blue-500 to-indigo-400"
            animate={{
              height: [4, 8 + Math.sin(i * 0.5) * 20, 4],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.2 + (i % 5) * 0.1,
              delay: i * 0.03,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="space-y-3 text-sm">
        <div className="p-3 rounded-xl bg-lobby-surface border border-lobby-border">
          <p className="text-text-secondary italic">
            &ldquo;Gates of Olympus by Pragmatic Play. It&apos;s a high-volatility mythology slot with 96.5% RTP. The jackpot is currently at $287,450. Cascading wins can build to 500x multipliers. Want me to start a session?&rdquo;
          </p>
        </div>
        <p className="text-[10px] text-text-muted text-center">
          No visuals. No brand chrome. Just information delivered to your ears.
        </p>
      </div>
    </div>
  );
}

function ArSurface() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        {/* AR card with perspective */}
        <motion.div
          className="w-64 rounded-2xl overflow-hidden border border-neon-purple/40 bg-gradient-to-br from-neon-purple/10 to-indigo-900/20 backdrop-blur-lg"
          style={{ transformStyle: "preserve-3d" }}
          animate={{
            rotateY: [-5, 5, -5],
            rotateX: [2, -2, 2],
          }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        >
          <div className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-neon-purple/70 font-mono">SPATIAL UI</span>
              <motion.div
                className="w-2 h-2 rounded-full bg-accent-green"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </div>
            <p className="font-heading font-bold text-text-primary text-lg mb-1">
              {sampleGame.name}
            </p>
            <p className="text-xs text-text-muted mb-4">{sampleGame.provider}</p>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="p-2 rounded-lg bg-white/5 text-center">
                <p className="text-[10px] text-text-muted">RTP</p>
                <p className="text-sm font-bold text-neon-purple">{sampleGame.rtp}%</p>
              </div>
              <div className="p-2 rounded-lg bg-white/5 text-center">
                <p className="text-[10px] text-text-muted">Volatility</p>
                <p className="text-sm font-bold text-casino-gold capitalize">{sampleGame.volatility}</p>
              </div>
            </div>

            {/* Gaze indicator */}
            <div className="flex items-center gap-2 mb-3">
              <motion.div
                className="w-3 h-3 rounded-full border-2 border-cyan-400"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              />
              <span className="text-[10px] text-cyan-400">Gaze to select</span>
            </div>

            {/* Hand gesture affordance */}
            <div className="flex items-center gap-2 text-[10px] text-text-muted">
              <span>👋 Pinch to launch</span>
              <span className="text-text-muted/30">|</span>
              <span>🤏 Drag to resize</span>
            </div>
          </div>
        </motion.div>

        {/* Depth shadow */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-4 bg-neon-purple/10 rounded-full blur-xl" />
      </div>
    </div>
  );
}

function WatchSurface() {
  const rtpAngle = ((sampleGame.rtp - 80) / 20) * 360; // Map 80-100% to 0-360
  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        {/* Watch bezel */}
        <div className="w-44 h-44 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 p-1 shadow-2xl">
          <div className="w-full h-full rounded-full bg-gray-950 border border-gray-700 flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* RTP arc */}
            <svg className="absolute inset-2" viewBox="0 0 100 100">
              <circle
                cx="50" cy="50" r="46"
                fill="none"
                stroke="rgba(168,85,247,0.15)"
                strokeWidth="3"
              />
              <motion.circle
                cx="50" cy="50" r="46"
                fill="none"
                stroke="rgba(168,85,247,0.8)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${(rtpAngle / 360) * 289} 289`}
                transform="rotate(-90 50 50)"
                initial={{ strokeDasharray: "0 289" }}
                animate={{ strokeDasharray: `${(rtpAngle / 360) * 289} 289` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>

            <p className="text-xs font-heading font-bold text-text-primary truncate max-w-[80%] text-center z-10">
              {sampleGame.name}
            </p>
            <p className="text-[10px] text-neon-purple font-mono z-10 mt-0.5">
              {sampleGame.rtp}% RTP
            </p>
            <motion.button
              className="mt-2 px-4 py-1 rounded-full bg-neon-purple text-white text-[10px] font-bold z-10"
              whileTap={{ scale: 0.95 }}
            >
              Play
            </motion.button>
          </div>
        </div>

        {/* Watch band hint */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-6 bg-gray-800 rounded-t-lg" />
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-10 h-6 bg-gray-800 rounded-b-lg" />
      </div>
    </div>
  );
}

export default function CasinoProtocol() {
  const [selectedSurface, setSelectedSurface] = useState<Surface>("desktop");
  const [showPayload, setShowPayload] = useState(false);

  return (
    <ConceptSection
      title="Casino-as-Protocol"
      subtitle="When AI owns the interface, the product becomes a data feed. The operator publishes structured data — the user's AI decides how to render it."
      timeline="3-5 years"
      techBadge="Structured Data Protocol + AI OS"
    >
      {/* Provocation quote */}
      <div className="text-center mb-8">
        <p className="text-sm text-text-muted italic">
          &ldquo;When AI owns the interface, the product becomes a data feed&rdquo;
        </p>
      </div>

      {/* Surface selector */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {surfaces.map((surface) => (
          <button
            key={surface.id}
            onClick={() => setSelectedSurface(surface.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
              selectedSurface === surface.id
                ? "bg-neon-purple text-white shadow-lg shadow-neon-purple/25"
                : "bg-lobby-card border border-lobby-border text-text-secondary hover:text-text-primary"
            }`}
          >
            <span>{surface.icon}</span>
            <span>{surface.label}</span>
          </button>
        ))}
      </div>

      {/* Surface rendering */}
      <div className="rounded-2xl border border-lobby-border bg-lobby-card p-6 sm:p-8 min-h-[400px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSurface}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-6">
              <span className="text-xs font-mono text-text-muted">
                {surfaces.find((s) => s.id === selectedSurface)?.description}
              </span>
            </div>
            {selectedSurface === "desktop" && <DesktopSurface />}
            {selectedSurface === "voice" && <VoiceSurface />}
            {selectedSurface === "ar" && <ArSurface />}
            {selectedSurface === "watch" && <WatchSurface />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Protocol payload toggle */}
      <div className="mt-6">
        <button
          onClick={() => setShowPayload(!showPayload)}
          className="w-full flex items-center justify-between p-4 rounded-xl bg-lobby-card border border-lobby-border hover:border-neon-purple/30 transition-colors"
        >
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-neon-purple">{"{}"}</span>
            <span className="text-sm font-medium text-text-primary">Protocol Payload</span>
          </div>
          <span className="text-xs text-text-muted">
            {showPayload ? "Hide" : "Show"} the raw data all four renderings derive from
          </span>
        </button>

        <AnimatePresence>
          {showPayload && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <pre className="mt-2 p-4 rounded-xl bg-gray-950 border border-lobby-border text-xs text-text-secondary overflow-x-auto font-mono leading-relaxed">
                {JSON.stringify(protocolPayload, null, 2)}
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Insight */}
      <div className="mt-6 p-4 rounded-xl bg-lobby-card border border-lobby-border">
        <p className="text-sm text-text-secondary">
          <span className="text-text-primary font-medium">The shift: </span>
          Operators lose pixel-level control of the experience — but gain ubiquity across every surface. One protocol payload, rendered by a thousand AI interfaces. The brand becomes the data, not the chrome.
        </p>
      </div>
    </ConceptSection>
  );
}
