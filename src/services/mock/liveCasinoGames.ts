import type { SlotGame } from "../../types/game";

export const MOCK_LIVE_CASINO_GAMES: SlotGame[] = [
  {
    id: "live-lightning-roulette",
    title: "Lightning Roulette Live",
    provider: "Evolution",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1605870445919-838d190e8e1b?auto=format&fit=crop&w=800&q=80",
    rtp: 97.1,
    volatility: "High",
    vertical: "live-casino",
    category: ["live-casino", "popular", "high-rtp"],
    minBet: 0.2,
    maxBet: 10000,
    maxMultiplier: "500x",
  },
  {
    id: "live-vip-blackjack-1",
    title: "VIP Blackjack Table 1",
    provider: "Evolution",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1518893063132-36e46dbe2428?auto=format&fit=crop&w=800&q=80",
    rtp: 99.29,
    volatility: "Low",
    vertical: "live-casino",
    category: ["live-casino", "high-rtp"],
    minBet: 25,
    maxBet: 5000,
    liveSeatsAvailable: 3,
  },
  {
    id: "live-crazy-time",
    title: "Crazy Time Show",
    provider: "Evolution",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80",
    rtp: 96.08,
    volatility: "High",
    vertical: "live-casino",
    category: ["live-casino", "popular"],
    minBet: 0.1,
    maxBet: 2500,
    maxMultiplier: "20,000x",
  },
  {
    id: "live-speed-baccarat",
    title: "Speed Baccarat A",
    provider: "Pragmatic Play Live",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1570303345338-e1f0eddf4946?auto=format&fit=crop&w=800&q=80",
    rtp: 98.94,
    volatility: "Low",
    vertical: "live-casino",
    category: ["live-casino", "high-rtp"],
    isNew: true,
    minBet: 1,
    maxBet: 15000,
  },
];
