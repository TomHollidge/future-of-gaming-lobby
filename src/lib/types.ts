export interface Game {
  id: string;
  name: string;
  provider: string;
  category: GameCategory;
  tags: string[];
  rtp: number;
  volatility: "low" | "medium" | "high";
  thumbnail: string;
  videoPreview?: string;
  themeMusic?: string;
  description: string;
  jackpot?: number;
}

export type GameCategory =
  | "slots"
  | "table"
  | "live"
  | "instant"
  | "jackpot"
  | "crash"
  | "gameshow";

export interface LobbySection {
  id: string;
  title: string;
  subtitle?: string;
  gameIds: string[];
}

export interface PersonalizationResponse {
  sections: {
    title: string;
    subtitle: string;
    gameIds: string[];
  }[];
  greeting: string;
}

export interface NarrationRequest {
  gameId: string;
  text: string;
}

export interface RecentWin {
  player: string;
  game: string;
  amount: number;
  timestamp: string;
}
