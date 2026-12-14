export interface UserProfile {
  id: string;
  username: string;
  email: string;
  currency: "EUR" | "USD" | "GBP";
  vipLevel: string;
}
