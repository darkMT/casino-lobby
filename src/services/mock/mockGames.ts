import type { SlotGame } from "../../types/game";

type SlotArtworkStyle =
  | "reels"
  | "seven"
  | "gems"
  | "jackpot"
  | "candy"
  | "crown";

function createSlotThumb(
  accentHex: string,
  secondaryHex: string,
  badgeText: string,
  style: SlotArtworkStyle,
): string {
  const motif =
    style === "seven"
      ? `<rect x="230" y="180" width="340" height="240" rx="24" fill="#12171e" stroke="${accentHex}" stroke-width="8"/><line x1="343" y1="180" x2="343" y2="420" stroke="#263241" stroke-width="4"/><line x1="457" y1="180" x2="457" y2="420" stroke="#263241" stroke-width="4"/><text x="286" y="324" text-anchor="middle" fill="${accentHex}" font-family="sans-serif" font-size="72" font-weight="900">7</text><text x="400" y="324" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="72" font-weight="900">7</text><text x="514" y="324" text-anchor="middle" fill="${secondaryHex}" font-family="sans-serif" font-size="72" font-weight="900">7</text>`
      : style === "gems"
        ? `<polygon points="400,175 530,275 480,435 320,435 270,275" fill="#121821" stroke="${accentHex}" stroke-width="8"/><polygon points="400,195 505,280 465,415 335,415 295,280" fill="none" stroke="${secondaryHex}" stroke-width="4"/><text x="400" y="325" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="42" font-weight="800">WILD</text>`
        : style === "jackpot"
          ? `<circle cx="400" cy="305" r="125" fill="#12171e" stroke="${accentHex}" stroke-width="10"/><circle cx="400" cy="305" r="95" fill="none" stroke="${secondaryHex}" stroke-width="4" stroke-dasharray="14 10"/><text x="400" y="295" text-anchor="middle" fill="${accentHex}" font-family="sans-serif" font-size="34" font-weight="800">JACKPOT</text><text x="400" y="342" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="44" font-weight="900">SPIN</text>`
          : style === "candy"
            ? `<circle cx="315" cy="305" r="68" fill="#161b24" stroke="${accentHex}" stroke-width="8"/><circle cx="485" cy="305" r="68" fill="#161b24" stroke="${secondaryHex}" stroke-width="8"/><text x="315" y="320" text-anchor="middle" fill="${accentHex}" font-family="sans-serif" font-size="38" font-weight="900">2X</text><text x="485" y="320" text-anchor="middle" fill="${secondaryHex}" font-family="sans-serif" font-size="38" font-weight="900">5X</text>`
            : style === "crown"
              ? `<polygon points="250,390 280,215 400,305 520,215 550,390" fill="#141922" stroke="${accentHex}" stroke-width="8" stroke-linejoin="round"/><circle cx="400" cy="245" r="16" fill="${secondaryHex}"/><text x="400" y="362" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="34" font-weight="800">ROYAL</text>`
              : `<rect x="220" y="185" width="360" height="230" rx="20" fill="#12171e" stroke="${accentHex}" stroke-width="8"/><line x1="310" y1="185" x2="310" y2="415" stroke="#283545" stroke-width="4"/><line x1="400" y1="185" x2="400" y2="415" stroke="#283545" stroke-width="4"/><line x1="490" y1="185" x2="490" y2="415" stroke="#283545" stroke-width="4"/><text x="400" y="315" text-anchor="middle" fill="${accentHex}" font-family="sans-serif" font-size="44" font-weight="900">REELS</text>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b0f14"/><stop offset="100%" stop-color="#17202a"/></linearGradient></defs><rect width="800" height="600" fill="url(#bg)"/>${motif}<text x="64" y="84" fill="#94a3b8" font-family="sans-serif" font-size="22" font-weight="700">${badgeText}</text><text x="64" y="532" fill="#e2e8f0" font-family="sans-serif" font-size="24" font-weight="700">SLOT LOBBY</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const MOCK_SLOT_GAMES: SlotGame[] = [
  {
    id: "gates-of-olympus",
    title: "Gates of Olympus",
    provider: "Pragmatic Play",
    thumbnailUrl: createSlotThumb(
      "#f59e0b",
      "#38bdf8",
      "MYTHIC REELS",
      "crown",
    ),
    rtp: 96.5,
    volatility: "High",
    vertical: "slots",
    category: ["popular"],
    isNew: false,
  },
  {
    id: "sweet-bonanza",
    title: "Sweet Bonanza",
    provider: "Pragmatic Play",
    thumbnailUrl: createSlotThumb(
      "#ec4899",
      "#34d399",
      "MULTIPLIER TUMBLE",
      "candy",
    ),
    rtp: 96.48,
    volatility: "High",
    vertical: "slots",
    category: ["popular"],
    isNew: false,
  },
  {
    id: "bonanza-megaways",
    title: "Bonanza Megaways",
    provider: "Big Time Gaming",
    thumbnailUrl: createSlotThumb(
      "#fbbf24",
      "#fb7185",
      "MEGAWAYS GRID",
      "reels",
    ),
    rtp: 96.0,
    volatility: "High",
    vertical: "slots",
    category: ["popular", "megaways"],
  },
  {
    id: "mega-moolah",
    title: "Mega Moolah",
    provider: "Games Global",
    thumbnailUrl: createSlotThumb(
      "#eab308",
      "#f97316",
      "PROGRESSIVE POOL",
      "jackpot",
    ),
    rtp: 93.42,
    volatility: "Medium",
    vertical: "slots",
    category: ["popular", "jackpot"],
  },
  {
    id: "book-of-dead",
    title: "Book of Dead",
    provider: "Play'n GO",
    thumbnailUrl: createSlotThumb(
      "#d97706",
      "#38bdf8",
      "EXPANSION REELS",
      "crown",
    ),
    rtp: 96.21,
    volatility: "High",
    vertical: "slots",
    category: ["popular"],
  },
  {
    id: "gonzos-quest-megaways",
    title: "Gonzo's Quest Megaways",
    provider: "Red Tiger",
    thumbnailUrl: createSlotThumb(
      "#10b981",
      "#f59e0b",
      "AVALANCHE WAYS",
      "gems",
    ),
    rtp: 95.77,
    volatility: "High",
    vertical: "slots",
    category: ["megaways", "popular"],
    isNew: true,
  },
  {
    id: "starburst",
    title: "Starburst",
    provider: "NetEnt",
    thumbnailUrl: createSlotThumb(
      "#a855f7",
      "#38bdf8",
      "STARBURST WILDS",
      "gems",
    ),
    rtp: 96.09,
    volatility: "Low",
    vertical: "slots",
    category: ["popular"],
  },
  {
    id: "divine-fortune",
    title: "Divine Fortune",
    provider: "NetEnt",
    thumbnailUrl: createSlotThumb(
      "#facc15",
      "#10b981",
      "BONUS JACKPOT",
      "jackpot",
    ),
    rtp: 96.59,
    volatility: "Medium",
    vertical: "slots",
    category: ["jackpot"],
  },
  {
    id: "big-bass-bonanza",
    title: "Big Bass Bonanza",
    provider: "Reel Kingdom",
    thumbnailUrl: createSlotThumb(
      "#0ea5e9",
      "#f59e0b",
      "COLLECT REELS",
      "seven",
    ),
    rtp: 96.71,
    volatility: "High",
    vertical: "slots",
    category: ["popular"],
  },
  {
    id: "extra-chilli-megaways",
    title: "Extra Chilli Megaways",
    provider: "Big Time Gaming",
    thumbnailUrl: createSlotThumb(
      "#ef4444",
      "#fbbf24",
      "SPICE MEGAWAYS",
      "seven",
    ),
    rtp: 96.82,
    volatility: "High",
    vertical: "slots",
    category: ["megaways"],
  },
  {
    id: "wolf-gold",
    title: "Wolf Gold",
    provider: "Pragmatic Play",
    thumbnailUrl: createSlotThumb(
      "#38bdf8",
      "#f59e0b",
      "MOON JACKPOT",
      "jackpot",
    ),
    rtp: 96.01,
    volatility: "Medium",
    vertical: "slots",
    category: ["jackpot", "popular"],
  },
  {
    id: "buffalo-king-megaways",
    title: "Buffalo King Megaways",
    provider: "Pragmatic Play",
    thumbnailUrl: createSlotThumb(
      "#f59e0b",
      "#ef4444",
      "HERD MEGAWAYS",
      "reels",
    ),
    rtp: 96.52,
    volatility: "High",
    vertical: "slots",
    category: ["megaways"],
    isNew: true,
  },
  {
    id: "age-of-the-gods",
    title: "Age of the Gods",
    provider: "Playtech",
    thumbnailUrl: createSlotThumb(
      "#eab308",
      "#818cf8",
      "PANTHEON JACKPOT",
      "crown",
    ),
    rtp: 95.02,
    volatility: "Medium",
    vertical: "slots",
    category: ["jackpot"],
  },
  {
    id: "sugar-rush-1000",
    title: "Sugar Rush 1000",
    provider: "Pragmatic Play",
    thumbnailUrl: createSlotThumb("#f472b6", "#c084fc", "CLUSTER POP", "candy"),
    rtp: 96.53,
    volatility: "High",
    vertical: "slots",
    category: ["popular"],
    isNew: true,
  },
  {
    id: "white-rabbit-megaways",
    title: "White Rabbit Megaways",
    provider: "Big Time Gaming",
    thumbnailUrl: createSlotThumb(
      "#ec4899",
      "#38bdf8",
      "WONDERLAND WAYS",
      "reels",
    ),
    rtp: 97.72,
    volatility: "High",
    vertical: "slots",
    category: ["megaways"],
  },
  {
    id: "hall-of-gods",
    title: "Hall of Gods",
    provider: "NetEnt",
    thumbnailUrl: createSlotThumb(
      "#60a5fa",
      "#fbbf24",
      "NORSE JACKPOT",
      "jackpot",
    ),
    rtp: 95.3,
    volatility: "Medium",
    vertical: "slots",
    category: ["jackpot"],
    isNew: true,
  },
];
