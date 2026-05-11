"use client";

import { motion } from "framer-motion";
import DemoNavbar from "@/components/layout/DemoNavbar";
import TikTokDiscovery from "@/components/tomorrow/TikTokDiscovery";
import ImmersiveLobby from "@/components/tomorrow/ImmersiveLobby";
import AiConcierge from "@/components/tomorrow/AiConcierge";
import CasinoProtocol from "@/components/tomorrow/CasinoProtocol";
import AutonomousAgent from "@/components/tomorrow/AutonomousAgent";
import GameSynthesis from "@/components/tomorrow/GameSynthesis";
import AmbientGaming from "@/components/tomorrow/AmbientGaming";
import VisionTimeline from "@/components/tomorrow/VisionTimeline";

export default function TomorrowPage() {
  return (
    <>
      <DemoNavbar />

      <main className="pt-16">
        {/* Hero header */}
        <section className="min-h-[60vh] flex flex-col items-center justify-center px-4 sm:px-6 text-center relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-casino-gold/5 rounded-full blur-[150px]" />
            <div className="absolute bottom-1/3 right-1/3 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[150px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-casino-gold/10 border border-casino-gold/30 text-casino-gold text-sm">
              🔮 Future Vision
            </div>
            <h1 className="text-4xl sm:text-6xl font-heading font-bold text-text-primary mb-4">
              Tomorrow&apos;s Lobby
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-6">
              Concepts that reimagine the iGaming experience — from
              AI personalization to autonomous agents and game synthesis
            </p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-text-muted text-2xl"
            >
              ↓
            </motion.div>
          </motion.div>
        </section>

        {/* Concept sections */}
        <TikTokDiscovery />

        <div className="h-px bg-gradient-to-r from-transparent via-lobby-border to-transparent" />

        <ImmersiveLobby />

        <div className="h-px bg-gradient-to-r from-transparent via-lobby-border to-transparent" />

        <AiConcierge />

        <div className="h-px bg-gradient-to-r from-transparent via-lobby-border to-transparent" />

        <CasinoProtocol />

        <div className="h-px bg-gradient-to-r from-transparent via-lobby-border to-transparent" />

        <AutonomousAgent />

        <div className="h-px bg-gradient-to-r from-transparent via-lobby-border to-transparent" />

        <GameSynthesis />

        <div className="h-px bg-gradient-to-r from-transparent via-lobby-border to-transparent" />

        <AmbientGaming />

        <div className="h-px bg-gradient-to-r from-transparent via-lobby-border to-transparent" />

        {/* Closing timeline */}
        <VisionTimeline />

        {/* Footer */}
        <footer className="py-12 text-center border-t border-lobby-border">
          <p className="text-sm text-text-muted">
            Workshop Demo — Not a real gambling product • All data is simulated
          </p>
          <p className="text-xs text-text-muted mt-2">
            Built with Next.js, Tailwind CSS, Framer Motion, Gemini, and
            ElevenLabs
          </p>
        </footer>
      </main>
    </>
  );
}
