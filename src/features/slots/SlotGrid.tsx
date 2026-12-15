import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { openAuthModal } from "../auth/authSlice";
import { openGameSession, toggleFavorite } from "./slotSlice";
import { useGetSlotGamesQuery, useLaunchGameMutation } from "./slotsApi";
import { LOBBY_ROUTES } from "../../config/navigation";
import { LobbyBannerCarousel } from "./LobbyBannerCarousel";
import { GameCarouselRow } from "./GameCarouselRow";
import { ProviderCarouselRow } from "./ProviderCarouselRow";
import { VideoSpotlightSection } from "./VideoSpotlightSection";
import { VirtualizedSlotGrid } from "./VirtualizedSlotGrid";
import type { GameCategory, SlotGame, GameMode } from "../../types/game";

interface SlotGridProps {
  category: GameCategory;
}

export const SlotGrid: React.FC<SlotGridProps> = ({ category }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const favoriteIds = useAppSelector((state) => state.slots.favoriteIds);
  const user = useAppSelector((state) => state.auth.user);

  const query = searchParams.get("q") ?? "";
  const selectedProvider = searchParams.get("provider") ?? "";

  const {
    data: games = [],
    isLoading,
    isError,
    refetch,
  } = useGetSlotGamesQuery();

  const [launchGame, { isLoading: isLaunching, originalArgs: launchingArgs }] =
    useLaunchGameMutation();

  function handleSearchChange(nextQuery: string) {
    const next = new URLSearchParams(searchParams);
    if (nextQuery.trim()) {
      next.set("q", nextQuery);
    } else {
      next.delete("q");
    }
    setSearchParams(next, { replace: true });
  }

  function handleProviderChange(provider: string) {
    const next = new URLSearchParams(searchParams);
    if (provider && provider !== selectedProvider) {
      next.set("provider", provider);
    } else {
      next.delete("provider");
    }
    setSearchParams(next, { replace: true });
  }

  function handleClearProvider() {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete("provider");
        return next;
      },
      { replace: true },
    );
  }

  const launchingGameId = isLaunching ? (launchingArgs?.gameId ?? null) : null;

  const handleLaunch = async (game: SlotGame, mode: GameMode) => {
    if (isLaunching) return;

    if (mode === "real" && !user) {
      dispatch(openAuthModal());
      return;
    }

    const platform = window.innerWidth < 768 ? "mobile" : "desktop";

    try {
      const response = await launchGame({
        gameId: game.id,
        mode,
        platform,
      }).unwrap();

      dispatch(
        openGameSession({
          game,
          mode,
          launchUrl: response.launchUrl,
        }),
      );
    } catch {
      dispatch(
        openGameSession({
          game,
          mode,
          launchUrl: `/play/${game.id}?mode=${mode}&platform=${platform}`,
        }),
      );
    }
  };

  const handleToggleFavorite = (gameId: string) => {
    dispatch(toggleFavorite(gameId));
  };

  const normalizedQuery = query.trim().toLowerCase();

  const favoriteSet = new Set(favoriteIds);

  const filteredGames = games.filter((game) => {
    const matchesCategory =
      category === "all"
        ? true
        : category === "favorites"
          ? favoriteSet.has(game.id)
          : game.category.includes(category);

    const matchesProvider =
      !selectedProvider || game.provider === selectedProvider;

    const matchesQuery =
      !normalizedQuery ||
      game.title.toLowerCase().includes(normalizedQuery) ||
      game.provider.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesProvider && matchesQuery;
  });

  const lobbySections =
    category !== "all" || normalizedQuery || selectedProvider
      ? []
      : LOBBY_ROUTES.filter(
          (route) => route.showInSidebar && route.category !== "all",
        )
          .map((route) => {
            if (route.category === "all") {
              return { ...route, items: [] as SlotGame[] };
            }
            if (route.category === "favorites") {
              return {
                ...route,
                items: games.filter((game) => favoriteSet.has(game.id)),
              };
            }
            const slotCategory = route.category;
            return {
              ...route,
              items: games.filter((game) =>
                game.category.includes(slotCategory),
              ),
            };
          })
          .filter((section) => section.items.length > 0);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="aspect-[4/3] animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800/70"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-red-200 bg-red-50 p-6 text-center transition-colors dark:border-red-500/30 dark:bg-red-950/20"
      >
        <p className="text-sm font-medium text-red-700 dark:text-red-200">
          Failed to load games.
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-3 cursor-pointer rounded-lg border border-red-300 bg-red-100 px-4 py-2 text-sm font-semibold text-red-800 transition hover:bg-red-200 dark:border-transparent dark:bg-red-500/20 dark:text-red-100 dark:hover:bg-red-500/30"
        >
          Retry
        </button>
      </div>
    );
  }

  const isSectionScrollerView =
    category === "all" && !normalizedQuery && !selectedProvider;

  return (
    <section aria-label="Game catalog" className="space-y-6">
      {/* Top Promotional Banners */}
      {isSectionScrollerView && <LobbyBannerCarousel />}

      {/* Search & Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search games or providers..."
            aria-label="Search games"
            className="w-full max-w-sm rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 transition-colors outline-none placeholder:text-slate-400 focus:border-emerald-500 sm:w-72 dark:border-slate-700 dark:bg-transparent dark:text-white dark:placeholder:text-slate-400 dark:focus:border-emerald-400"
          />

          {selectedProvider && (
            <button
              type="button"
              onClick={handleClearProvider}
              aria-label={`Clear ${selectedProvider} provider filter`}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none dark:text-emerald-300"
            >
              <span>Provider: {selectedProvider}</span>
              <span aria-hidden="true">✕</span>
            </button>
          )}
        </div>

        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {filteredGames.length} {filteredGames.length === 1 ? "game" : "games"}
        </span>
      </div>

      {isSectionScrollerView ? (
        <div className="space-y-8">
          {lobbySections.slice(0, 2).map(({ items, ...section }) => (
            <GameCarouselRow
              key={section.path}
              title={section.label}
              games={items}
              rows={section.category === "popular" ? 2 : 1}
              showAllCategoryLabel="All"
              onSeeAll={() => navigate(section.path)}
              onLaunch={handleLaunch}
              isLaunching={isLaunching}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}

          <VideoSpotlightSection
            games={games}
            onLaunchGame={handleLaunch}
            launchingGameId={launchingGameId}
          />

          {lobbySections.slice(2).map(({ items, ...section }) => (
            <GameCarouselRow
              key={section.path}
              title={section.label}
              games={items}
              rows={1}
              showAllCategoryLabel="All"
              onSeeAll={() => navigate(section.path)}
              onLaunch={handleLaunch}
              isLaunching={isLaunching}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}

          {/* Single Provider Carousel Row */}
          <ProviderCarouselRow
            selectedProvider={selectedProvider}
            onSelectProvider={handleProviderChange}
          />
        </div>
      ) : filteredGames.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center transition-colors dark:border-slate-800 dark:bg-[#14181c]">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {category === "favorites" && favoriteIds.length === 0
              ? "You haven't favorited any games yet. Click the ★ icon on any game card to save it here."
              : "No games match your current filters."}
          </p>
          {(query || selectedProvider) && (
            <button
              type="button"
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                next.delete("q");
                next.delete("provider");
                setSearchParams(next, { replace: true });
              }}
              className="mt-3 cursor-pointer text-sm font-medium text-emerald-600 underline hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <VirtualizedSlotGrid
          games={filteredGames}
          favoriteIds={favoriteIds}
          isLaunching={isLaunching}
          onToggleFavorite={handleToggleFavorite}
          onLaunch={handleLaunch}
        />
      )}
    </section>
  );
};
