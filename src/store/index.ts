import { configureStore, type Middleware } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import slotsReducer, { toggleFavorite } from "../features/slots/slotSlice";
import { casinoApi } from "../services/api/casinoApi";

const FAVORITES_STORAGE_KEY = "casino_lobby_favorites";

function loadPersistedFavoriteIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (
      Array.isArray(parsed) &&
      parsed.every((item): item is string => typeof item === "string")
    ) {
      return parsed;
    }
  } catch {
    // Ignore malformed JSON or restricted storage access
  }
  return [];
}

const favoritesStorageMiddleware: Middleware =
  (store) => (next) => (action) => {
    const result = next(action);
    if (toggleFavorite.match(action) && typeof window !== "undefined") {
      try {
        const nextIds = store.getState().slots.favoriteIds;
        window.localStorage.setItem(
          FAVORITES_STORAGE_KEY,
          JSON.stringify(nextIds),
        );
      } catch {
        // Ignore storage quota or private-browsing errors
      }
    }
    return result;
  };

const preloadedFavoriteIds = loadPersistedFavoriteIds();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    slots: slotsReducer,
    [casinoApi.reducerPath]: casinoApi.reducer,
  },
  preloadedState:
    preloadedFavoriteIds.length > 0
      ? {
          slots: {
            ...slotsReducer(undefined, { type: "@@INIT" }),
            favoriteIds: preloadedFavoriteIds,
          },
        }
      : undefined,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(casinoApi.middleware)
      .concat(favoritesStorageMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
