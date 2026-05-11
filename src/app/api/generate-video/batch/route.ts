import { NextResponse } from "next/server";
import { games } from "@/data/games";
import fs from "fs/promises";
import path from "path";

const CACHE_DIR = path.join(process.cwd(), "public/generated/video");

export async function POST() {
  const results: Record<string, string> = {};

  for (const game of games) {
    // Check if already cached
    const cachedPath = path.join(CACHE_DIR, `${game.id}.mp4`);
    try {
      await fs.access(cachedPath);
      results[game.id] = "cached";
      continue;
    } catch {
      // Not cached, start generation
    }

    try {
      // Fire off generation request (non-blocking per game)
      await fetch(
        new URL("/api/generate-video", process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ gameId: game.id }),
        }
      );
      results[game.id] = "started";
    } catch {
      results[game.id] = "error";
    }
  }

  return NextResponse.json({ results, totalGames: games.length });
}

export async function GET() {
  const statuses: Record<string, { status: string; url?: string }> = {};

  for (const game of games) {
    const cachedPath = path.join(CACHE_DIR, `${game.id}.mp4`);
    try {
      await fs.access(cachedPath);
      statuses[game.id] = {
        status: "completed",
        url: `/generated/video/${game.id}.mp4`,
      };
    } catch {
      statuses[game.id] = { status: "pending" };
    }
  }

  return NextResponse.json({ statuses });
}
