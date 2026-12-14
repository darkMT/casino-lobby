import type { FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { MOCK_SLOT_GAMES } from "./mockGames";
import type { LaunchGameRequest } from "../../types/game";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function mockBaseQuery(args: string | FetchArgs) {
  await sleep(450); // Simulate realistic network latency

  const url = typeof args === "string" ? args : args.url;
  const method = typeof args === "string" ? "GET" : args.method || "GET";

  if (url === "/games/slots" && method === "GET") {
    return { data: MOCK_SLOT_GAMES };
  }

  if (url === "/games/launch" && method === "POST") {
    const body = (
      typeof args !== "string" ? args.body : {}
    ) as LaunchGameRequest;
    return {
      data: {
        launchUrl: `https://mock-game-server.local/play/${body.gameId}?mode=${body.mode}`,
        sessionToken: `mock-jwt-${Date.now()}`,
      },
    };
  }

  const error: FetchBaseQueryError = {
    status: 404,
    data: { message: `Mock endpoint not found: ${method} ${url}` },
  };
  return { error };
}
