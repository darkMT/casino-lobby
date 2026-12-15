import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface DemoUser {
  id: string;
  username: string;
  email: string;
  balance: number;
  currency: string;
}

interface AuthState {
  user: DemoUser | null;
  isModalOpen: boolean;
}

const DEFAULT_DEMO_USER: DemoUser = {
  id: "usr-demo-101",
  username: "player_demo",
  email: "demo.player@casinolobby.local",
  balance: 1250.0,
  currency: "EUR",
};

const initialState: AuthState = {
  user: null,
  isModalOpen: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    openAuthModal(state) {
      state.isModalOpen = true;
    },
    closeAuthModal(state) {
      state.isModalOpen = false;
    },
    loginDummyUser(
      state,
      action: PayloadAction<{ email?: string; username?: string } | undefined>,
    ) {
      const email = action.payload?.email?.trim() || DEFAULT_DEMO_USER.email;
      const derivedName =
        action.payload?.username?.trim() ||
        email.split("@")[0] ||
        DEFAULT_DEMO_USER.username;

      state.user = {
        ...DEFAULT_DEMO_USER,
        username: derivedName,
        email,
      };
      state.isModalOpen = false;
    },
    logoutDummyUser(state) {
      state.user = null;
    },
  },
});

export const {
  openAuthModal,
  closeAuthModal,
  loginDummyUser,
  logoutDummyUser,
} = authSlice.actions;

export default authSlice.reducer;
