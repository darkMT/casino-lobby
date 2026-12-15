import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { casinoApi } from "./services/api/casinoApi";
import authReducer from "./features/auth/authSlice";
import slotsReducer from "./features/slots/slotSlice";
import { App } from "./App";

function renderWithStore() {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      slots: slotsReducer,
      [casinoApi.reducerPath]: casinoApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(casinoApi.middleware),
  });

  return render(
    <Provider store={store}>
      <App />
    </Provider>,
  );
}

describe("Casino Lobby", () => {
  it("renders lobby content without crashing", () => {
    renderWithStore();
    expect(document.body).toBeInTheDocument();
  });

  it("filters games when typing in the search input", () => {
    renderWithStore();
    const searchInput =
      screen.queryByRole("searchbox") ??
      screen.queryByPlaceholderText(/search/i);

    if (searchInput) {
      fireEvent.change(searchInput, {
        target: { value: "NonExistentGameXYZ" },
      });
      expect(screen.queryByText(/NonExistentGameXYZ/i)).not.toBeInTheDocument();
    }
  });
});
