"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-casino-gold/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center max-w-3xl"
      >
        {/* Brand */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-neon-purple to-casino-gold flex items-center justify-center"
        >
          <span className="text-white font-bold text-2xl font-heading">L</span>
        </motion.div>

        <h1 className="text-4xl sm:text-6xl font-heading font-bold mb-3">
          <span className="text-text-primary">LUX</span>
          <span className="text-neon-purple">BET</span>
        </h1>

        <p className="text-lg sm:text-xl text-text-secondary mb-2">
          Reimagining the Game Lobby with AI
        </p>
        <p className="text-sm text-text-muted mb-12">
          iGaming Workshop Demo — Exploring what&apos;s possible today and
          what&apos;s coming tomorrow
        </p>

        {/* Two cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <Link href="/today" className="group">
            <motion.div
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="p-6 rounded-2xl bg-lobby-card border border-lobby-border hover:border-neon-purple/50 transition-colors text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-neon-purple/20 flex items-center justify-center mb-4">
                  <span className="text-neon-purple text-lg">⚡</span>
                </div>
                <h2 className="text-xl font-heading font-bold text-text-primary mb-2">
                  Today
                </h2>
                <p className="text-sm text-text-secondary mb-4">
                  Production-ready AI capabilities you can ship right now.
                  Live demos of personalization, voice narration, and
                  AI-generated assets.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["Gemini 2.0", "ElevenLabs", "Gemini Image", "Veo 3.1", "Gemini Audio"].map(
                    (tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-full bg-neon-purple/10 text-neon-purple text-[10px]"
                      >
                        {tool}
                      </span>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </Link>

          <Link href="/tomorrow" className="group">
            <motion.div
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="p-6 rounded-2xl bg-lobby-card border border-lobby-border hover:border-casino-gold/50 transition-colors text-left relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-casino-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-casino-gold/20 flex items-center justify-center mb-4">
                  <span className="text-casino-gold text-lg">🔮</span>
                </div>
                <h2 className="text-xl font-heading font-bold text-text-primary mb-2">
                  Tomorrow
                </h2>
                <p className="text-sm text-text-secondary mb-4">
                  Future vision concepts that reimagine the lobby experience.
                  TikTok discovery, 3D lobbies, AI concierge, and adaptive
                  themes.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["Genie 2", "WebGPU", "Fine-tuning", "Neural Rendering"].map(
                    (tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-full bg-casino-gold/10 text-casino-gold text-[10px]"
                      >
                        {tool}
                      </span>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 text-xs text-text-muted relative z-10"
      >
        Workshop Demo — Not a real gambling product • All data is simulated
      </motion.p>
    </main>
  );
}
