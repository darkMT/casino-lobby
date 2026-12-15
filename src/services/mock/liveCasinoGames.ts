import type { SlotGame } from "../../types/game";

type LiveTableStyle = "roulette" | "blackjack" | "wheel" | "baccarat";

function createLiveCasinoThumb(
  accentHex: string,
  secondaryHex: string,
  badgeText: string,
  footerText: string,
  style: LiveTableStyle,
): string {
  const motif =
    style === "roulette"
      ? `<circle cx="400" cy="300" r="128" fill="#12171e" stroke="${accentHex}" stroke-width="10"/><circle cx="400" cy="300" r="88" fill="none" stroke="${secondaryHex}" stroke-width="5" stroke-dasharray="18 12"/><circle cx="400" cy="300" r="34" fill="#18202b" stroke="#e2e8f0" stroke-width="4"/><text x="400" y="307" text-anchor="middle" fill="${accentHex}" font-family="sans-serif" font-size="22" font-weight="900">500x</text>`
      : style === "blackjack"
        ? `<path d="M 210 385 Q 400 215 590 385" fill="none" stroke="${accentHex}" stroke-width="12" stroke-linecap="round"/><rect x="315" y="245" width="76" height="108" rx="10" fill="#0f172a" stroke="#e2e8f0" stroke-width="4"/><rect x="409" y="245" width="76" height="108" rx="10" fill="#0f172a" stroke="${secondaryHex}" stroke-width="4"/><text x="353" y="309" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="34" font-weight="900">A</text><text x="447" y="309" text-anchor="middle" fill="${secondaryHex}" font-family="sans-serif" font-size="34" font-weight="900">K</text>`
        : style === "wheel"
          ? `<circle cx="400" cy="300" r="130" fill="#12171e" stroke="${accentHex}" stroke-width="10"/><line x1="400" y1="170" x2="400" y2="430" stroke="#334155" stroke-width="4"/><line x1="270" y1="300" x2="530" y2="300" stroke="#334155" stroke-width="4"/><line x1="308" y1="208" x2="492" y2="392" stroke="#334155" stroke-width="4"/><line x1="492" y1="208" x2="308" y2="392" stroke="#334155" stroke-width="4"/><circle cx="400" cy="300" r="40" fill="#0b0f14" stroke="${secondaryHex}" stroke-width="6"/><text x="400" y="308" text-anchor="middle" fill="${secondaryHex}" font-family="sans-serif" font-size="22" font-weight="900">LIVE</text>`
          : `<rect x="240" y="210" width="320" height="180" rx="20" fill="#12171e" stroke="${accentHex}" stroke-width="8"/><text x="320" y="314" text-anchor="middle" fill="${accentHex}" font-family="sans-serif" font-size="38" font-weight="900">P</text><text x="400" y="314" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="30" font-weight="800">:</text><text x="480" y="314" text-anchor="middle" fill="${secondaryHex}" font-family="sans-serif" font-size="38" font-weight="900">B</text>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b0f14"/><stop offset="100%" stop-color="#17202a"/></linearGradient></defs><rect width="800" height="600" fill="url(#bg)"/>${motif}<circle cx="76" cy="76" r="8" fill="#ef4444"/><text x="96" y="84" fill="#94a3b8" font-family="sans-serif" font-size="22" font-weight="700">${badgeText}</text><text x="64" y="532" fill="#e2e8f0" font-family="sans-serif" font-size="24" font-weight="700">${footerText}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const MOCK_LIVE_CASINO_GAMES: SlotGame[] = [
  {
    id: "live-lightning-roulette",
    title: "Lightning Roulette Live",
    provider: "Evolution",
    thumbnailUrl: createLiveCasinoThumb(
      "#f59e0b",
      "#38bdf8",
      "LIVE ROULETTE",
      "LIVE STUDIO",
      "roulette",
    ),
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
    thumbnailUrl: createLiveCasinoThumb(
      "#10b981",
      "#fbbf24",
      "LIVE BLACKJACK",
      "VIP TABLE",
      "blackjack",
    ),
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
    thumbnailUrl: createLiveCasinoThumb(
      "#ec4899",
      "#fbbf24",
      "LIVE GAME SHOW",
      "BONUS WHEEL",
      "wheel",
    ),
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
    thumbnailUrl: createLiveCasinoThumb(
      "#38bdf8",
      "#f43f5e",
      "LIVE BACCARAT",
      "SPEED SHOE",
      "baccarat",
    ),
    rtp: 98.94,
    volatility: "Low",
    vertical: "live-casino",
    category: ["live-casino", "high-rtp"],
    isNew: true,
    minBet: 1,
    maxBet: 15000,
  },
];
