import React from "react";
import { Link } from "react-router-dom";
import type { AccentColor, InfoPageConfig } from "../config/pages";

interface InfoPageViewProps {
  config: InfoPageConfig;
}

const HEADING_ACCENT: Record<AccentColor | "slate", string> = {
  emerald: "text-emerald-600 dark:text-emerald-400",
  amber: "text-amber-600 dark:text-amber-400",
  sky: "text-sky-600 dark:text-sky-400",
  rose: "text-rose-600 dark:text-rose-400",
  purple: "text-purple-600 dark:text-purple-400",
  slate: "text-slate-900 dark:text-white",
};

const BADGE_VARIANTS: Record<AccentColor, string> = {
  emerald:
    "border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  amber:
    "border-amber-500/30 bg-amber-500/15 text-amber-800 dark:text-amber-400",
  sky: "border-sky-500/30 bg-sky-500/15 text-sky-700 dark:text-sky-400",
  rose: "border-rose-500/30 bg-rose-500/15 text-rose-700 dark:text-rose-400",
  purple:
    "border-purple-500/30 bg-purple-500/15 text-purple-700 dark:text-purple-400",
};

const BUTTON_VARIANTS: Record<AccentColor, string> = {
  emerald: "bg-emerald-500 text-slate-950 hover:bg-emerald-400",
  amber: "bg-amber-400 text-slate-950 hover:bg-amber-300",
  sky: "bg-sky-400 text-slate-950 hover:bg-sky-300",
  rose: "bg-rose-500 text-white hover:bg-rose-400",
  purple: "bg-purple-500 text-white hover:bg-purple-400",
};

const GRID_COLUMNS: Record<1 | 2 | 3, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-3",
};

export const InfoPageView: React.FC<InfoPageViewProps> = ({ config }) => {
  return (
    <section className="mx-auto w-full max-w-5xl py-2">
      {/* Page Header */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 transition-colors sm:p-7 dark:border-slate-800/80 dark:bg-[#12161b]">
        {config.badge && (
          <span
            className={`mb-3 inline-block rounded-full border px-3 py-1 text-xs font-bold tracking-wide uppercase ${
              BADGE_VARIANTS[config.badgeColor ?? "emerald"]
            }`}
          >
            {config.badge}
          </span>
        )}

        <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
          {config.title}
        </h1>

        {config.subtitle && (
          <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
            {config.subtitle}
          </p>
        )}
      </div>

      {/* Sections Grid */}
      <div className={`grid gap-4 ${GRID_COLUMNS[config.columns]}`}>
        {config.sections.map((section) => (
          <article
            key={section.heading}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 dark:border-slate-800/80 dark:bg-[#12161b] dark:hover:border-slate-700"
          >
            <div>
              {section.badge && (
                <span
                  className={`mb-2.5 inline-block rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide uppercase ${
                    BADGE_VARIANTS[section.badgeColor ?? "emerald"]
                  }`}
                >
                  {section.badge}
                </span>
              )}

              <h2
                className={`text-base font-bold ${
                  HEADING_ACCENT[section.accent ?? "slate"]
                }`}
              >
                {section.heading}
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                {section.body}
              </p>
            </div>

            {section.cta && (
              <div className="mt-4 pt-1">
                <Link
                  to={section.cta.to}
                  className={`inline-flex items-center rounded-lg px-4 py-2 text-xs font-bold transition ${
                    BUTTON_VARIANTS[section.cta.color ?? "emerald"]
                  }`}
                >
                  {section.cta.label}
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};
