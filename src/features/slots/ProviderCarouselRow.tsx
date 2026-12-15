import React from "react";
import { useHorizontalScroll } from "../../hooks/useHorizontalScroll";
import type { SlotGame } from "../../types/game";
import {
  CASINO_PROVIDERS,
  type ProviderItem,
} from "./providerCarouselRow.constants";

interface ProviderCarouselRowProps {
  providers?: ProviderItem[];
  games?: SlotGame[];
  selectedProvider?: string;
  onSelectProvider: (providerName: string) => void;
  onSeeAll?: () => void;
}

export const ProviderCarouselRow: React.FC<ProviderCarouselRowProps> = ({
  providers = CASINO_PROVIDERS,
  games,
  selectedProvider = "",
  onSelectProvider,
  onSeeAll,
}) => {
  const { trackRef, canPrev, canNext, updateScroll, scrollTrack } =
    useHorizontalScroll({
      deps: [providers],
      stepRatio: 0.75,
    });

  const liveCounts = new Map<string, number>();
  if (games) {
    for (const game of games) {
      liveCounts.set(game.provider, (liveCounts.get(game.provider) ?? 0) + 1);
    }
  }

  return (
    <section aria-label="Game providers" className="w-full">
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

      <div
        ref={trackRef}
        onScroll={updateScroll}
        className="no-scrollbar flex w-full snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-smooth pb-1"
      >
        {providers.map((provider) => {
          const isSelected = selectedProvider === provider.name;
          const count = games
            ? (liveCounts.get(provider.name) ?? 0)
            : provider.gameCount;

          return (
            <button
              key={provider.id}
              type="button"
              aria-pressed={isSelected}
              aria-label={`${provider.name}, ${count} games`}
              onClick={() => onSelectProvider(provider.name)}
              className={`group flex w-[140px] shrink-0 cursor-pointer snap-start flex-col items-center justify-center rounded-lg border px-3 py-3 text-center transition sm:w-[165px] ${
                isSelected
                  ? "border-emerald-500 bg-emerald-500/10 dark:border-emerald-400 dark:bg-emerald-500/15"
                  : "border-slate-200 bg-white hover:border-emerald-500/50 hover:bg-slate-50 dark:border-slate-800/90 dark:bg-[#14181c] dark:hover:border-emerald-500/40 dark:hover:bg-[#191f24]"
              }`}
            >
              <span
                className={`max-w-full truncate text-xs font-extrabold tracking-wider transition ${
                  isSelected
                    ? "text-emerald-700 dark:text-emerald-400"
                    : "text-slate-800 group-hover:text-emerald-600 dark:text-slate-200 dark:group-hover:text-emerald-400"
                }`}
              >
                {provider.tag}
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                {count} {count === 1 ? "game" : "games"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
