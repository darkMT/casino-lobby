import React, { useState } from "react";
import type { GameMode, SlotGame } from "../../types/game";

interface VideoSpotlightSectionProps {
  games: SlotGame[];
  onLaunchGame: (game: SlotGame, mode: GameMode) => void;
  launchingGameId?: string | null;
}

const WIN_HIGHLIGHTS = [
  "MEGA WIN 11,798.78",
  "SUPER WIN 8,420.50",
  "EPIC WIN 15,310.00",
];

const FALLBACK_THUMB =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%25' height='100%25' fill='%231e293b'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-family='sans-serif' font-size='16'>Game Preview</text></svg>";

function handleImageFallback(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  img.onerror = null;
  img.src = FALLBACK_THUMB;
}

export const VideoSpotlightSection: React.FC<VideoSpotlightSectionProps> = ({
  games,
  onLaunchGame,
  launchingGameId = null,
}) => {
  const popular = games.filter((game) => game.category.includes("popular"));
  const spotlightGames = (popular.length >= 3 ? popular : games).slice(0, 3);

  const [selectedIndex, setSelectedIndex] = useState(0);

  const safeIndex =
    selectedIndex >= 0 && selectedIndex < spotlightGames.length
      ? selectedIndex
      : 0;

  const activeGame = spotlightGames[safeIndex];
  if (!activeGame) return null;

  const isLaunchingActive = launchingGameId === activeGame.id;
  const activeWinLabel =
    WIN_HIGHLIGHTS[safeIndex % WIN_HIGHLIGHTS.length] ?? WIN_HIGHLIGHTS[0];

  return (
    <section
      aria-label="Video spotlight"
      className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-3.5 transition-colors sm:p-4 lg:grid-cols-12 dark:border-slate-800/80 dark:bg-[#14181c]"
    >
      {/* Left: Clickable Big Spotlight Button (remains dark for media overlay contrast) */}
      <button
        type="button"
        disabled={Boolean(launchingGameId)}
        onClick={() => onLaunchGame(activeGame, "demo")}
        className="group relative flex min-h-[210px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-slate-300 bg-gradient-to-r from-[#2e2620] via-[#1c1a27] to-[#13111c] p-4 text-left transition hover:border-amber-500/60 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none disabled:cursor-wait disabled:opacity-75 sm:min-h-[245px] sm:p-5 lg:col-span-8 dark:border-slate-800/90 dark:hover:border-amber-400/50"
      >
        <img
          src={activeGame.thumbnailUrl || FALLBACK_THUMB}
          alt={activeGame.title}
          onError={handleImageFallback}
          className="absolute inset-0 h-full w-full object-cover opacity-35 transition duration-500 group-hover:scale-105 group-hover:opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25" />

        {/* Top Row */}
        <div className="relative z-10 flex w-full items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md bg-amber-500 px-3 py-1.5 text-[11px] font-extrabold tracking-wide text-slate-950 uppercase shadow">
            Video Spotlight
          </span>

          <span className="rounded-md border border-white/10 bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-sm">
            {activeGame.title} • {activeGame.provider}
          </span>
        </div>

        {/* Bottom Center */}
        <div className="relative z-10 mt-auto w-full pt-8 text-center">
          <p className="text-xl font-extrabold tracking-tight text-amber-400 drop-shadow sm:text-2xl md:text-3xl">
            {activeWinLabel}
          </p>
          <p className="mt-1 text-xs text-slate-300 sm:text-sm">
            {isLaunchingActive ? (
              "Launching demo session..."
            ) : (
              <>
                Highlighted feature multipliers from today's top spins — click
                to play{" "}
                <span className="font-semibold text-white">
                  {activeGame.title}
                </span>
              </>
            )}
          </p>
        </div>
      </button>

      {/* Right: 3 Stacked Game Selector Items (Sibling Buttons, Not Nested) */}
      <div className="flex flex-col justify-between gap-2.5 lg:col-span-4">
        {spotlightGames.map((game, index) => {
          const isSelected = index === safeIndex;
          const isLaunching = launchingGameId === game.id;

          return (
            <div
              key={game.id}
              className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 transition ${
                isSelected
                  ? "border-amber-500/60 bg-amber-50/60 shadow-sm dark:border-amber-400/50 dark:bg-[#191f24] dark:shadow-md dark:shadow-emerald-950/30"
                  : "border-slate-200 bg-slate-50/70 hover:border-amber-500/60 hover:bg-slate-100 dark:border-slate-800/90 dark:bg-[#14181c] dark:hover:border-amber-400/50 dark:hover:bg-[#191f24]"
              }`}
            >
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedIndex(index)}
                className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg text-left focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
              >
                <img
                  src={game.thumbnailUrl || FALLBACK_THUMB}
                  alt={game.title}
                  onError={handleImageFallback}
                  className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-slate-700/70"
                />
                <div className="min-w-0">
                  <h3 className="truncate text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                    {game.title}
                  </h3>
                  <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {game.provider}
                  </p>
                </div>
              </button>

              <button
                type="button"
                disabled={Boolean(launchingGameId)}
                onClick={() => onLaunchGame(game, "demo")}
                className="shrink-0 cursor-pointer rounded-lg border border-emerald-600/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-500 hover:text-slate-950 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none disabled:cursor-wait disabled:opacity-50 dark:border-emerald-500/30 dark:text-emerald-400"
              >
                {isLaunching ? "..." : "Demo"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
