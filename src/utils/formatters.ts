export const formatRtp = (rtp: number): string => `${rtp.toFixed(2)}% RTP`;

export const getVolatilityColor = (volatility: string): string => {
  switch (volatility) {
    case "High":
      return "text-rose-400 bg-rose-500/10 border-rose-500/20";
    case "Medium":
      return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    default:
      return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
  }
};
