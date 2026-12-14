import type { GameCategory } from "../types/game";

export interface LobbyRouteConfig {
  path: string;
  label: string;
  category: GameCategory;
  icon: string;
  showInSidebar?: boolean;
}

export interface NavLinkConfig {
  label: string;
  to: string;
  exact?: boolean;
}

export const LOBBY_ROUTES: LobbyRouteConfig[] = [
  {
    path: "/",
    label: "All Slots",
    category: "all",
    icon: "🎰",
    showInSidebar: true,
  },
  {
    path: "/favorites",
    label: "Favorites",
    category: "favorites",
    icon: "⭐",
    showInSidebar: true,
  },
  {
    path: "/slots",
    label: "Slots",
    category: "all",
    icon: "🎰",
    showInSidebar: false,
  },
  {
    path: "/popular",
    label: "Popular",
    category: "popular",
    icon: "🔥",
    showInSidebar: true,
  },
  {
    path: "/megaways",
    label: "Megaways",
    category: "megaways",
    icon: "⚡",
    showInSidebar: true,
  },
  {
    path: "/jackpots",
    label: "Jackpots",
    category: "jackpot",
    icon: "💰",
    showInSidebar: true,
  },
  {
    path: "/high-rtp",
    label: "High RTP",
    category: "high-rtp",
    icon: "📈",
    showInSidebar: true,
  },
  {
    path: "/table-games",
    label: "Table Games",
    category: "table",
    icon: "♠️",
    showInSidebar: true,
  },
  {
    path: "/live-casino",
    label: "Live Casino",
    category: "live-casino",
    icon: "🎥",
    showInSidebar: true,
  },
  {
    path: "/crash",
    label: "Crash",
    category: "crash",
    icon: "🚀",
    showInSidebar: true,
  },
];

export const HEADER_SITE_LINKS: NavLinkConfig[] = [
  { label: "Lobby", to: "/", exact: true },
  { label: "Promotions", to: "/promotions" },
  { label: "VIP Club", to: "/vip" },
  { label: "About Us", to: "/about" },
  { label: "Support", to: "/support" },
];

export const FOOTER_INFO_LINKS: NavLinkConfig[] = [
  { label: "About Us", to: "/about" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "FAQ / Support", to: "/support" },
];
