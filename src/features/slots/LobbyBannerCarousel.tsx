import React from "react";
import { Link } from "react-router-dom";
import { useHorizontalScroll } from "../../hooks/useHorizontalScroll";
import {
  LOBBY_BANNERS,
  type LobbyBannerItem,
} from "./lobbyBannerCarousel.constants";

interface LobbyBannerCarouselProps {
  banners?: LobbyBannerItem[];
}

export const LobbyBannerCarousel: React.FC<LobbyBannerCarouselProps> = ({
  banners = LOBBY_BANNERS,
}) => {
  const { trackRef, canPrev, canNext, updateScroll, scrollTrack } =
    useHorizontalScroll({
      deps: [banners],
      stepRatio: 0.75,
    });

  if (banners.length === 0) return null;

  return (
    <section aria-label="Featured promotions" className="w-full">
      {/* Header with scroll arrows */}
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-slate-100">
          Featured Promotions
        </h2>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollTrack("prev")}
            disabled={!canPrev}
            aria-label="Previous banners"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-slate-200 bg-white text-xs text-slate-700 transition hover:bg-slate-100 hover:text-emerald-600 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-30 dark:border-transparent dark:bg-[#181c20] dark:text-slate-300 dark:hover:bg-[#23292f] dark:hover:text-emerald-400"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => scrollTrack("next")}
            disabled={!canNext}
            aria-label="Next banners"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-slate-200 bg-white text-xs text-slate-700 transition hover:bg-slate-100 hover:text-emerald-600 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-30 dark:border-transparent dark:bg-[#181c20] dark:text-slate-300 dark:hover:bg-[#23292f] dark:hover:text-emerald-400"
          >
            ›
          </button>
        </div>
      </div>

      {/* Horizontal Banner Track */}
      <div
        ref={trackRef}
        onScroll={updateScroll}
        className="no-scrollbar flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1"
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={`relative flex w-[85%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-r ${banner.gradient} p-5 text-white shadow-sm sm:w-[420px] sm:p-6 lg:w-[460px] dark:border-slate-800`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-black/20"
            />

            <div className="relative z-10">
              <span
                className={`inline-block rounded-md px-2.5 py-1 text-[11px] font-extrabold tracking-wide uppercase ${banner.badgeClass}`}
              >
                {banner.badge}
              </span>
              <h3 className="mt-3 text-lg font-extrabold tracking-tight text-white sm:text-xl">
                {banner.title}
              </h3>
              <p className="mt-1 text-xs text-slate-100/95 sm:text-sm dark:text-slate-200">
                {banner.subtitle}
              </p>
            </div>

            <div className="relative z-10 mt-5">
              <Link
                to={banner.to}
                className="inline-flex items-center rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                {banner.ctaLabel}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
