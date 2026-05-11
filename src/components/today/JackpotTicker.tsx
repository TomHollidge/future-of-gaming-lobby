"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { JACKPOTS } from "@/lib/constants";

function formatCurrency(amount: number): string {
  return "£" + amount.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function JackpotCounter({
  label,
  base,
  rate,
}: {
  label: string;
  base: number;
  rate: number;
}) {
  const [value, setValue] = useState(base);
  const startTimeRef = useRef(0);

  useEffect(() => {
    startTimeRef.current = Date.now();
    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      const increment = rate * elapsed + Math.random() * 0.5;
      setValue(base + increment);
    }, 100);
    return () => clearInterval(interval);
  }, [base, rate]);

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-[10px] sm:text-xs uppercase tracking-wider text-text-muted">
        {label}
      </span>
      <span className="text-lg sm:text-2xl font-bold font-mono neon-text-gold text-casino-gold animate-jackpot-pulse">
        {formatCurrency(value)}
      </span>
    </div>
  );
}

export default function JackpotTicker() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-center gap-6 sm:gap-12 py-4 px-4 bg-gradient-to-r from-transparent via-lobby-surface to-transparent border-y border-lobby-border"
    >
      {/* LIVE indicator */}
      <div className="flex items-center gap-1.5 self-center">
        <div className="relative">
          <div className="w-2 h-2 rounded-full bg-accent-red" />
          <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent-red animate-ping" />
        </div>
        <span className="text-[10px] font-bold text-accent-red uppercase tracking-wider">Live</span>
      </div>

      {Object.values(JACKPOTS).map((jp) => (
        <JackpotCounter
          key={jp.label}
          label={jp.label}
          base={jp.base}
          rate={jp.rate}
        />
      ))}
    </motion.div>
  );
}
