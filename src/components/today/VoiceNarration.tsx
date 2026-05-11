"use client";

import AiBadge from "@/components/layout/AiBadge";

export default function VoiceNarration() {
  return (
    <div className="px-4 sm:px-6">
      <div className="flex items-center gap-3 py-2">
        <AiBadge tool="ElevenLabs" label="Narrated by ElevenLabs — hover any game card" />
        <span className="text-xs text-text-muted">
          Voice descriptions play after 0.8s hover
        </span>
      </div>
    </div>
  );
}
