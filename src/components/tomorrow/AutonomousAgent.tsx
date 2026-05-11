"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ConceptSection from "./ConceptSection";

type RiskLevel = "conservative" | "balanced" | "aggressive";

interface LogEntry {
  time: string;
  icon: string;
  text: string;
  type: "info" | "action" | "win" | "loss" | "system";
}

const riskConfigs: { id: RiskLevel; label: string; description: string; color: string }[] = [
  { id: "conservative", label: "Conservative", description: "Low volatility, steady returns", color: "bg-accent-green" },
  { id: "balanced", label: "Balanced", description: "Mixed volatility, moderate risk", color: "bg-casino-gold" },
  { id: "aggressive", label: "Aggressive", description: "High volatility, max upside", color: "bg-accent-red" },
];

const categoryChips = ["Slots", "Crash", "Live", "Table", "Instant"];

const scriptedLog: LogEntry[] = [
  { time: "0:00", icon: "🔍", text: "Analyzing game catalog against strategy parameters...", type: "info" },
  { time: "0:02", icon: "📊", text: "Identified 8 games matching risk profile. Filtering by RTP > 96%...", type: "info" },
  { time: "0:04", icon: "🎯", text: "Selected Gates of Olympus (96.5% RTP, high vol). Opening session.", type: "action" },
  { time: "0:08", icon: "🎰", text: "Spin #1-5 — $2.00/spin. No bonus. Adjusting bet sizing.", type: "action" },
  { time: "0:15", icon: "⚡", text: "Spin #12 — Bonus triggered! Free spins round active.", type: "win" },
  { time: "0:22", icon: "💰", text: "Bonus complete: +$34.80 (17.4x). Running total: +$12.80", type: "win" },
  { time: "0:30", icon: "📉", text: "Spin #18-24 — Dry spell. Variance within expected range.", type: "loss" },
  { time: "0:38", icon: "🔄", text: "Switching to Starburst (96.09% RTP, low vol) for variance reduction.", type: "action" },
  { time: "0:45", icon: "🎰", text: "Starburst spins #1-15 — Steady returns, expanding wilds hit 3x.", type: "action" },
  { time: "0:52", icon: "✅", text: "Session limit approaching. Completing final spins...", type: "system" },
  { time: "1:00", icon: "🏁", text: "Session complete. Generating performance report.", type: "system" },
];

interface SummaryData {
  totalWagered: string;
  netResult: string;
  netPositive: boolean;
  biggestWin: string;
  totalSpins: number;
  gamesPlayed: number;
  riskAdherence: number;
}

const summaryData: SummaryData = {
  totalWagered: "$48.00",
  netResult: "+$14.60",
  netPositive: true,
  biggestWin: "$34.80",
  totalSpins: 39,
  gamesPlayed: 2,
  riskAdherence: 94,
};

export default function AutonomousAgent() {
  const [budget, setBudget] = useState(50);
  const [riskLevel, setRiskLevel] = useState<RiskLevel>("balanced");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["Slots"]);
  const [isDeployed, setIsDeployed] = useState(false);
  const [logEntries, setLogEntries] = useState<LogEntry[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  useEffect(() => {
    if (!isDeployed) return;
    if (logEntries.length >= scriptedLog.length) {
      const timer = setTimeout(() => setShowSummary(true), 800);
      return () => clearTimeout(timer);
    }

    const delay = logEntries.length === 0 ? 600 : 900 + Math.random() * 600;
    const timer = setTimeout(() => {
      setLogEntries((prev) => [...prev, scriptedLog[prev.length]]);
    }, delay);

    return () => clearTimeout(timer);
  }, [isDeployed, logEntries]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [logEntries]);

  const handleReset = () => {
    setIsDeployed(false);
    setLogEntries([]);
    setShowSummary(false);
  };

  return (
    <ConceptSection
      title="Autonomous Agent Play"
      subtitle="You set the strategy. Your AI agent plays. You get highlights. The question: is gambling entertainment the action, or the outcome?"
      timeline="3-7 years"
      techBadge="Personal AI Agent + Strategy Engine"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Strategy Config */}
        <div className="rounded-2xl border border-lobby-border bg-lobby-card p-6 space-y-6">
          <h3 className="text-lg font-heading font-bold text-text-primary">Strategy Config</h3>

          {/* Budget slider */}
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-text-secondary">Session Budget</span>
              <span className="text-text-primary font-bold">${budget}</span>
            </div>
            <input
              type="range"
              min={10}
              max={500}
              step={10}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              disabled={isDeployed}
              className="w-full accent-neon-purple"
            />
            <div className="flex justify-between text-[10px] text-text-muted mt-1">
              <span>$10</span>
              <span>$500</span>
            </div>
          </div>

          {/* Risk level */}
          <div>
            <p className="text-sm text-text-secondary mb-2">Risk Level</p>
            <div className="grid grid-cols-3 gap-2">
              {riskConfigs.map((risk) => (
                <button
                  key={risk.id}
                  onClick={() => !isDeployed && setRiskLevel(risk.id)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    riskLevel === risk.id
                      ? "border-neon-purple/50 bg-neon-purple/10"
                      : "border-lobby-border bg-lobby-surface hover:border-lobby-border/80"
                  } ${isDeployed ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <div className={`w-2 h-2 rounded-full ${risk.color} mx-auto mb-1.5`} />
                  <p className="text-xs font-medium text-text-primary">{risk.label}</p>
                  <p className="text-[10px] text-text-muted mt-0.5">{risk.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Category chips */}
          <div>
            <p className="text-sm text-text-secondary mb-2">Game Categories</p>
            <div className="flex flex-wrap gap-2">
              {categoryChips.map((cat) => (
                <button
                  key={cat}
                  onClick={() => !isDeployed && toggleCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedCategories.includes(cat)
                      ? "bg-neon-purple text-white"
                      : "bg-lobby-surface border border-lobby-border text-text-secondary hover:text-text-primary"
                  } ${isDeployed ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Session rules */}
          <div className="p-3 rounded-xl bg-lobby-surface border border-lobby-border">
            <p className="text-xs font-medium text-text-primary mb-1.5">Session Rules</p>
            <div className="space-y-1 text-[11px] text-text-muted">
              <p>• Stop on 3x win or budget depleted</p>
              <p>• Max 50 spins per game</p>
              <p>• Switch games after 5 consecutive losses</p>
            </div>
          </div>

          {/* Deploy button */}
          {!isDeployed ? (
            <motion.button
              onClick={() => setIsDeployed(true)}
              disabled={selectedCategories.length === 0}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-purple to-indigo-600 text-white font-bold text-sm hover:opacity-90 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
              whileTap={{ scale: 0.98 }}
            >
              Deploy Agent
            </motion.button>
          ) : (
            <button
              onClick={handleReset}
              className="w-full py-3 rounded-xl border border-lobby-border text-text-secondary text-sm hover:text-text-primary transition-colors"
            >
              Reset
            </button>
          )}
        </div>

        {/* Right: Agent Activity Feed */}
        <div className="rounded-2xl border border-lobby-border bg-lobby-card overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-lobby-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isDeployed ? "bg-accent-green" : "bg-text-muted"}`} />
              <h3 className="text-lg font-heading font-bold text-text-primary">Agent Activity</h3>
            </div>
            {isDeployed && !showSummary && (
              <motion.span
                className="text-xs text-accent-green"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                Running...
              </motion.span>
            )}
          </div>

          <div ref={logRef} className="flex-1 min-h-[400px] max-h-[500px] overflow-y-auto p-4">
            {!isDeployed && (
              <div className="h-full flex flex-col items-center justify-center text-center px-4">
                <div className="w-16 h-16 rounded-full bg-neon-purple/10 flex items-center justify-center mb-4">
                  <span className="text-2xl">🤖</span>
                </div>
                <p className="text-sm text-text-muted">
                  Configure your strategy and deploy the agent to watch it play
                </p>
              </div>
            )}

            <div className="space-y-2">
              {logEntries.map((entry, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex gap-3 p-2.5 rounded-lg text-sm ${
                    entry.type === "win"
                      ? "bg-accent-green/5"
                      : entry.type === "loss"
                      ? "bg-accent-red/5"
                      : entry.type === "system"
                      ? "bg-neon-purple/5"
                      : "bg-transparent"
                  }`}
                >
                  <span className="shrink-0">{entry.icon}</span>
                  <div className="min-w-0">
                    <span className="text-text-muted text-[10px] font-mono mr-2">{entry.time}</span>
                    <span className={`text-xs ${
                      entry.type === "win"
                        ? "text-accent-green"
                        : entry.type === "loss"
                        ? "text-accent-red"
                        : "text-text-secondary"
                    }`}>
                      {entry.text}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary card */}
            <AnimatePresence>
              {showSummary && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-5 rounded-xl bg-gradient-to-br from-neon-purple/10 to-casino-gold/5 border border-neon-purple/20 backdrop-blur-sm"
                >
                  <h4 className="text-sm font-bold text-text-primary mb-3">Session Summary</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[10px] text-text-muted">Total Wagered</p>
                      <p className="text-sm font-bold text-text-primary">{summaryData.totalWagered}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted">Net Result</p>
                      <p className={`text-sm font-bold ${summaryData.netPositive ? "text-accent-green" : "text-accent-red"}`}>
                        {summaryData.netResult}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted">Biggest Win</p>
                      <p className="text-sm font-bold text-casino-gold">{summaryData.biggestWin}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted">Total Spins</p>
                      <p className="text-sm font-bold text-text-primary">{summaryData.totalSpins}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted">Games Played</p>
                      <p className="text-sm font-bold text-text-primary">{summaryData.gamesPlayed}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted">Risk Adherence</p>
                      <p className="text-sm font-bold text-accent-green">{summaryData.riskAdherence}%</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 rounded-xl bg-lobby-card border border-lobby-border">
        <p className="text-sm text-text-secondary">
          <span className="text-text-primary font-medium">The question: </span>
          If an AI agent handles the mechanics, what role does the player serve? Strategist? Spectator? This challenges the fundamental assumption that gambling entertainment comes from pressing the button — maybe it comes from the outcome, the narrative, the strategy.
        </p>
      </div>
    </ConceptSection>
  );
}
