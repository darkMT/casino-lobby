import React, { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { ENV } from "../../config/env";
import { openAuthModal } from "../auth/authSlice";
import { closeGameSession, openGameSession, toggleFavorite } from "./slotSlice";
import { useLaunchGameMutation } from "../../features/slots/slotsApi";
import type { GameMode } from "../../types/game";

export const GameModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeSession = useAppSelector((state) => state.slots.activeSession);
  const favoriteIds = useAppSelector((state) => state.slots.favoriteIds);
  const user = useAppSelector((state) => state.auth.user);
  const [launchGame, { isLoading: isSwitchingMode }] = useLaunchGameMutation();
  const [pendingMode, setPendingMode] = useState<GameMode | null>(null);
  const [switchError, setSwitchError] = useState<string | null>(null);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const activeSessionRef = useRef(activeSession);

  useEffect(() => {
    activeSessionRef.current = activeSession;
  }, [activeSession]);

  useEffect(() => {
    if (!activeSession) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    modalRef.current?.focus();

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSwitchError(null);
        dispatch(closeGameSession());
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [activeSession, dispatch]);

  if (!activeSession) return null;

  const { game, mode, launchUrl } = activeSession;
  const isFavorite = favoriteIds.includes(game.id);

  const handleCloseModal = () => {
    setSwitchError(null);
    dispatch(closeGameSession());
  };

  const handleSwitchMode = async (nextMode: GameMode) => {
    if (nextMode === mode || isSwitchingMode) return;

    if (nextMode === "real" && !user) {
      dispatch(openAuthModal());
      return;
    }

    const targetGameId = game.id;
    const platform = window.innerWidth < 768 ? "mobile" : "desktop";
    setPendingMode(nextMode);
    setSwitchError(null);

    try {
      const response = await launchGame({
        gameId: targetGameId,
        mode: nextMode,
        platform,
      }).unwrap();

      // Guard against the modal closing or switching games while in flight
      if (activeSessionRef.current?.game.id !== targetGameId) return;

      dispatch(
        openGameSession({
          game,
          mode: nextMode,
          launchUrl: response.launchUrl,
        }),
      );
    } catch {
      if (activeSessionRef.current?.game.id === targetGameId) {
        setSwitchError(
          `Unable to switch to ${nextMode} mode. Please try again.`,
        );
      }
    } finally {
      setPendingMode(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={game.title}
      className="animate-backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-1.5 backdrop-blur-xs sm:p-4 dark:bg-black/80"
      onClick={handleCloseModal}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        key={activeSession.game.id}
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-pop flex h-[calc(100dvh-0.75rem)] max-h-[calc(100dvh-0.75rem)] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl outline-none sm:h-[82vh] sm:max-h-[90vh] sm:rounded-2xl dark:border-slate-800 dark:bg-[#111519]"
      >
        <div className="flex shrink-0 items-start justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5 sm:items-center sm:px-4 sm:py-3 dark:border-slate-800/90 dark:bg-[#151a1f]">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                {game.title}
              </h2>
              <span className="shrink-0 rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 uppercase dark:text-emerald-400">
                {mode}
              </span>
            </div>
            <p className="truncate text-left text-[11px] text-slate-500 sm:text-xs dark:text-slate-400">
              {game.provider} • RTP {game.rtp}% • {game.volatility} Volatility
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div className="flex w-fit shrink-0 self-start rounded-lg border border-slate-200 bg-slate-200/70 p-0.5 text-[11px] font-bold sm:self-center dark:border-slate-800 dark:bg-[#0d1013]">
              <button
                type="button"
                disabled={isSwitchingMode}
                onClick={() => handleSwitchMode("demo")}
                className={`shrink-0 cursor-pointer rounded-md px-2 py-0.5 whitespace-nowrap transition sm:px-2.5 ${
                  mode === "demo"
                    ? "bg-emerald-500 text-slate-950 shadow-xs dark:bg-emerald-500 dark:text-slate-950 dark:shadow-none"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                Demo
              </button>
              <button
                type="button"
                disabled={isSwitchingMode}
                onClick={() => handleSwitchMode("real")}
                className={`shrink-0 cursor-pointer rounded-md px-2 py-0.5 whitespace-nowrap transition sm:px-2.5 ${
                  mode === "real"
                    ? "bg-emerald-500 text-slate-950"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                Real
              </button>
            </div>

            <button
              type="button"
              onClick={() => dispatch(toggleFavorite(game.id))}
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
              aria-pressed={isFavorite}
              title={isFavorite ? "Remove from favorites" : "Add to favorites"}
              className={`flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition ${
                isFavorite
                  ? "border-amber-500/40 bg-amber-500/15 text-amber-500 hover:bg-amber-500/25 dark:text-amber-400"
                  : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-amber-500 dark:border-slate-800 dark:bg-[#1c2228] dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-amber-400"
              }`}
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

            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Close game modal"
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-600 transition hover:border-slate-300 hover:text-slate-950 dark:border-slate-800 dark:bg-[#1c2228] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>

        {switchError && (
          <div
            role="alert"
            className="flex items-center justify-between border-b border-red-500/30 bg-red-950/60 px-4 py-1.5 text-xs text-red-200"
          >
            <span>{switchError}</span>
            <button
              type="button"
              onClick={() => setSwitchError(null)}
              className="cursor-pointer font-semibold underline hover:text-white"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Game stage remains dark in both themes for optimal canvas contrast */}
        <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#0b0e11] via-[#10151a] to-[#0b0e11]">
          {isSwitchingMode ? (
            <p className="text-xs font-semibold text-slate-400">
              Starting {pendingMode ?? mode} session...
            </p>
          ) : ENV.USE_MOCK_API ? (
            <div className="flex flex-col items-center justify-center p-4 text-center sm:p-6">
              <img
                src={game.thumbnailUrl}
                alt={game.title}
                className="mb-4 h-32 w-48 rounded-xl border border-slate-800 object-cover shadow-lg sm:h-44 sm:w-64"
              />
              <p className="text-xs font-bold tracking-wider text-emerald-400 uppercase">
                {mode === "demo"
                  ? "Free Play Session Active"
                  : "Real Money Session Active"}
              </p>
              <p className="mt-1 max-w-md text-xs text-slate-400 sm:text-sm">
                Connected to{" "}
                <span className="font-semibold text-slate-200">
                  {game.provider}
                </span>{" "}
                lobby container.
              </p>
              <p className="mt-2 max-w-full truncate rounded border border-slate-800/80 bg-[#14191e] px-2.5 py-1 font-mono text-[10px] text-slate-500">
                {launchUrl}
              </p>
            </div>
          ) : (
            <iframe
              key={`${game.id}-${mode}-${launchUrl}`}
              src={launchUrl}
              title={game.title}
              allow="autoplay; fullscreen; encrypted-media"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              allowFullScreen
              className="h-full w-full border-0"
            />
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-3 py-2.5 sm:px-4 dark:border-slate-800/90 dark:bg-[#151a1f]">
          <span className="text-[11px] text-slate-500 sm:text-xs dark:text-slate-400">
            Press{" "}
            <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] text-slate-700 dark:border-transparent dark:bg-slate-800 dark:text-slate-200">
              ESC
            </kbd>{" "}
            or tap outside to exit
          </span>
          <button
            type="button"
            onClick={handleCloseModal}
            className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs text font-bold text-slate-800 transition hover:bg-slate-100 dark:border-transparent dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Back to Lobby
          </button>
        </div>
      </div>
    </div>
  );
};
