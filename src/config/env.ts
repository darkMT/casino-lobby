export const ENV = {
  API_BASE_URL:
    import.meta.env.VITE_API_BASE_URL || "https://api.yourcasino.com/v1",
  // Set VITE_USE_MOCK_API=false in your .env file once real APIs are live
  USE_MOCK_API: import.meta.env.VITE_USE_MOCK_API !== "false",
};
