import type { SlotGame } from "../../types/game";

export const MOCK_TABLE_GAMES: SlotGame[] = [
  {
    id: "tbl-european-roulette",
    title: "European Roulette Pro",
    provider: "NetEnt",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?auto=format&fit=crop&w=800&q=80",
    rtp: 97.3,
    volatility: "Low",
    vertical: "table",
    category: ["table", "popular", "high-rtp"],
    minBet: 0.5,
    maxBet: 5000,
  },
  {
    id: "tbl-classic-blackjack",
    title: "Classic Multihand Blackjack",
    provider: "Games Global",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1511193311914-0346f16efe90?auto=format&fit=crop&w=800&q=80",
    rtp: 99.41,
    volatility: "Low",
    vertical: "table",
    category: ["table", "popular", "high-rtp"],
    minBet: 1,
    maxBet: 2500,
  },
  {
    id: "tbl-no-commission-baccarat",
    title: "No Commission Baccarat",
    provider: "Pragmatic Play",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1541278107931-e006523892df?auto=format&fit=crop&w=800&q=80",
    rtp: 98.76,
    volatility: "Low",
    vertical: "table",
    category: ["table", "high-rtp"],
    minBet: 1,
    maxBet: 10000,
  },
  {
    id: "tbl-casino-holdem",
    title: "Casino Hold'em Poker",
    provider: "Playtech",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=800&q=80",
    rtp: 97.84,
    volatility: "Medium",
    vertical: "table",
    category: ["table"],
    isNew: true,
    minBet: 0.5,
    maxBet: 1000,
  },
];
