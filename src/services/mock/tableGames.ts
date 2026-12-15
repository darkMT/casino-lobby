import type { SlotGame } from "../../types/game";

type TableArtworkStyle = "roulette" | "blackjack" | "baccarat" | "poker";

function createTableThumb(
  accentHex: string,
  secondaryHex: string,
  badgeText: string,
  footerText: string,
  style: TableArtworkStyle,
): string {
  const motif =
    style === "roulette"
      ? `<circle cx="400" cy="300" r="126" fill="#12171e" stroke="${accentHex}" stroke-width="10"/><circle cx="400" cy="300" r="84" fill="none" stroke="${secondaryHex}" stroke-width="5" stroke-dasharray="16 12"/><circle cx="400" cy="300" r="32" fill="#0b0f14" stroke="#e2e8f0" stroke-width="4"/><text x="400" y="307" text-anchor="middle" fill="${accentHex}" font-family="sans-serif" font-size="22" font-weight="900">0</text>`
      : style === "blackjack"
        ? `<rect x="275" y="232" width="84" height="120" rx="12" fill="#0f172a" stroke="#e2e8f0" stroke-width="4"/><rect x="368" y="232" width="84" height="120" rx="12" fill="#0f172a" stroke="${accentHex}" stroke-width="4"/><rect x="461" y="232" width="84" height="120" rx="12" fill="#0f172a" stroke="${secondaryHex}" stroke-width="4"/><text x="317" y="303" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="36" font-weight="900">7</text><text x="410" y="303" text-anchor="middle" fill="${accentHex}" font-family="sans-serif" font-size="36" font-weight="900">7</text><text x="503" y="303" text-anchor="middle" fill="${secondaryHex}" font-family="sans-serif" font-size="36" font-weight="900">7</text>`
        : style === "baccarat"
          ? `<rect x="240" y="210" width="320" height="180" rx="20" fill="#12171e" stroke="${accentHex}" stroke-width="8"/><text x="320" y="314" text-anchor="middle" fill="${accentHex}" font-family="sans-serif" font-size="36" font-weight="900">P</text><text x="400" y="314" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="30" font-weight="800">/</text><text x="480" y="314" text-anchor="middle" fill="${secondaryHex}" font-family="sans-serif" font-size="36" font-weight="900">B</text>`
          : `<polygon points="400,185 520,300 400,415 280,300" fill="#121821" stroke="${accentHex}" stroke-width="8"/><circle cx="400" cy="300" r="46" fill="#0b0f14" stroke="${secondaryHex}" stroke-width="5"/><text x="400" y="309" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="900">AA</text>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b0f14"/><stop offset="100%" stop-color="#17202a"/></linearGradient></defs><rect width="800" height="600" fill="url(#bg)"/>${motif}<text x="64" y="84" fill="#94a3b8" font-family="sans-serif" font-size="22" font-weight="700">${badgeText}</text><text x="64" y="532" fill="#e2e8f0" font-family="sans-serif" font-size="24" font-weight="700">${footerText}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const MOCK_TABLE_GAMES: SlotGame[] = [
  {
    id: "tbl-european-roulette",
    title: "European Roulette Pro",
    provider: "NetEnt",
    thumbnailUrl: createTableThumb(
      "#10b981",
      "#f59e0b",
      "SINGLE ZERO WHEEL",
      "TABLE GAME",
      "roulette",
    ),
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
    thumbnailUrl: createTableThumb(
      "#38bdf8",
      "#fbbf24",
      "MULTIHAND 21",
      "CARD TABLE",
      "blackjack",
    ),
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
    thumbnailUrl: createTableThumb(
      "#f59e0b",
      "#34d399",
      "ZERO COMMISSION",
      "CARD TABLE",
      "baccarat",
    ),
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
    thumbnailUrl: createTableThumb(
      "#f43f5e",
      "#fbbf24",
      "TEXAS HOLD'EM",
      "POKER TABLE",
      "poker",
    ),
    rtp: 97.84,
    volatility: "Medium",
    vertical: "table",
    category: ["table"],
    isNew: true,
    minBet: 0.5,
    maxBet: 1000,
  },
];
