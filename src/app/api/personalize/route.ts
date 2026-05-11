import { NextRequest, NextResponse } from "next/server";
import { getGoogleAI } from "@/lib/google-ai";
import { games } from "@/data/games";
import { FALLBACK_SCENARIOS } from "@/lib/constants";

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "prompt is required" },
        { status: 400 }
      );
    }

    let ai;
    try {
      ai = getGoogleAI();
    } catch {
      // No API key configured
      console.warn("Google AI API key not configured, using fallback");
      return NextResponse.json(FALLBACK_SCENARIOS[0].response);
    }

    const gameCatalog = games.map((g) => ({
      id: g.id,
      name: g.name,
      provider: g.provider,
      category: g.category,
      tags: g.tags,
      rtp: g.rtp,
      volatility: g.volatility,
      hasJackpot: !!g.jackpot,
    }));

    const systemPrompt = `You are an AI casino lobby personalization engine for LUXBET. Given a player's preference description, analyze the game catalog and create a personalized lobby layout.

GAME CATALOG:
${JSON.stringify(gameCatalog, null, 2)}

INSTRUCTIONS:
- Create exactly 3 sections, each with 4-6 game IDs from the catalog
- Each section needs a catchy title and subtitle
- Order games within sections by relevance to the player's stated preferences
- Include a short, friendly greeting message (1-2 sentences)
- Only use game IDs that exist in the catalog
- Consider RTP, volatility, tags, and category when matching preferences
- Recommend diverse game types: slots, crash games, game shows, live casino, table games, instant wins
- Don't only recommend slots — mix in crash, gameshow, live, instant, and table categories where relevant

RESPOND WITH THIS EXACT JSON STRUCTURE:
{
  "greeting": "string",
  "sections": [
    {
      "title": "string",
      "subtitle": "string",
      "gameIds": ["id1", "id2", "id3", "id4"]
    }
  ]
}`;

    const result = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `Player preference: "${prompt}"`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const responseText = result.text ?? "";
    const data = JSON.parse(responseText);

    // Validate game IDs exist
    const validGameIds = new Set(games.map((g) => g.id));
    for (const section of data.sections) {
      section.gameIds = section.gameIds.filter((id: string) =>
        validGameIds.has(id)
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error("Personalize API error:", error);
    // Fallback on any error
    return NextResponse.json(FALLBACK_SCENARIOS[0].response);
  }
}
