export interface ProviderItem {
  id: string;
  name: string;
  tag: string;
  gameCount: number;
}

export const CASINO_PROVIDERS: ProviderItem[] = [
  {
    id: "pragmatic-play",
    name: "Pragmatic Play",
    tag: "PRAGMATIC",
    gameCount: 48,
  },
  {
    id: "netent",
    name: "NetEnt",
    tag: "NETENT",
    gameCount: 36,
  },
  {
    id: "big-time-gaming",
    name: "Big Time Gaming",
    tag: "BTG",
    gameCount: 22,
  },
  {
    id: "playn-go",
    name: "Play'n GO",
    tag: "PLAY'N GO",
    gameCount: 41,
  },
  {
    id: "hacksaw-gaming",
    name: "Hacksaw Gaming",
    tag: "HACKSAW",
    gameCount: 29,
  },
  {
    id: "nolimit-city",
    name: "Nolimit City",
    tag: "NOLIMIT",
    gameCount: 25,
  },
  {
    id: "red-tiger",
    name: "Red Tiger",
    tag: "RED TIGER",
    gameCount: 34,
  },
  {
    id: "evolution",
    name: "Evolution",
    tag: "EVOLUTION",
    gameCount: 19,
  },
  {
    id: "games-global",
    name: "Games Global",
    tag: "GAMES GLOBAL",
    gameCount: 52,
  },
  {
    id: "push-gaming",
    name: "Push Gaming",
    tag: "PUSH",
    gameCount: 18,
  },
  {
    id: "relax-gaming",
    name: "Relax Gaming",
    tag: "RELAX",
    gameCount: 31,
  },
  {
    id: "playtech",
    name: "Playtech",
    tag: "PLAYTECH",
    gameCount: 44,
  },
  {
    id: "reel-kingdom",
    name: "Reel Kingdom",
    tag: "REEL KINGDOM",
    gameCount: 16,
  },
  {
    id: "elk-studios",
    name: "ELK Studios",
    tag: "ELK",
    gameCount: 21,
  },
];
