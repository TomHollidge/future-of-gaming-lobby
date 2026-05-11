import { NextRequest, NextResponse } from "next/server";

// In-memory cache: gameId → audio ArrayBuffer
const audioCache = new Map<string, ArrayBuffer>();

export async function POST(req: NextRequest) {
  try {
    const { gameId, text } = await req.json();

    if (!gameId || !text) {
      return NextResponse.json(
        { error: "gameId and text are required" },
        { status: 400 }
      );
    }

    // Check cache first
    const cached = audioCache.get(gameId);
    if (cached) {
      return new NextResponse(new Uint8Array(cached), {
        headers: {
          "Content-Type": "audio/mpeg",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;
    const voiceId =
      process.env.ELEVENLABS_VOICE_ID || "21m00Tcm4TlvDq8ikWAM";

    if (!apiKey) {
      // Fall back to browser Speech Synthesis
      return NextResponse.json(
        { fallback: "speechSynthesis", text },
        { status: 200 }
      );
    }

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/stream`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": apiKey,
        },
        body: JSON.stringify({
          text,
          model_id: "eleven_turbo_v2_5",
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
            style: 0.3,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("ElevenLabs API error:", response.status, errorText);
      return NextResponse.json(
        { error: "ElevenLabs API error" },
        { status: response.status }
      );
    }

    const arrayBuffer = await response.arrayBuffer();

    // Cache it (only 12 games, all fit in memory)
    audioCache.set(gameId, arrayBuffer);

    return new NextResponse(new Uint8Array(arrayBuffer), {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    console.error("Narrate API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
