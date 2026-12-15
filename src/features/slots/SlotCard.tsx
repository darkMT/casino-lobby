import React, { useState } from "react";
import type { SlotGame, GameMode } from "../../types/game";
import { formatRtp, getVolatilityColor } from "../../utils/formatters";
import { Badge } from "../../components/UI/Badge";
import { Button } from "../../components/UI/Button";

interface SlotCardProps {
  game: SlotGame;
  isFavorite: boolean;
  onToggleFavorite: (gameId: string) => void;
  onLaunch: (game: SlotGame, mode: GameMode) => void;
  isLaunching: boolean;
  lazyImage?: boolean;
}

const FALLBACK_THUMB =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%25' height='100%25' fill='%230f172a'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-family='sans-serif' font-size='14'>No Preview</text></svg>";

function handleImageFallback(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  img.onerror = null;
  img.src = FALLBACK_THUMB;
}

export const SlotCard: React.FC<SlotCardProps> = ({
  game,
  isFavorite,
  onToggleFavorite,
  onLaunch,
  isLaunching,
  lazyImage = true,
}) => {
  const [isActionsOpen, setIsActionsOpen] = useState(false);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300 dark:border-slate-800/90 dark:bg-[#14181c] dark:hover:border-slate-700">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
        <img
          src={game.thumbnailUrl || FALLBACK_THUMB}
          alt={game.title}
          onError={handleImageFallback}
          loading={lazyImage ? "lazy" : "eager"}
          decoding="async"
          className="h-full w-full object-cover transition duration-300 md:group-hover:scale-105"
        />

        {game.isNew && (
          <Badge className="absolute top-2 left-2 border-amber-400 bg-amber-500 font-bold text-slate-950">
            NEW
          </Badge>
        )}

        {/* Mobile / Tablet Toggle Button (hidden on desktop md+ where hover/focus-within works) */}
        <button
          type="button"
          onClick={() => setIsActionsOpen((prev) => !prev)}
          aria-expanded={isActionsOpen}
          aria-label={
            isActionsOpen
              ? `Hide play options for ${game.title}`
              : `Show play options for ${game.title}`
          }
          className="absolute top-2 right-2 z-9 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-950/85 text-xs font-bold text-emerald-400 backdrop-blur-sm transition active:scale-95 md:hidden"
        >
          {isActionsOpen ? "✕" : "▶"}
        </button>

        {/* Launch Overlay: opens via toggle button on mobile/tablet, or hover/focus on desktop */}
        <div
          className={`absolute inset-0 z-8 flex flex-col items-center justify-center gap-2 bg-neutral-950/85 p-3 transition-opacity ${
            isActionsOpen
              ? "visible pointer-events-auto opacity-100"
              : "invisible pointer-events-none opacity-0 md:visible md:group-hover:pointer-events-auto md:group-hover:opacity-100 md:focus-within:pointer-events-auto md:focus-within:opacity-100"
          }`}
        >
          <Button
            className="w-full max-w-[140px]"
            disabled={isLaunching}
            size="sm"
            onClick={() => {
              if (isLaunching) return;
              setIsActionsOpen(false);
              onLaunch(game, "real");
            }}
          >
            {isLaunching ? "Launching..." : "Real"}
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="w-full max-w-[140px]"
            disabled={isLaunching}
            onClick={() => {
              if (isLaunching) return;
              setIsActionsOpen(false);
              onLaunch(game, "demo");
            }}
          >
            {isLaunching ? "Launching..." : "Demo"}
          </Button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-left text-sm font-bold text-slate-900 dark:text-white">
              {game.title}
            </h3>
            <p className="truncate text-left text-xs text-slate-500 dark:text-slate-400">
              {game.provider}
            </p>
          </div>
          <button
            type="button"
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Remove ${game.title} from favorites`
                : `Add ${game.title} to favorites`
            }
            onClick={() => onToggleFavorite(game.id)}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-amber-500 transition hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none dark:text-amber-400 dark:hover:bg-slate-800"
          >
            <svg
              viewBox="0 0 24 24"
              className={`h-4 w-4 transition-transform active:scale-90 ${
                isFavorite ? "fill-current" : "fill-none"
              }`}
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
              />
            </svg>
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-1">
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
            {formatRtp(game.rtp)}
          </span>
          <Badge className={getVolatilityColor(game.volatility)}>
            {game.volatility}
          </Badge>
        </div>
      </div>
    </article>
  );
};
