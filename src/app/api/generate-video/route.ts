import { NextRequest, NextResponse } from "next/server";
import { getGoogleAI } from "@/lib/google-ai";
import { getGameById } from "@/data/games";
import { GameCategory } from "@/lib/types";
import fs from "fs/promises";
import path from "path";

const CACHE_DIR = path.join(process.cwd(), "public/generated/video");

// In-memory tracking of active operations
const activeOperations = new Map<string, { name: string; status: string }>();

function getVideoPrompt(category: GameCategory, gameName: string): string {
  const prompts: Record<string, string> = {
    slots: `Cinematic casino slot game preview for "${gameName}". Camera slowly pushes in on spinning reels with glowing symbols. Symbols cascade and explode with particle effects. Dramatic neon lighting with purple and gold accents. Dark background, premium quality.`,
    crash: `Dramatic crash game preview for "${gameName}". A glowing rocket launches upward through a starfield, leaving a bright neon trail. Camera follows the rocket as multiplier numbers flash. Tense, exciting atmosphere with space background.`,
    gameshow: `Exciting game show preview for "${gameName}". A colorful spinning wheel in a bright TV studio. Camera sweeps across the stage with flashing lights and confetti. Fun, energetic atmosphere with vibrant colors.`,
    live: `Elegant live casino preview for "${gameName}". A premium casino table with cinematic camera movement. Smooth pan across the table showing chips and cards. Warm golden lighting, luxury atmosphere, bokeh background.`,
    instant: `Modern instant game preview for "${gameName}". A grid of tiles illuminating in sequence with glowing neon effects. Clean geometric animations, each tile revealing prizes. Sleek dark background with blue and purple neon.`,
    table: `Premium table game preview for "${gameName}". Overhead cinematic shot of an elegant casino table. Cards being dealt in slow motion, chips stacking. Dramatic spotlight, dark velvet background.`,
    jackpot: `Luxurious jackpot game preview for "${gameName}". Gold coins cascading and overflowing. A progressive jackpot counter climbing rapidly. Camera orbits through a shower of golden particles. Dramatic, triumphant atmosphere.`,
  };
  return prompts[category] || prompts.slots;
}

export async function POST(req: NextRequest) {
  try {
    const { gameId } = await req.json();
    if (!gameId) {
      return NextResponse.json({ error: "gameId is required" }, { status: 400 });
    }

    const game = getGameById(gameId);
    if (!game) {
      return NextResponse.json({ error: "Game not found" }, { status: 404 });
    }

    // Check filesystem cache
    const cachedPath = path.join(CACHE_DIR, `${gameId}.mp4`);
    try {
      await fs.access(cachedPath);
      return NextResponse.json({
        url: `/generated/video/${gameId}.mp4`,
        status: "completed",
        cached: true,
      });
    } catch {
      // Not cached
    }

    // Check if already generating
    if (activeOperations.has(gameId)) {
      const op = activeOperations.get(gameId)!;
      return NextResponse.json({ status: op.status, operationName: op.name });
    }

    let ai;
    try {
      ai = getGoogleAI();
    } catch {
      return NextResponse.json({ url: null, error: "API key not configured" });
    }

    const prompt = getVideoPrompt(game.category, game.name);

    // Start async video generation
    const operation = await ai.models.generateVideos({
      model: "veo-3.1-generate-preview",
      source: { prompt },
      config: {
        numberOfVideos: 1,
        durationSeconds: 6,
      },
    });

    if (operation.name) {
      activeOperations.set(gameId, { name: operation.name, status: "generating" });
    }

    // Poll in background (fire and forget)
    pollOperation(ai, gameId, operation).catch(console.error);

    return NextResponse.json({
      status: "generating",
      operationName: operation.name,
    });
  } catch (error) {
    console.error("Generate video error:", error);
    return NextResponse.json({ url: null, error: "Generation failed" });
  }
}

export async function GET(req: NextRequest) {
  const gameId = req.nextUrl.searchParams.get("gameId");
  if (!gameId) {
    return NextResponse.json({ error: "gameId is required" }, { status: 400 });
  }

  // Check if cached
  const cachedPath = path.join(CACHE_DIR, `${gameId}.mp4`);
  try {
    await fs.access(cachedPath);
    return NextResponse.json({
      url: `/generated/video/${gameId}.mp4`,
      status: "completed",
    });
  } catch {
    // Not cached
  }

  // Check active operation
  const op = activeOperations.get(gameId);
  if (op) {
    return NextResponse.json({ status: op.status });
  }

  return NextResponse.json({ status: "not_started" });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function pollOperation(ai: any, gameId: string, operation: any) {
  let current = operation;
  const maxAttempts = 60; // 5 minutes max

  for (let i = 0; i < maxAttempts; i++) {
    if (current.done) break;
    await new Promise((resolve) => setTimeout(resolve, 5000));

    try {
      current = await ai.operations.getVideosOperation({ operation: current });
    } catch (err) {
      console.error(`Poll error for ${gameId}:`, err);
      activeOperations.delete(gameId);
      return;
    }
  }

  if (current.done && current.response?.generatedVideos?.[0]?.video) {
    const video = current.response.generatedVideos[0].video;
    try {
      await fs.mkdir(CACHE_DIR, { recursive: true });
      if (video.videoBytes) {
        const buffer = Buffer.from(video.videoBytes, "base64");
        await fs.writeFile(path.join(CACHE_DIR, `${gameId}.mp4`), buffer);
      } else if (video.uri) {
        // Download from URI
        const res = await fetch(video.uri);
        const arrayBuffer = await res.arrayBuffer();
        await fs.writeFile(
          path.join(CACHE_DIR, `${gameId}.mp4`),
          Buffer.from(arrayBuffer)
        );
      }
    } catch (err) {
      console.error(`Save video error for ${gameId}:`, err);
    }
  }

  activeOperations.delete(gameId);
}
