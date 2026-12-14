import React from "react";
import { useSearchParams } from "react-router-dom";
import { SlotGrid } from "../features/slots/SlotGrid";
import { ErrorBoundary } from "../components/ErrorBoundary";
import type { GameCategory } from "../types/game";

interface LobbyPageProps {
  category: GameCategory;
}

export const LobbyPage: React.FC<LobbyPageProps> = ({ category }) => {
  const [, setSearchParams] = useSearchParams();

  return (
    <ErrorBoundary
      key={category}
      fallbackTitle={`Unable to load ${category} games`}
      onReset={() => setSearchParams({}, { replace: true })}
    >
      <SlotGrid category={category} />
    </ErrorBoundary>
  );
};
