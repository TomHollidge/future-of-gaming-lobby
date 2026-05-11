"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NpcGuideProps {
  /** Custom event-based messages from parent */
  contextMessage?: string | null;
}

const IDLE_MESSAGES = [
  "Welcome to LUXBET! Hover a game card to hear about it...",
  "Try the AI personalization — tell me what you like!",
  "Hover over a game card to hear the AI describe it.",
  "Click any game for a full preview with voice narration!",
  "Use the quick scenarios below the search to see the lobby transform.",
];

function getInitialDismissed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem("luxbet-npc-dismissed") === "1";
  } catch {
    return false;
  }
}

export default function NpcGuide({ contextMessage }: NpcGuideProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(getInitialDismissed);
  const [idleIdx, setIdleIdx] = useState(0);

  // The displayed message: context overrides idle cycling
  const displayMessage = contextMessage || IDLE_MESSAGES[idleIdx];

  // Show after 3s
  useEffect(() => {
    if (dismissed) return;
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  // Cycle idle messages every 15s (only when no context message)
  useEffect(() => {
    if (!visible || dismissed || contextMessage) return;
    const timer = setInterval(() => {
      setIdleIdx((i) => (i + 1) % IDLE_MESSAGES.length);
    }, 15000);
    return () => clearInterval(timer);
  }, [visible, dismissed, contextMessage]);

  const handleDismiss = useCallback(() => {
    setDismissed(true);
    setVisible(false);
    try {
      localStorage.setItem("luxbet-npc-dismissed", "1");
    } catch {
      // noop
    }
  }, []);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          transition={{ type: "spring", bounce: 0.3 }}
          className="fixed bottom-24 right-4 z-50 flex items-end gap-2"
        >
          {/* Speech bubble */}
          <motion.div
            key={displayMessage}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-[250px] px-4 py-3 rounded-2xl rounded-br-none bg-lobby-surface/95 backdrop-blur-xl border border-neon-purple/30 shadow-lg shadow-neon-purple/10"
          >
            <p className="text-xs text-text-secondary leading-relaxed">{displayMessage}</p>
            <button
              onClick={handleDismiss}
              className="mt-2 text-[10px] text-text-muted hover:text-text-secondary transition-colors"
            >
              Dismiss
            </button>
          </motion.div>

          {/* NPC avatar */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="relative w-14 h-14 rounded-full bg-gradient-to-br from-neon-purple to-casino-gold flex items-center justify-center shadow-lg shadow-neon-purple/30 flex-shrink-0"
          >
            <span className="text-2xl">🤖</span>
            {/* Pulse ring */}
            <div className="absolute inset-0 rounded-full border-2 border-neon-purple/40 animate-ping" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
