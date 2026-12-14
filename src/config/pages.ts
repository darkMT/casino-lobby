export type AccentColor = "emerald" | "amber" | "sky" | "rose" | "purple";

export interface InfoSection {
  heading: string;
  body: string;
  accent?: AccentColor | "slate";
  badge?: string;
  badgeColor?: AccentColor;
  cta?: {
    label: string;
    to: string;
    color?: AccentColor;
  };
}

export interface InfoPageConfig {
  path: string;
  badge?: string;
  badgeColor?: AccentColor;
  title: string;
  subtitle?: string;
  columns: 1 | 2 | 3;
  sections: InfoSection[];
}

export const INFO_PAGES: InfoPageConfig[] = [
  {
    path: "/about",
    badge: "About Us",
    badgeColor: "amber",
    title: "Built for Fast, Transparent Casino Play",
    subtitle:
      "Instant browser-based sessions, verified RNG titles, and seamless demo-to-real switching.",
    columns: 2,
    sections: [
      {
        heading: "Instant Demo",
        body: "Test mechanics, bonus rounds, and volatility with free play before switching to real sessions.",
        accent: "emerald",
        badge: "Free Play",
        badgeColor: "emerald",
        cta: {
          label: "Explore Lobby",
          to: "/",
          color: "emerald",
        },
      },
      {
        heading: "Curated Providers",
        body: "Every title is sourced from licensed studios with audited return-to-player certification.",
        accent: "sky",
        badge: "Certified RNG",
        badgeColor: "sky",
        cta: {
          label: "View Popular Games",
          to: "/popular",
          color: "sky",
        },
      },
    ],
  },
  {
    path: "/promotions",
    badge: "Promotions",
    badgeColor: "amber",
    title: "Daily Drops, Reloads & Welcome Offers",
    subtitle:
      "Boost your session with transparent wagering terms and instant bonus activation.",
    columns: 2,
    sections: [
      {
        heading: "100% Welcome Match up to €500",
        body: "Double your first deposit plus 100 free spins on featured high-volatility slots.",
        accent: "amber",
        badge: "New Players",
        badgeColor: "amber",
        cta: {
          label: "Claim Offer",
          to: "/profile",
          color: "amber",
        },
      },
      {
        heading: "Weekend Cashback Drop",
        body: "Get up to 15% net cashback credited every Monday with zero wagering requirements.",
        accent: "purple",
        badge: "Weekly",
        badgeColor: "purple",
        cta: {
          label: "Join VIP Club",
          to: "/vip",
          color: "purple",
        },
      },
    ],
  },
  {
    path: "/vip",
    badge: "VIP Club",
    badgeColor: "amber",
    title: "Exclusive Rewards & Priority Perks",
    subtitle:
      "Climb loyalty tiers automatically as you play to unlock higher limits and personal support.",
    columns: 3,
    sections: [
      {
        heading: "Silver Tier",
        body: "5% weekly cashback, faster withdrawals, and birthday bonus drops.",
        accent: "slate",
        badge: "Level 1",
        badgeColor: "sky",
      },
      {
        heading: "Gold Tier",
        body: "10% weekly cashback, higher table limits, and weekly reload boosts.",
        accent: "amber",
        badge: "Level 2",
        badgeColor: "amber",
        cta: {
          label: "Check Progress",
          to: "/profile",
          color: "amber",
        },
      },
      {
        heading: "Diamond Tier",
        body: "15% cashback, dedicated VIP host, and invitations to private tournaments.",
        accent: "purple",
        badge: "Invite Only",
        badgeColor: "purple",
        cta: {
          label: "Contact VIP Desk",
          to: "/support",
          color: "purple",
        },
      },
    ],
  },
  {
    path: "/support",
    badge: "24/7 Support",
    badgeColor: "sky",
    title: "How Can We Help?",
    subtitle:
      "Reach our player support specialists anytime for account, payment, or game assistance.",
    columns: 2,
    sections: [
      {
        heading: "Live Chat & Help Desk",
        body: "Average response time under 2 minutes for verification, deposits, and technical questions.",
        accent: "sky",
        badge: "Online Now",
        badgeColor: "sky",
        cta: {
          label: "Go to Profile",
          to: "/profile",
          color: "sky",
        },
      },
      {
        heading: "Responsible Gaming",
        body: "Set deposit limits, session reminders, or cooling-off periods directly from your account settings.",
        accent: "purple",
        badge: "Player Safety",
        badgeColor: "purple",
        cta: {
          label: "Manage Limits",
          to: "/profile",
          color: "purple",
        },
      },
    ],
  },
  {
    path: "/terms",
    badge: "Legal",
    badgeColor: "sky",
    title: "Terms & Conditions",
    subtitle: "General platform rules, account eligibility, and bonus terms.",
    columns: 1,
    sections: [
      {
        heading: "1. Account Eligibility",
        body: "Players must be at least 18 years old (or the legal gambling age in their jurisdiction) and maintain only one active account.",
        accent: "slate",
      },
      {
        heading: "2. Bonus & Wagering Rules",
        body: "Promotional funds are subject to the wagering multiplier stated on each offer card before withdrawal.",
        accent: "slate",
      },
    ],
  },
  {
    path: "/privacy",
    badge: "Privacy",
    badgeColor: "purple",
    title: "Privacy Policy",
    subtitle: "How we protect, encrypt, and process your personal data.",
    columns: 1,
    sections: [
      {
        heading: "1. Data Encryption & Security",
        body: "All account credentials and payment transactions are protected with TLS encryption and strict access controls.",
        accent: "slate",
      },
      {
        heading: "2. Your Data Rights",
        body: "You may request a copy, correction, or deletion of your personal records at any time through our support team.",
        accent: "slate",
      },
    ],
  },
];
