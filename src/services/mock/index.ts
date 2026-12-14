import type { SlotGame } from "../../types/game";
import { MOCK_SLOT_GAMES } from "./mockGames";
import { MOCK_TABLE_GAMES } from "./tableGames";
import { MOCK_LIVE_CASINO_GAMES } from "./liveCasinoGames";
import { MOCK_CRASH_GAMES } from "./crashGames";

export const ALL_MOCK_GAMES: SlotGame[] = [
  ...MOCK_SLOT_GAMES,
  ...MOCK_TABLE_GAMES,
  ...MOCK_LIVE_CASINO_GAMES,
  ...MOCK_CRASH_GAMES,
];

export {
  MOCK_SLOT_GAMES,
  MOCK_TABLE_GAMES,
  MOCK_LIVE_CASINO_GAMES,
  MOCK_CRASH_GAMES,
};
