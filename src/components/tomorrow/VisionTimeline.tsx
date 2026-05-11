"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    period: "Now",
    label: "AI-Generated Assets",
    description: "Thumbnails, banners, video previews, music",
    color: "bg-accent-green",
    active: true,
  },
  {
    period: "Now",
    label: "Voice Narration",
    description: "ElevenLabs real-time TTS for game descriptions",
    color: "bg-accent-green",
    active: true,
  },
  {
    period: "6 months",
    label: "AI Personalization",
    description: "Gemini-powered lobby rearrangement",
    color: "bg-neon-purple",
    active: true,
  },
  {
    period: "6-12 months",
    label: "TikTok Discovery",
    description: "Swipeable full-screen game previews",
    color: "bg-neon-purple",
  },
  {
    period: "6-18 months",
    label: "AI Concierge",
    description: "Conversational game assistant",
    color: "bg-neon-purple",
  },
  {
    period: "2-4 years",
    label: "Immersive 3D Lobby",
    description: "Procedurally generated casino worlds",
    color: "bg-casino-gold",
  },
  {
    period: "3-5 years",
    label: "Casino-as-Protocol",
    description: "AI OS renders the casino, not the operator",
    color: "bg-accent-red",
  },
  {
    period: "3-7 years",
    label: "Ambient Gaming",
    description: "Contextual micro-sessions across every device",
    color: "bg-accent-red",
  },
  {
    period: "3-7 years",
    label: "Autonomous Agents",
    description: "AI plays on your behalf within your strategy",
    color: "bg-accent-red",
  },
  {
    period: "5-10 years",
    label: "Game Synthesis",
    description: "AI generates new games in real time",
    color: "bg-accent-red",
  },
];

export default function VisionTimeline() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary mb-3">
          The Roadmap
        </h2>
        <p className="text-text-secondary max-w-md mx-auto">
          From today&apos;s production-ready tools to tomorrow&apos;s fully
          AI-native experiences
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-5xl mx-auto overflow-x-auto swimlane-scroll pb-4">
        <div className="relative min-w-[1000px] px-8">
          {/* Line */}
          <div className="absolute top-6 left-8 right-8 h-0.5 bg-lobby-border" />

          <div className="relative flex justify-between">
            {milestones.map((milestone, i) => (
              <motion.div
                key={milestone.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center w-20"
              >
                {/* Dot */}
                <div
                  className={`w-3 h-3 rounded-full ${milestone.color} relative z-10 ${
                    milestone.active ? "ring-4 ring-current/20" : ""
                  }`}
                />

                {/* Content */}
                <div className="mt-4 text-center">
                  <span className="text-[10px] uppercase tracking-wider text-text-muted block mb-1">
                    {milestone.period}
                  </span>
                  <p className="text-xs font-bold text-text-primary leading-tight">
                    {milestone.label}
                  </p>
                  <p className="text-[10px] text-text-muted mt-1 leading-tight">
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
