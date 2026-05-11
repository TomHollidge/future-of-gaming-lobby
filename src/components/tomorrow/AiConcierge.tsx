"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import ConceptSection from "./ConceptSection";

interface ChatMessage {
  role: "user" | "ai";
  text: string;
}

const scriptedConversation: ChatMessage[] = [
  { role: "user", text: "Hey, what should I play tonight?" },
  {
    role: "ai",
    text: "Hi there! Based on your history, you love high-volatility slots with mythology themes. Gates of Olympus has been paying well tonight — 3 players hit the bonus in the last hour. Want to try it?",
  },
  { role: "user", text: "Sounds good! But I've been losing a bit lately..." },
  {
    role: "ai",
    text: "I understand. Your session stats show you've been on a variance swing — totally normal for high-vol games. Would you like me to suggest some lower-volatility options? Starburst has a great RTP and steadier returns. I can also set a session limit if you'd like.",
  },
  { role: "user", text: "Yeah, set a £50 limit and show me something chill" },
  {
    role: "ai",
    text: "Done — £50 session limit is active. I'll notify you at £40 spent. Here are 3 relaxing picks: Starburst (96.09% RTP, low vol), Fire Joker (classic vibes), and Jammin' Jars (fun cluster wins). Enjoy! 🎰",
  },
];

export default function AiConcierge() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasStarted) return;
    if (messages.length >= scriptedConversation.length) return;

    const nextMessage = scriptedConversation[messages.length];
    const delay = nextMessage.role === "ai" ? 1500 : 800;
    const typingDelay = nextMessage.role === "ai" ? 1000 : 0;

    const timer = setTimeout(() => {
      if (nextMessage.role === "ai") {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          setMessages((prev) => [...prev, nextMessage]);
        }, typingDelay);
      } else {
        setMessages((prev) => [...prev, nextMessage]);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [messages, hasStarted]);

  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  return (
    <ConceptSection
      title="AI Concierge"
      subtitle="A personal gaming assistant that understands your mood, manages your budget, and recommends responsibly"
      timeline="6-18 months"
      techBadge="Gemini Pro + Custom Fine-tuning"
    >
      <div className="max-w-lg mx-auto">
        <div className="rounded-2xl border border-lobby-border bg-lobby-card overflow-hidden shadow-2xl shadow-neon-purple/10">
          {/* Chat header */}
          <div className="px-4 py-3 bg-lobby-surface border-b border-lobby-border flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-purple to-casino-gold flex items-center justify-center">
              <span className="text-white text-sm">🤖</span>
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary">
                LUXBET Concierge
              </p>
              <p className="text-[10px] text-accent-green">Online</p>
            </div>
          </div>

          {/* Messages area */}
          <div ref={chatRef} className="h-[380px] overflow-y-auto p-4 space-y-3">
            {!hasStarted && (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-neon-purple/20 flex items-center justify-center mb-4">
                  <span className="text-2xl">💬</span>
                </div>
                <p className="text-text-secondary text-sm mb-4">
                  Watch a scripted conversation showing AI concierge
                  capabilities including responsible gambling features
                </p>
                <button
                  onClick={() => setHasStarted(true)}
                  className="px-5 py-2 rounded-full bg-neon-purple hover:bg-neon-purple/80 text-white text-sm font-medium transition-colors"
                >
                  Start Demo
                </button>
              </div>
            )}

            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm ${
                    msg.role === "user"
                      ? "bg-neon-purple text-white rounded-br-md"
                      : "bg-lobby-surface text-text-primary border border-lobby-border rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-lobby-surface border border-lobby-border rounded-2xl rounded-bl-md px-4 py-3 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-text-muted"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Input area (decorative) */}
          <div className="px-4 py-3 bg-lobby-surface border-t border-lobby-border">
            <div className="flex gap-2">
              <div className="flex-1 bg-lobby-bg rounded-full px-4 py-2 text-sm text-text-muted">
                Type a message...
              </div>
              <div className="w-9 h-9 rounded-full bg-neon-purple/20 flex items-center justify-center text-neon-purple text-sm">
                ↑
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-xl bg-lobby-card border border-lobby-border">
          <h4 className="text-sm font-bold text-text-primary mb-2">
            Key Capabilities
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs text-text-secondary">
            <div className="flex gap-1.5">
              <span className="text-accent-green">✓</span>
              Mood-aware recommendations
            </div>
            <div className="flex gap-1.5">
              <span className="text-accent-green">✓</span>
              Session limit management
            </div>
            <div className="flex gap-1.5">
              <span className="text-accent-green">✓</span>
              Responsible gambling alerts
            </div>
            <div className="flex gap-1.5">
              <span className="text-accent-green">✓</span>
              Real-time game analytics
            </div>
          </div>
        </div>
      </div>
    </ConceptSection>
  );
}
