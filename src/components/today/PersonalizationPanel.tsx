"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AiBadge from "@/components/layout/AiBadge";
import { FALLBACK_SCENARIOS } from "@/lib/constants";
import { PersonalizationResponse } from "@/lib/types";
import { playWin } from "@/lib/soundFx";

interface PersonalizationPanelProps {
  onPersonalize: (response: PersonalizationResponse) => void;
  onReset: () => void;
}

function TypewriterTextInner({ text }: { text: string }) {
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (charIndex >= text.length) return;
    const timer = setTimeout(() => {
      setCharIndex((i) => i + 1);
    }, 30);
    return () => clearTimeout(timer);
  }, [charIndex, text.length]);

  return (
    <span>
      {text.slice(0, charIndex)}
      {charIndex < text.length && (
        <span className="animate-blink">▌</span>
      )}
    </span>
  );
}

// Wrapper that remounts on text change to reset animation
function TypewriterText({ text }: { text: string }) {
  return <TypewriterTextInner key={text} text={text} />;
}

export default function PersonalizationPanel({
  onPersonalize,
  onReset,
}: PersonalizationPanelProps) {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [greeting, setGreeting] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPersonalized, setIsPersonalized] = useState(false);

  const handleSubmit = async (text: string) => {
    if (!text.trim()) return;
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/personalize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: text }),
      });

      if (!res.ok) throw new Error("API error");
      const data: PersonalizationResponse = await res.json();
      setGreeting(data.greeting);
      setIsPersonalized(true);
      onPersonalize(data);
      playWin();
    } catch {
      // Fall back to closest matching scenario
      const fallback = FALLBACK_SCENARIOS[0];
      setGreeting(fallback.response.greeting);
      setIsPersonalized(true);
      onPersonalize(fallback.response as unknown as PersonalizationResponse);
      playWin();
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPrompt("");
    setGreeting(null);
    setIsPersonalized(false);
    setError(null);
    onReset();
  };

  const handleScenario = (scenario: (typeof FALLBACK_SCENARIOS)[number]) => {
    setPrompt(scenario.prompt);
    setGreeting(scenario.response.greeting);
    setIsPersonalized(true);
    onPersonalize(scenario.response as unknown as PersonalizationResponse);
    playWin();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="px-4 sm:px-6"
    >
      <div className="rounded-2xl border border-neon-purple/30 bg-gradient-to-br from-neon-purple/10 to-transparent p-6 neon-glow-purple">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-heading font-bold text-text-primary flex items-center gap-2">
              <span className="text-2xl">✨</span>
              AI Personalization
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              Tell us what you&apos;re in the mood for and watch the lobby
              rearrange itself
            </p>
          </div>
          <AiBadge tool="Gemini 2.0 Flash" />
        </div>

        <AnimatePresence mode="wait">
          {greeting && (
            <motion.div
              key="greeting"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 p-3 rounded-lg bg-accent-green/10 border border-accent-green/30"
            >
              <p className="text-sm text-accent-green">
                <TypewriterText text={greeting} />
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-accent-red/10 border border-accent-red/30">
            <p className="text-sm text-accent-red">{error}</p>
          </div>
        )}

        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit(prompt)}
            placeholder="e.g. I love mythology games with big wins..."
            className="flex-1 bg-lobby-bg/80 border border-lobby-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-neon-purple/50 transition-colors"
            disabled={isLoading}
          />
          {isPersonalized ? (
            <button
              onClick={handleReset}
              className="px-5 py-3 rounded-xl bg-lobby-card border border-lobby-border text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              Reset
            </button>
          ) : (
            <button
              onClick={() => handleSubmit(prompt)}
              disabled={isLoading || !prompt.trim()}
              className="px-5 py-3 rounded-xl bg-neon-purple hover:bg-neon-purple/80 disabled:opacity-50 text-white text-sm font-medium transition-colors"
            >
              {isLoading ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="inline-block"
                >
                  ⟳
                </motion.span>
              ) : (
                "Personalize"
              )}
            </button>
          )}
        </div>

        {/* Quick scenario buttons */}
        {!isPersonalized && (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs text-text-muted self-center mr-1">
              Try:
            </span>
            {FALLBACK_SCENARIOS.map((scenario) => (
              <button
                key={scenario.label}
                onClick={() => handleScenario(scenario)}
                className="px-3 py-1.5 rounded-full bg-lobby-card border border-lobby-border text-xs text-text-secondary hover:text-text-primary hover:border-neon-purple/40 transition-colors"
              >
                {scenario.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}
