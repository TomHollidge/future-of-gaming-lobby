import { NextRequest, NextResponse } from "next/server";
import { getGoogleAI } from "@/lib/google-ai";
import { getGameById } from "@/data/games";
import { GameCategory } from "@/lib/types";
import fs from "fs/promises";
import path from "path";

const CACHE_DIR = path.join(process.cwd(), "public/generated/images");

function getCategoryPrompt(category: GameCategory, gameName: string): string {
  const prompts: Record<string, string> = {
    slots: `A vibrant casino slot game thumbnail for "${gameName}". Spinning reels with glowing symbols, dramatic neon lighting, dark background with colorful particle effects. Premium digital art style, 16:9 aspect ratio.`,
    crash: `A thrilling crash game thumbnail for "${gameName}". A rocket ascending through space with a glowing neon trail, stars and nebula in the background, tension-filled atmosphere. Dark space background with vibrant neon accents. Premium digital art, 16:9.`,
    gameshow: `A colorful live game show thumbnail for "${gameName}". A bright studio stage with a large spinning wheel, colorful stage lights, confetti, and an exciting entertainment atmosphere. Premium digital art, 16:9.`,
    live: `An elegant live casino thumbnail for "${gameName}". A premium dealer table with cinematic lighting, golden accents, bokeh background, luxury casino atmosphere. Dark moody tones with gold highlights. Premium digital art, 16:9.`,
    instant: `A modern instant win game thumbnail for "${gameName}". Clean geometric design with a grid or cascade layout, glowing tiles, neon blue and purple accents on dark background. Sleek and minimal. Premium digital art, 16:9.`,
    table: `A premium table game thumbnail for "${gameName}". Overhead view of an elegant casino table with premium chips and cards, dramatic spotlight, dark velvet background with gold trim. Premium digital art, 16:9.`,
    jackpot: `A luxurious jackpot game thumbnail for "${gameName}". Overflowing gold coins, glowing progressive jackpot counter, dramatic lighting, premium casino atmosphere. Dark background with golden glow. Premium digital art, 16:9.`,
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
    const cachedPath = path.join(CACHE_DIR, `${gameId}.png`);
    try {
      await fs.access(cachedPath);
      return NextResponse.json({ url: `/generated/images/${gameId}.png`, cached: true });
    } catch {
      // Not cached, generate
    }

    let ai;
    try {
      ai = getGoogleAI();
    } catch {
      return NextResponse.json({ url: null, error: "API key not configured" });
    }

    const prompt = getCategoryPrompt(game.category, game.name);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: prompt,
      config: {
        responseModalities: ["TEXT", "IMAGE"],
      },
    });

    // Extract image from response parts
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) {
      return NextResponse.json({ url: null, error: "No response parts" });
    }

    for (const part of parts) {
      if (part.inlineData?.mimeType?.startsWith("image/")) {
        const imageData = part.inlineData.data;
        if (imageData) {
          // Ensure cache directory exists
          await fs.mkdir(CACHE_DIR, { recursive: true });
          // Write to filesystem cache
          const buffer = Buffer.from(imageData, "base64");
          await fs.writeFile(cachedPath, buffer);
          return NextResponse.json({ url: `/generated/images/${gameId}.png`, cached: false });
        }
      }
    }

    return NextResponse.json({ url: null, error: "No image in response" });
  } catch (error) {
    console.error("Generate image error:", error);
    return NextResponse.json({ url: null, error: "Generation failed" });
  }
}
