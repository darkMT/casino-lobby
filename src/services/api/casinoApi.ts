// src/services/api/casinoApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { ENV } from "../../config/env";
import { ALL_MOCK_GAMES } from "../mock/index";
import type { LaunchGameResponse } from "../../types/game";
import type { UserProfile } from "../../types/profile";

let mockProfile: UserProfile = {
  id: "user_101",
  username: "PlayerOne",
  email: "player@example.com",
  currency: "EUR",
  vipLevel: "Gold",
};

const rawBaseQuery = fetchBaseQuery({
  baseUrl: ENV.API_BASE_URL,
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("session_token");
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    headers.set("Content-Type", "application/json");
    return headers;
  },
});

const hybridBaseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  if (ENV.USE_MOCK_API) {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const url = typeof args === "string" ? args : args.url;

    if (url === "/games") {
      return { data: ALL_MOCK_GAMES };
    }

    if (url === "/profile") {
      const method = typeof args === "string" ? "GET" : (args.method ?? "GET");

      if (method === "PATCH" && typeof args !== "string" && args.body) {
        mockProfile = {
          ...mockProfile,
          ...(args.body as Partial<UserProfile>),
        };
      }

      return { data: mockProfile };
    }

    if (url.endsWith("/launch") && typeof args !== "string") {
      const gameId = url.split("/")[2] ?? "unknown";
      const body = (args.body ?? {}) as { mode?: "demo" | "real" };
      const mode = body.mode ?? "demo";

      const response: LaunchGameResponse = {
        launchUrl: `https://mock-aggregator.example.com/launch/${gameId}?mode=${mode}&currency=EUR`,
        sessionId: `sess_${Date.now()}`,
      };

      return { data: response };
    }

    return {
      error: {
        status: 404,
        data: { message: `Unhandled mock route: ${url}` },
      },
    };
  }

  return rawBaseQuery(args, api, extraOptions);
};

export const casinoApi = createApi({
  reducerPath: "casinoApi",
  baseQuery: hybridBaseQuery,
  tagTypes: ["Games", "Profile"],
  endpoints: () => ({}),
});
