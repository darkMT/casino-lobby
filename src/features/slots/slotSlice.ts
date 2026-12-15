import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { GameMode, SlotGame } from "../../types/game";
import type { RootState } from "../../store/index";

export interface ActiveSession {
  game: SlotGame;
  mode: GameMode;
  launchUrl: string;
}

interface ClientShellState {
  activeSession: ActiveSession | null;
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  favoriteIds: string[];
}

const initialState: ClientShellState = {
  activeSession: null,
  sidebarCollapsed: false,
  mobileMenuOpen: false,
  favoriteIds: [],
};

const slotsSlice = createSlice({
  name: "slots",
  initialState,
  reducers: {
    openGameSession(state, action: PayloadAction<ActiveSession>) {
      state.activeSession = action.payload;
      state.mobileMenuOpen = false;
    },
    closeGameSession(state) {
      state.activeSession = null;
    },
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.mobileMenuOpen = action.payload;
    },
    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;
      const index = state.favoriteIds.indexOf(id);
      if (index === -1) {
        state.favoriteIds.push(id);
      } else {
        state.favoriteIds.splice(index, 1);
      }
    },
  },
});

export const {
  openGameSession,
  closeGameSession,
  toggleSidebar,
  setMobileMenuOpen,
  toggleFavorite,
} = slotsSlice.actions;

export const selectActiveSession = (state: RootState) =>
  state.slots.activeSession;
export const selectFavoriteIds = (state: RootState) => state.slots.favoriteIds;

export default slotsSlice.reducer;
