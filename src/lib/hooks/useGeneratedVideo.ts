"use client";

import { useState, useEffect, useRef } from "react";

interface UseGeneratedVideoResult {
  videoUrl: string | null;
  status: "idle" | "checking" | "generating" | "completed" | "error";
}

// Module-level cache
const videoCache = new Map<string, string>();

export function useGeneratedVideo(gameId: string): UseGeneratedVideoResult {
  const [videoUrl, setVideoUrl] = useState<string | null>(
    videoCache.get(gameId) ?? null
  );
  const [status, setStatus] = useState<UseGeneratedVideoResult["status"]>(
    videoCache.has(gameId) ? "completed" : "idle"
  );
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Already initialized from cache via useState
    if (videoCache.has(gameId)) return;

    let cancelled = false;

    async function checkStatus() {
      setStatus("checking");
      try {
        const res = await fetch(`/api/generate-video?gameId=${gameId}`);
        const data = await res.json();

        if (cancelled) return;

        if (data.status === "completed" && data.url) {
          videoCache.set(gameId, data.url);
          setVideoUrl(data.url);
          setStatus("completed");
          return;
        }

        if (data.status === "generating") {
          setStatus("generating");
          // Start polling
          pollRef.current = setInterval(async () => {
            try {
              const pollRes = await fetch(`/api/generate-video?gameId=${gameId}`);
              const pollData = await pollRes.json();
              if (pollData.status === "completed" && pollData.url) {
                videoCache.set(gameId, pollData.url);
                setVideoUrl(pollData.url);
                setStatus("completed");
                if (pollRef.current) clearInterval(pollRef.current);
              }
            } catch {
              // Keep polling
            }
          }, 5000);
        } else {
          setStatus("idle");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    checkStatus();

    return () => {
      cancelled = true;
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [gameId]);

  return { videoUrl, status };
}
