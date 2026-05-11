import { NextRequest, NextResponse } from "next/server";
import { getGoogleAI } from "@/lib/google-ai";
import fs from "fs/promises";
import path from "path";

const CACHE_DIR = path.join(process.cwd(), "public/generated/audio");

type MusicTheme = "lobby-ambient" | "high-energy" | "elegant-live" | "crash-tension" | "gameshow-fun";

const themePrompts: Record<MusicTheme, string> = {
  "lobby-ambient":
    "Create a smooth, atmospheric electronic lounge track. Soft synth pads, gentle bass, subtle percussive elements. Premium casino lobby ambiance — sophisticated, relaxing, and modern. 120 BPM.",
  "high-energy":
    "Create an energetic, exciting electronic dance track. Driving beats, pulsing synths, building tension and drops. Perfect for a high-stakes casino gaming session. 140 BPM.",
  "elegant-live":
    "Create an elegant, jazzy lounge track. Soft piano, brushed drums, warm bass, and subtle strings. Sophisticated live casino atmosphere — like a premium Monte Carlo establishment. 95 BPM.",
  "crash-tension":
    "Create a tense, building electronic track. Starting minimal and gradually escalating with rising synths, faster percussion, and increasing intensity. The feel of a rocket ascending. 130 BPM.",
  "gameshow-fun":
    "Create a fun, upbeat game show theme. Bright brass hits, playful percussion, catchy melody. Energetic and entertaining like a TV game show opening. 135 BPM.",
};

export async function POST(req: NextRequest) {
  try {
    const { theme } = (await req.json()) as { theme: MusicTheme };

    if (!theme || !themePrompts[theme]) {
      return NextResponse.json(
        { error: "Valid theme is required" },
        { status: 400 }
      );
    }

    // Check filesystem cache
    const cachedPath = path.join(CACHE_DIR, `${theme}.wav`);
    try {
      await fs.access(cachedPath);
      return NextResponse.json({
        url: `/generated/audio/${theme}.wav`,
        cached: true,
      });
    } catch {
      // Not cached, generate
    }

    let ai;
    try {
      ai = getGoogleAI();
    } catch {
      return NextResponse.json({ url: null, error: "API key not configured" });
    }

    // Use Lyria 3 for music generation
    const response = await ai.models.generateContent({
      model: "lyria-3-clip-preview",
      contents: themePrompts[theme],
      config: {
        responseModalities: ["AUDIO", "TEXT"],
        responseMimeType: "audio/wav",
      },
    });

    // Extract audio from response parts
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) {
      return NextResponse.json({ url: null, error: "No response parts" });
    }

    for (const part of parts) {
      if (part.inlineData?.mimeType?.startsWith("audio/")) {
        const audioData = part.inlineData.data;
        if (audioData) {
          await fs.mkdir(CACHE_DIR, { recursive: true });
          const buffer = Buffer.from(audioData, "base64");
          await fs.writeFile(cachedPath, buffer);
          return NextResponse.json({
            url: `/generated/audio/${theme}.wav`,
            cached: false,
          });
        }
      }
    }

    return NextResponse.json({ url: null, error: "No audio in response" });
  } catch (error) {
    console.error("Generate music error:", error);
    return NextResponse.json({ url: null, error: "Generation failed" });
  }
}
