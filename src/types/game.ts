export type GameCategory =
  | "all"
  | "favorites"
  | "popular"
  | "megaways"
  | "jackpot"
  | "high-rtp"
  | "table"
  | "live-casino"
  | "crash";
export type GameMode = "demo" | "real";
export type GameVertical = "slots" | "table" | "live-casino" | "crash";
export type Volatility = "Low" | "Medium" | "High";

export interface SlotGame {
  id: string;
  title: string;
  provider: string;
  thumbnailUrl: string;
  rtp: number;
  volatility: Volatility;
  vertical: GameVertical;
  category: Exclude<GameCategory, "all" | "favorites">[];
  isNew?: boolean;
  minBet?: number;
  maxBet?: number;
  liveSeatsAvailable?: number;
  maxMultiplier?: string;
}

export interface LaunchGameRequest {
  gameId: string;
  mode: GameMode;
  currency?: string;
  platform?: "desktop" | "mobile";
}

export interface LaunchGameResponse {
  launchUrl: string;
  sessionId?: string;
}
