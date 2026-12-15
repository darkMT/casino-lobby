// src/features/slots/slotsApi.ts
import { casinoApi } from "../../services/api/casinoApi";
import type {
  GameCategory,
  GameVertical,
  LaunchGameRequest,
  LaunchGameResponse,
  SlotGame,
} from "../../types/game";

type SlotItemCategory = Exclude<GameCategory, "all" | "favorites">;

const VALID_ITEM_CATEGORIES = new Set<SlotItemCategory>([
  "popular",
  "megaways",
  "jackpot",
  "high-rtp",
  "table",
  "live-casino",
  "crash",
]);

interface BackendGameDTO {
  id: string;
  title: string;
  provider: string;
  thumbnail_url?: string;
  thumbnailUrl?: string;
  rtp: number;
  volatility: "Low" | "Medium" | "High";
  vertical?: GameVertical;
  categories?: string[];
  category?: string[];
  is_new?: boolean;
  isNew?: boolean;
}

const mapBackendGames = (
  raw: BackendGameDTO[] | { data: BackendGameDTO[] },
): SlotGame[] => {
  const list = Array.isArray(raw) ? raw : (raw.data ?? []);

  return list.map((item) => {
    const rawCats = Array.isArray(item.categories)
      ? item.categories
      : Array.isArray(item.category)
        ? item.category
        : [];
    const normalizedCats = rawCats
      .map((c) => c.trim().toLowerCase() as SlotItemCategory)
      .filter((c): c is SlotItemCategory => VALID_ITEM_CATEGORIES.has(c));

    const categorySet = new Set<SlotItemCategory>(normalizedCats);

    if (
      item.vertical &&
      VALID_ITEM_CATEGORIES.has(item.vertical as SlotItemCategory)
    ) {
      categorySet.add(item.vertical as SlotItemCategory);
    }

    if (item.rtp >= 96.35) {
      categorySet.add("high-rtp");
    }

    return {
      id: item.id,
      title: item.title,
      provider: item.provider,
      thumbnailUrl: item.thumbnailUrl ?? item.thumbnail_url ?? "",
      rtp: item.rtp,
      volatility: item.volatility,
      vertical: item.vertical ?? "slots",
      category: Array.from(categorySet),
      isNew: Boolean(item.isNew ?? item.is_new),
    };
  });
};

export const slotsApi = casinoApi.injectEndpoints({
  endpoints: (builder) => ({
    getSlotGames: builder.query<SlotGame[], void>({
      query: () => "/games",
      transformResponse: (
        response: SlotGame[] | BackendGameDTO[] | { data: BackendGameDTO[] },
      ): SlotGame[] => {
        return mapBackendGames(
          response as BackendGameDTO[] | { data: BackendGameDTO[] },
        );
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Games" as const, id })),
              { type: "Games", id: "LIST" },
            ]
          : [{ type: "Games", id: "LIST" }],
    }),

    launchGame: builder.mutation<LaunchGameResponse, LaunchGameRequest>({
      query: ({ gameId, mode, platform }) => ({
        url: `/games/${gameId}/launch`,
        method: "POST",
        body: {
          mode,
          currency: "EUR",
          platform,
        },
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useGetSlotGamesQuery, useLaunchGameMutation } = slotsApi;
