// src/features/slots/ProviderCarouselRow.tsx
import React from "react";
import { useHorizontalScroll } from "../../hooks/useHorizontalScroll";

export interface ProviderItem {
  id: string;
  name: string;
  tag: string;
  gameCount: number;
}

export const CASINO_PROVIDERS: ProviderItem[] = [
  {
    id: "pragmatic-play",
    name: "Pragmatic Play",
    tag: "PRAGMATIC",
    gameCount: 48,
  },
  {
    id: "netent",
    name: "NetEnt",
    tag: "NETENT",
    gameCount: 36,
  },
  {
    id: "big-time-gaming",
    name: "Big Time Gaming",
    tag: "BTG",
    gameCount: 22,
  },
  {
    id: "playn-go",
    name: "Play'n GO",
    tag: "PLAY'N GO",
    gameCount: 41,
  },
  {
    id: "hacksaw-gaming",
    name: "Hacksaw Gaming",
    tag: "HACKSAW",
    gameCount: 29,
  },
  {
    id: "nolimit-city",
    name: "Nolimit City",
    tag: "NOLIMIT",
    gameCount: 25,
  },
  {
    id: "red-tiger",
    name: "Red Tiger",
    tag: "RED TIGER",
    gameCount: 34,
  },
  {
    id: "evolution",
    name: "Evolution",
    tag: "EVOLUTION",
    gameCount: 19,
  },
  {
    id: "games-global",
    name: "Games Global",
    tag: "GAMES GLOBAL",
    gameCount: 52,
  },
  {
    id: "push-gaming",
    name: "Push Gaming",
    tag: "PUSH",
    gameCount: 18,
  },
  {
    id: "relax-gaming",
    name: "Relax Gaming",
    tag: "RELAX",
    gameCount: 31,
  },
  {
    id: "playtech",
    name: "Playtech",
    tag: "PLAYTECH",
    gameCount: 44,
  },
  {
    id: "reel-kingdom",
    name: "Reel Kingdom",
    tag: "REEL KINGDOM",
    gameCount: 16,
  },
  {
    id: "elk-studios",
    name: "ELK Studios",
    tag: "ELK",
    gameCount: 21,
  },
];

interface ProviderCarouselRowProps {
  providers?: ProviderItem[];
  selectedProvider?: string;
  onSelectProvider: (providerName: string) => void;
  onSeeAll?: () => void;
}

export const ProviderCarouselRow: React.FC<ProviderCarouselRowProps> = ({
  providers = CASINO_PROVIDERS,
  selectedProvider = "",
  onSelectProvider,
  onSeeAll,
}) => {
  const { trackRef, canPrev, canNext, updateScroll, scrollTrack } =
    useHorizontalScroll({
      deps: [providers],
      stepRatio: 0.75,
    });

  return (
    <section aria-label="Game providers" className="w-full">
      {/* Header matching GameCarouselRow (< > All) */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <h2 className="font-sans text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-slate-100">
          Provider List
        </h2>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollTrack("prev")}
            disabled={!canPrev}
            aria-label="Previous providers"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-slate-200 bg-white text-xs text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 hover:text-emerald-600 disabled:cursor-not-allowed disabled:opacity-30 dark:border-transparent dark:bg-[#181c20] dark:text-slate-300 dark:hover:bg-[#23292f] dark:hover:text-emerald-400"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scrollTrack("next")}
            disabled={!canNext}
            aria-label="Next providers"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-slate-200 bg-white text-xs text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 hover:text-emerald-600 disabled:cursor-not-allowed disabled:opacity-30 dark:border-transparent dark:bg-[#181c20] dark:text-slate-300 dark:hover:bg-[#23292f] dark:hover:text-emerald-400"
          >
            ›
          </button>
          {onSeeAll && (
            <button
              type="button"
              onClick={onSeeAll}
              className="ml-1 cursor-pointer rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950 dark:border-transparent dark:bg-[#181c20] dark:text-slate-300 dark:hover:bg-[#23292f] dark:hover:text-white"
            >
              All
            </button>
          )}
        </div>
      </div>

      {/* Horizontal Provider Strip */}
      <div
        ref={trackRef}
        onScroll={updateScroll}
        className="no-scrollbar flex w-full snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-smooth pb-1"
      >
        {providers.map((provider) => {
          const isSelected = selectedProvider === provider.name;
          return (
            <button
              key={provider.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectProvider(provider.name)}
              className={`group flex w-[140px] shrink-0 cursor-pointer snap-start flex-col items-center justify-center rounded-lg border px-3 py-3 text-center transition sm:w-[165px] ${
                isSelected
                  ? "border-emerald-500 bg-emerald-500/10 dark:border-emerald-400 dark:bg-emerald-500/15"
                  : "border-slate-200 bg-white hover:border-emerald-500/50 hover:bg-slate-50 dark:border-slate-800/90 dark:bg-[#14181c] dark:hover:border-emerald-500/40 dark:hover:bg-[#191f24]"
              }`}
            >
              <span
                className={`truncate text-xs font-extrabold tracking-wider transition ${
                  isSelected
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-slate-800 group-hover:text-emerald-600 dark:text-slate-200 dark:group-hover:text-emerald-400"
                }`}
              >
                {provider.tag}
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                {provider.gameCount} games
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
