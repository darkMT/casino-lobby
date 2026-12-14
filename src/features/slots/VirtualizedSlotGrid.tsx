import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { SlotCard } from "./SlotCard";
import type { GameMode, SlotGame } from "../../types/game";

function useGridColumns(): number {
  const getColumns = () => {
    if (typeof window === "undefined") return 4;
    if (window.innerWidth >= 1024) return 4;
    if (window.innerWidth >= 768) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  };

  const [columns, setColumns] = useState<number>(getColumns);

  useEffect(() => {
    const handleResize = () => {
      setColumns(getColumns());
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return columns;
}

interface VirtualizedSlotGridProps {
  games: SlotGame[];
  favoriteIds: string[];
  isLaunching: boolean;
  onToggleFavorite: (gameId: string) => void;
  onLaunch: (game: SlotGame, mode: GameMode) => void;
}

export const VirtualizedSlotGrid: React.FC<VirtualizedSlotGridProps> = ({
  games,
  favoriteIds,
  isLaunching,
  onToggleFavorite,
  onLaunch,
}) => {
  const columns = useGridColumns();
  const listRef = useRef<HTMLDivElement | null>(null);
  const [scrollMargin, setScrollMargin] = useState(0);

  useLayoutEffect(() => {
    const updateMargin = () => {
      if (!listRef.current) return;
      const rect = listRef.current.getBoundingClientRect();
      setScrollMargin(rect.top + window.scrollY);
    };

    updateMargin();
    window.addEventListener("resize", updateMargin);
    return () => window.removeEventListener("resize", updateMargin);
  }, [games.length, columns]);

  const rows = useMemo(() => {
    const chunked: SlotGame[][] = [];
    for (let i = 0; i < games.length; i += columns) {
      chunked.push(games.slice(i, i + columns));
    }
    return chunked;
  }, [games, columns]);

  const rowVirtualizer = useWindowVirtualizer({
    count: rows.length,
    estimateSize: () => 260,
    overscan: 3,
    scrollMargin,
  });

  useEffect(() => {
    rowVirtualizer.measure();
  }, [columns, rowVirtualizer]);

  const columnGridClass =
    columns === 4
      ? "grid-cols-4"
      : columns === 3
        ? "grid-cols-3"
        : columns === 2
          ? "grid-cols-2"
          : "grid-cols-1";

  return (
    <div ref={listRef} className="w-full">
      <div
        className="relative w-full"
        style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const rowGames = rows[virtualRow.index];
          if (!rowGames) return null;

          return (
            <div
              key={virtualRow.key}
              data-index={virtualRow.index}
              ref={rowVirtualizer.measureElement}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${virtualRow.start - scrollMargin}px)`,
              }}
              className="pb-3 sm:pb-4"
            >
              <div className={`grid gap-3 sm:gap-4 ${columnGridClass}`}>
                {rowGames.map((game) => (
                  <SlotCard
                    key={game.id}
                    game={game}
                    isFavorite={favoriteIds.includes(game.id)}
                    onToggleFavorite={onToggleFavorite}
                    onLaunch={onLaunch}
                    isLaunching={isLaunching}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
