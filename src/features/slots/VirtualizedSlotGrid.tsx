import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useWindowVirtualizer } from "@tanstack/react-virtual";
import { SlotCard } from "./SlotCard";
import type { GameMode, SlotGame } from "../../types/game";

const VIRTUALIZE_THRESHOLD = 24;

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

interface VirtualizedListInnerProps extends Omit<
  VirtualizedSlotGridProps,
  "favoriteIds"
> {
  columns: number;
  favoriteSet: Set<string>;
  lazyImage?: boolean;
}

const VirtualizedListInner: React.FC<VirtualizedListInnerProps> = ({
  games,
  columns,
  favoriteSet,
  isLaunching,
  onToggleFavorite,
  onLaunch,
  lazyImage = false,
}) => {
  const listRef = useRef<HTMLDivElement | null>(null);

  const rows = useMemo(() => {
    const chunked: SlotGame[][] = [];
    for (let i = 0; i < games.length; i += columns) {
      chunked.push(games.slice(i, i + columns));
    }
    return chunked;
  }, [games, columns]);

  const getItemKey = useCallback(
    (index: number) => {
      const row = rows[index];
      if (!row || row.length === 0) return `row-${index}`;
      return row.map((g) => g.id).join("_");
    },
    [rows],
  );

  const rowVirtualizer = useWindowVirtualizer({
    count: rows.length,
    getItemKey,
    estimateSize: () => 380,
    overscan: 3,
  });

  useEffect(() => {
    rowVirtualizer.measure();
  }, [columns, rows, rowVirtualizer]);

  const columnGridClass =
    columns === 4
      ? "grid-cols-4"
      : columns === 3
        ? "grid-cols-3"
        : columns === 2
          ? "grid-cols-2"
          : "grid-cols-1";

  const virtualItems = rowVirtualizer.getVirtualItems();

  return (
    <div ref={listRef} className="w-full">
      <div
        className="relative w-full"
        style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
      >
        {virtualItems.map((virtualRow) => {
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
                transform: `translateY(${virtualRow.start}px)`,
              }}
              className="pb-4"
            >
              <div className={`grid gap-3 sm:gap-4 ${columnGridClass}`}>
                {rowGames.map((game) => (
                  <SlotCard
                    key={game.id}
                    game={game}
                    lazyImage={lazyImage}
                    isFavorite={favoriteSet.has(game.id)}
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

export const VirtualizedSlotGrid: React.FC<VirtualizedSlotGridProps> = ({
  games,
  favoriteIds,
  isLaunching,
  onToggleFavorite,
  onLaunch,
}) => {
  const columns = useGridColumns();
  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);
  const filterSignature = useMemo(
    () => games.map((g) => g.id).join(","),
    [games],
  );

  if (games.length <= VIRTUALIZE_THRESHOLD) {
    return (
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {games.map((game) => (
          <SlotCard
            key={game.id}
            game={game}
            isFavorite={favoriteSet.has(game.id)}
            onToggleFavorite={onToggleFavorite}
            onLaunch={onLaunch}
            isLaunching={isLaunching}
          />
        ))}
      </div>
    );
  }

  return (
    <VirtualizedListInner
      key={`${columns}-${filterSignature}`}
      games={games}
      columns={columns}
      favoriteSet={favoriteSet}
      isLaunching={isLaunching}
      onToggleFavorite={onToggleFavorite}
      onLaunch={onLaunch}
    />
  );
};
