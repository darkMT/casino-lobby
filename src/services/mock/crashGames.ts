import type { SlotGame } from "../../types/game";

export const MOCK_CRASH_GAMES: SlotGame[] = [
  {
    id: "crash-aviator",
    title: "Aviator",
    provider: "Spribe",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    rtp: 97.0,
    volatility: "High",
    vertical: "crash",
    category: ["crash", "popular", "high-rtp"],
    minBet: 0.1,
    maxBet: 100,
    maxMultiplier: "10,000x",
  },
  {
    id: "crash-spaceman",
    title: "Spaceman",
    provider: "Pragmatic Play",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    rtp: 96.5,
    volatility: "High",
    vertical: "crash",
    category: ["crash", "popular", "high-rtp"],
    minBet: 1,
    maxBet: 100,
    maxMultiplier: "5,000x",
  },
  {
    id: "crash-jetx",
    title: "JetX",
    provider: "SmartSoft Gaming",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=800&q=80",
    rtp: 97.0,
    volatility: "High",
    vertical: "crash",
    category: ["crash", "high-rtp"],
    minBet: 0.1,
    maxBet: 300,
    maxMultiplier: "25,000x",
  },
  {
    id: "crash-big-bass-crash",
    title: "Big Bass Crash",
    provider: "Pragmatic Play",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
    rtp: 95.5,
    volatility: "High",
    vertical: "crash",
    category: ["crash"],
    isNew: true,
    minBet: 1,
    maxBet: 100,
    maxMultiplier: "5,000x",
  },
];
