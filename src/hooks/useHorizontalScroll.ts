import { useEffect, useRef, useState } from "react";

interface UseHorizontalScrollOptions {
  deps?: ReadonlyArray<unknown>;
  stepRatio?: number;
  edgeThreshold?: number;
}

export function useHorizontalScroll<T extends HTMLElement = HTMLDivElement>({
  deps = [],
  stepRatio = 0.75,
  edgeThreshold = 4,
}: UseHorizontalScrollOptions = {}) {
  const trackRef = useRef<T>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  function updateScroll() {
    const el = trackRef.current;
    if (!el) return;

    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > edgeThreshold);
    setCanNext(
      maxScrollLeft > edgeThreshold &&
        el.scrollLeft < maxScrollLeft - edgeThreshold,
    );
  }

  useEffect(() => {
    const el = trackRef.current;
    updateScroll();

    if (!el || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateScroll);
      return () => window.removeEventListener("resize", updateScroll);
    }

    const observer = new ResizeObserver(updateScroll);
    observer.observe(el);
    if (el.firstElementChild) {
      observer.observe(el.firstElementChild);
    }

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  function scrollTrack(dir: "prev" | "next", customRatio?: number) {
    const el = trackRef.current;
    if (!el) return;

    const ratio = customRatio ?? stepRatio;
    const step = el.clientWidth * ratio;
    el.scrollBy({
      left: dir === "prev" ? -step : step,
      behavior: "smooth",
    });
  }

  return {
    trackRef,
    canPrev,
    canNext,
    updateScroll,
    scrollTrack,
  };
}
