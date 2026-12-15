import React from "react";
import type { GameMode, SlotGame } from "../../types/game";
import { useHorizontalScroll } from "../../hooks/useHorizontalScroll";
import { SlotCard } from "./SlotCard";

interface GameCarouselRowProps {
  title: string;
  games: SlotGame[];
  rows?: 1 | 2;
  showAllCategoryLabel?: string;
  onSeeAll?: () => void;
  onLaunch: (game: SlotGame, mode: GameMode) => void;
  isLaunching: boolean;
  favoriteIds: string[];
  onToggleFavorite: (gameId: string) => void;
}

export const GameCarouselRow: React.FC<GameCarouselRowProps> = ({
  title,
  games,
  rows = 1,
  showAllCategoryLabel = "All",
  onSeeAll,
  onLaunch,
  isLaunching,
  favoriteIds,
  onToggleFavorite,
}) => {
  const { trackRef, canPrev, canNext, updateScroll, scrollTrack } =
    useHorizontalScroll({
      deps: [games, rows],
      stepRatio: 0.75,
    });

  if (games.length === 0) return null;

  const favoriteSet = new Set(favoriteIds);

  return (
    <section aria-label={title} className="w-full">
      {/* Section Header matching < > All */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-slate-100">
          {title}
        </h2>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollTrack("prev")}
            disabled={!canPrev}
            aria-label={`Previous ${title}`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 hover:text-emerald-600 disabled:cursor-not-allowed disabled:opacity-30 dark:border-transparent dark:bg-[#181c20] dark:text-slate-300 dark:hover:bg-[#23292f] dark:hover:text-emerald-400"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scrollTrack("next")}
            disabled={!canNext}
            aria-label={`Next ${title}`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 hover:text-emerald-600 disabled:cursor-not-allowed disabled:opacity-30 dark:border-transparent dark:bg-[#181c20] dark:text-slate-300 dark:hover:bg-[#23292f] dark:hover:text-emerald-400"
          >
            ›
          </button>
          {onSeeAll && (
            <button
              type="button"
              onClick={onSeeAll}
              className="ml-1 cursor-pointer rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 dark:border-transparent dark:bg-[#181c20] dark:text-slate-300 dark:hover:bg-[#23292f] dark:hover:text-white"
            >
              {showAllCategoryLabel}
            </button>
          )}
        </div>
      </div>

      {/* Horizontal Carousel Track (1 row or 2 stacked rows) */}
      <div
        ref={trackRef}
        onScroll={updateScroll}
        className={`no-scrollbar w-full overflow-x-auto scroll-smooth pb-1 ${
          rows === 2
            ? "grid grid-flow-col grid-rows-2 gap-3"
            : "flex snap-x snap-mandatory gap-3"
        }`}
      >
        {games.map((game) => (
          <div
            key={game.id}
            className="w-[220px] shrink-0 snap-start sm:w-[260px]"
          >
            <SlotCard
              game={game}
              isFavorite={favoriteSet.has(game.id)}
              onToggleFavorite={onToggleFavorite}
              onLaunch={onLaunch}
              isLaunching={isLaunching}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
