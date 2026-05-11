"use client";

import { recentWins } from "@/data/games";

export default function RecentWinsFeed() {
  const doubled = [...recentWins, ...recentWins];

  return (
    <section className="overflow-hidden py-4 bg-lobby-surface/50 border-y border-lobby-border">
      <div className="animate-marquee flex gap-8 whitespace-nowrap">
        {doubled.map((win, i) => (
          <span key={i} className="flex items-center gap-2 text-sm">
            <span className="relative w-2 h-2 flex-shrink-0">
              <span className="absolute inset-0 w-2 h-2 rounded-full bg-accent-green animate-pulse" />
              <span className="w-2 h-2 rounded-full bg-accent-green block" />
            </span>
            <span className="text-accent-green font-bold">
              £{win.amount.toLocaleString()}
            </span>
            <span className="text-text-secondary">{win.player}</span>
            <span className="text-text-muted">won on</span>
            <span className="text-text-primary font-medium">{win.game}</span>
            <span className="text-text-muted">•</span>
            <span className="text-text-muted">{win.timestamp}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
