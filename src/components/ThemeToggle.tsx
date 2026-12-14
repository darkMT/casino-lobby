import React from "react";
import { useTheme } from "../hooks/useTheme";

export const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={!isDark}
      className="inline-flex cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-100 w-[30px] h-[30px] text-md font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
    >
      <span aria-hidden="true" className="text-lg">
        {isDark ? "☀" : "🌙"}
      </span>
    </button>
  );
};
