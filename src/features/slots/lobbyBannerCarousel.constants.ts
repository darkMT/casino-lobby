export interface LobbyBannerItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  to: string;
  gradient: string;
  badgeClass: string;
}

export const LOBBY_BANNERS: LobbyBannerItem[] = [
  {
    id: "welcome-pack",
    badge: "Welcome Offer",
    title: "100% Deposit Match + 150 Free Spins",
    subtitle: "Instant bonus credit on top-rated slot releases.",
    ctaLabel: "Claim Bonus",
    to: "/promotions",
    gradient:
      "from-emerald-600 via-teal-700 to-slate-900 dark:from-emerald-950/95 dark:via-[#132622] dark:to-[#11161b]",
    badgeClass: "bg-amber-400 text-slate-950",
  },
  {
    id: "vip-cashback",
    badge: "VIP Club",
    title: "Up to 20% Weekly Cashback",
    subtitle: "Zero wagering requirements for Gold & Platinum tiers.",
    ctaLabel: "Explore VIP",
    to: "/vip",
    gradient:
      "from-indigo-600 via-purple-700 to-slate-900 dark:from-indigo-950/95 dark:via-[#1e1633] dark:to-[#11161b]",
    badgeClass: "bg-emerald-400 text-slate-950",
  },
  {
    id: "drops-wins",
    badge: "Daily Tournament",
    title: "€50,000 Weekly Prize Drops",
    subtitle: "Spin eligible slots to trigger random cash multipliers.",
    ctaLabel: "Join Now",
    to: "/new",
    gradient:
      "from-amber-600 via-orange-700 to-slate-900 dark:from-amber-950/90 dark:via-[#2a1911] dark:to-[#11161b]",
    badgeClass: "bg-white text-slate-950",
  },
  {
    id: "pack",
    badge: "One Time Offer",
    title: "75% Deposit Match + 200 Free Spins",
    subtitle: "Instant bonus credit on top-rated slot releases.",
    ctaLabel: "Get Bonus",
    to: "/promotions",
    gradient:
      "from-emerald-600 via-teal-700 to-slate-900 dark:from-emerald-950/95 dark:via-[#132622] dark:to-[#11161b]",
    badgeClass: "bg-amber-400 text-slate-950",
  },
  {
    id: "vip",
    badge: "VIP Only",
    title: "Up to 30% Weekly Cashback",
    subtitle: "Zero wagering requirements for Platinum tiers.",
    ctaLabel: "Explore",
    to: "/vip",
    gradient:
      "from-indigo-600 via-purple-700 to-slate-900 dark:from-indigo-950/95 dark:via-[#1e1633] dark:to-[#11161b]",
    badgeClass: "bg-emerald-400 text-slate-950",
  },
  {
    id: "dropswins",
    badge: "Our Tournament",
    title: "€30,000 Weekly Prize Drops",
    subtitle: "Spin eligible slots to trigger random cash multipliers.",
    ctaLabel: "Join in",
    to: "/new",
    gradient:
      "from-amber-600 via-orange-700 to-slate-900 dark:from-amber-950/90 dark:via-[#2a1911] dark:to-[#11161b]",
    badgeClass: "bg-white text-slate-950",
  },
];
