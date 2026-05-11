"use client";

import { useState, useEffect } from "react";

interface UseGeneratedImageResult {
  imageUrl: string | null;
  isGenerating: boolean;
  error: string | null;
}

// Module-level cache to prevent duplicate requests across mounts
const imageCache = new Map<string, string>();
const pendingRequests = new Map<string, Promise<string | null>>();

export function useGeneratedImage(gameId: string): UseGeneratedImageResult {
  const [imageUrl, setImageUrl] = useState<string | null>(
    imageCache.get(gameId) ?? null
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Already have it cached
    if (imageCache.has(gameId)) {
      setImageUrl(imageCache.get(gameId)!);
      return;
    }

    let cancelled = false;

    async function generate() {
      setIsGenerating(true);
      setError(null);

      try {
        // Deduplicate in-flight requests
        let request = pendingRequests.get(gameId);
        if (!request) {
          request = fetch("/api/generate-image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ gameId }),
          }).then(async (res) => {
            const data = await res.json();
            return data.url as string | null;
          });
          pendingRequests.set(gameId, request);
        }

        const url = await request;
        pendingRequests.delete(gameId);

        if (cancelled) return;

        if (url) {
          imageCache.set(gameId, url);
          setImageUrl(url);
        } else {
          setError("No image generated");
        }
      } catch (err) {
        pendingRequests.delete(gameId);
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Generation failed");
        }
      } finally {
        if (!cancelled) {
          setIsGenerating(false);
        }
      }
    }

    generate();

    return () => {
      cancelled = true;
    };
  }, [gameId]);

  return { imageUrl, isGenerating, error };
}
