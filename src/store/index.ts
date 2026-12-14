import { configureStore } from "@reduxjs/toolkit";
import slotsReducer from "../features/slots/slotSlice";
import { casinoApi } from "../services/api/casinoApi";

export const store = configureStore({
  reducer: {
    slots: slotsReducer,
    [casinoApi.reducerPath]: casinoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(casinoApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
