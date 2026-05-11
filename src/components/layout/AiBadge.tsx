"use client";

import { motion } from "framer-motion";

interface AiBadgeProps {
  tool: string;
  label?: string;
  className?: string;
}

export default function AiBadge({ tool, label, className = "" }: AiBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-neon-purple/15 text-neon-purple border border-neon-purple/30 ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-neon-purple animate-pulse" />
      {label || `Powered by ${tool}`}
    </motion.div>
  );
}
