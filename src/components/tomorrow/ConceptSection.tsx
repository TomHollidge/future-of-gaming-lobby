"use client";

import { motion } from "framer-motion";
import AiBadge from "@/components/layout/AiBadge";

interface ConceptSectionProps {
  title: string;
  subtitle: string;
  timeline: string;
  techBadge?: string;
  children: React.ReactNode;
  className?: string;
}

export default function ConceptSection({
  title,
  subtitle,
  timeline,
  techBadge,
  children,
  className = "",
}: ConceptSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-20 ${className}`}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-center max-w-2xl mb-10"
      >
        <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-casino-gold/10 border border-casino-gold/30 text-casino-gold text-xs font-medium">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1" fill="none" />
            <path d="M6 3v3l2 1" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
          </svg>
          {timeline}
        </div>
        <h2 className="text-3xl sm:text-4xl font-heading font-bold text-text-primary mb-3">
          {title}
        </h2>
        <p className="text-text-secondary">{subtitle}</p>
        {techBadge && (
          <div className="mt-3">
            <AiBadge tool={techBadge} />
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="w-full max-w-5xl"
      >
        {children}
      </motion.div>
    </motion.section>
  );
}
