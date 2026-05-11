"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ConceptSection from "./ConceptSection";

interface Moment {
  id: string;
  time: string;
  label: string;
  device: string;
  deviceIcon: string;
  title: string;
  body: string;
  detail: string;
  gradientFrom: string;
  gradientTo: string;
}

const moments: Moment[] = [
  {
    id: "commute",
    time: "7:30 AM",
    label: "Commute",
    device: "Watch",
    deviceIcon: "⌚",
    title: "Jackpot Alert",
    body: "Mega Moolah jackpot at $14.3M — up $200K overnight.",
    detail: "Tap to set alert at $15M. Your agent is monitoring 3 progressive jackpots across your preferred providers.",
    gradientFrom: "from-blue-950",
    gradientTo: "to-indigo-900",
  },
  {
    id: "lunch",
    time: "12:15 PM",
    label: "Lunch Break",
    device: "Phone",
    deviceIcon: "📱",
    title: "Hot Game Detected",
    body: "Gates of Olympus is warm — 3 bonuses in 20 min.",
    detail: "15-min session preloaded with your $20 limit. Your lunch break pattern suggests 12:15-12:30 is your sweet spot. Session auto-closes at 12:30.",
    gradientFrom: "from-amber-950",
    gradientTo: "to-orange-900",
  },
  {
    id: "afternoon",
    time: "3:45 PM",
    label: "Afternoon Lull",
    device: "Desktop Widget",
    deviceIcon: "🖥️",
    title: "Live Crash Feed",
    body: "Aviator running hot — 4.2x avg this hour.",
    detail: "Live multiplier stream embedded in your desktop widget. One-click to join the next round. Your historical avg cash-out: 2.8x.",
    gradientFrom: "from-slate-900",
    gradientTo: "to-gray-800",
  },
  {
    id: "evening",
    time: "7:00 PM",
    label: "Wind-Down",
    device: "TV Display",
    deviceIcon: "📺",
    title: "Weekly Performance",
    body: "+$34 this week. Friday ritual ready.",
    detail: "Your ambient TV display shows a calm performance visualization. Friday evening sessions queued: Starburst (relaxing) → Lightning Roulette (social). Budget pre-set at $40.",
    gradientFrom: "from-purple-950",
    gradientTo: "to-violet-900",
  },
  {
    id: "sleep",
    time: "10:30 PM",
    label: "Before Sleep",
    device: "Lock Screen",
    deviceIcon: "🔒",
    title: "Sleep Mode Active",
    body: "Your agent ran 12 idle spins: net +$8.40.",
    detail: "Highlights saved for morning review. No notifications until 7 AM. Your agent operated within conservative parameters — 0 rule violations.",
    gradientFrom: "from-gray-950",
    gradientTo: "to-slate-950",
  },
];

// Pre-computed star positions
const stars = Array.from({ length: 15 }, (_, i) => ({
  top: (i * 17 + 7) % 90,
  left: (i * 23 + 11) % 95,
  dur: 2.5 + (i % 5) * 0.5,
  del: (i % 7) * 0.3,
}));

export default function AmbientGaming() {
  const [activeMoment, setActiveMoment] = useState<string | null>(null);

  return (
    <ConceptSection
      title="Ambient Gaming"
      subtitle="The app you open is dead. Your AI OS knows your patterns and surfaces contextual micro-sessions across every device, woven into daily life."
      timeline="3-7 years"
      techBadge="Predictive AI + Cross-Device Context"
    >
      {/* Day timeline */}
      <div className="relative">
        {/* Gradient background representing time of day */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden -z-10">
          <div className="h-full bg-gradient-to-r from-blue-950 via-amber-950 via-60% to-gray-950 opacity-20" />
        </div>

        {/* Star particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
          {stars.map((s, i) => (
            <motion.div
              key={`star-${i}`}
              className="absolute w-px h-px bg-white/40 rounded-full"
              style={{ top: `${s.top}%`, left: `${s.left}%` }}
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{ repeat: Infinity, duration: s.dur, delay: s.del }}
            />
          ))}
        </div>

        {/* Time labels */}
        <div className="flex justify-between px-6 pt-4 pb-2">
          <span className="text-[10px] text-text-muted font-mono">7 AM</span>
          <span className="text-[10px] text-text-muted font-mono">12 PM</span>
          <span className="text-[10px] text-text-muted font-mono">5 PM</span>
          <span className="text-[10px] text-text-muted font-mono">11 PM</span>
        </div>

        {/* Timeline line */}
        <div className="relative mx-6 mb-4">
          <div className="h-0.5 bg-gradient-to-r from-blue-500/30 via-amber-500/30 to-purple-500/30 rounded-full" />

          {/* Moment dots */}
          <div className="absolute -top-1.5 left-0 right-0 flex justify-between px-[2%]">
            {moments.map((moment, i) => (
              <button
                key={moment.id}
                onClick={() =>
                  setActiveMoment(activeMoment === moment.id ? null : moment.id)
                }
                className="group relative"
                style={{ left: `${i * 2}%` }}
              >
                <motion.div
                  className={`w-4 h-4 rounded-full transition-colors ${
                    activeMoment === moment.id
                      ? "bg-neon-purple ring-4 ring-neon-purple/20"
                      : "bg-lobby-border group-hover:bg-neon-purple/50"
                  }`}
                  whileHover={{ scale: 1.3 }}
                />
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">
                  {moment.time}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Moment cards */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 px-4 pb-4 pt-4">
          {moments.map((moment) => (
            <motion.button
              key={moment.id}
              onClick={() =>
                setActiveMoment(activeMoment === moment.id ? null : moment.id)
              }
              className={`text-left p-4 rounded-xl border transition-all ${
                activeMoment === moment.id
                  ? "border-neon-purple/40 bg-neon-purple/5"
                  : "border-lobby-border bg-lobby-card hover:border-lobby-border/80"
              }`}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm">{moment.deviceIcon}</span>
                <span className="text-[10px] text-text-muted font-mono">{moment.time}</span>
              </div>
              <p className="text-xs font-bold text-text-primary mb-0.5">{moment.title}</p>
              <p className="text-[11px] text-text-secondary leading-snug">{moment.body}</p>
              <div className="mt-2 flex items-center gap-1">
                <span className="text-[9px] text-text-muted">{moment.device}</span>
                <span className="text-[9px] text-text-muted">•</span>
                <span className="text-[9px] text-text-muted">{moment.label}</span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Expanded detail */}
        <AnimatePresence>
          {activeMoment && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              {(() => {
                const moment = moments.find((m) => m.id === activeMoment);
                if (!moment) return null;
                return (
                  <div className={`mx-4 mb-4 p-5 rounded-xl bg-gradient-to-br ${moment.gradientFrom} ${moment.gradientTo} border border-white/5`}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{moment.deviceIcon}</span>
                      <div>
                        <p className="text-sm font-bold text-white">{moment.title}</p>
                        <p className="text-xs text-white/60">{moment.device} — {moment.time}</p>
                      </div>
                    </div>
                    <p className="text-sm text-white/80 leading-relaxed">{moment.detail}</p>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 p-4 rounded-xl bg-lobby-card border border-lobby-border">
        <p className="text-sm text-text-secondary">
          <span className="text-text-primary font-medium">The paradigm: </span>
          The casino doesn&apos;t wait for you to open an app. Your AI OS understands your rhythms — when you play, what you prefer, how much you spend — and surfaces the right moment on the right device. Gaming becomes ambient, contextual, and seamlessly integrated into daily life.
        </p>
      </div>
    </ConceptSection>
  );
}
