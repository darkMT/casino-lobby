import type { SlotGame } from "../../types/game";

function createCrashThumb(
  accentHex: string,
  tagLabel: string,
  multiplierLabel: string,
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b0f14"/><stop offset="100%" stop-color="#17202a"/></linearGradient></defs><rect width="800" height="600" fill="url(#bg)"/><path d="M80 480 Q 360 430 680 120" fill="none" stroke="${accentHex}" stroke-width="10" stroke-linecap="round"/><circle cx="680" cy="120" r="14" fill="${accentHex}"/><circle cx="140" cy="490" r="34" fill="#141a21" stroke="${accentHex}" stroke-width="6"/><text x="140" y="498" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="700">777</text><text x="80" y="96" fill="#94a3b8" font-family="sans-serif" font-size="24" font-weight="700">${tagLabel}</text><text x="80" y="156" fill="${accentHex}" font-family="sans-serif" font-size="56" font-weight="800">${multiplierLabel}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const MOCK_CRASH_GAMES: SlotGame[] = [
  {
    id: "crash-aviator",
    title: "Aviator",
    provider: "Spribe",
    thumbnailUrl: createCrashThumb("#ef4444", "CRASH FLIGHT", "10,000x"),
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
    thumbnailUrl: createCrashThumb("#10b981", "ORBIT MULTIPLIER", "5,000x"),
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
    thumbnailUrl: createCrashThumb("#38bdf8", "SUPERSONIC CRASH", "25,000x"),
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
    thumbnailUrl: createCrashThumb("#f59e0b", "DEEP CATCH CRASH", "5,000x"),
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
