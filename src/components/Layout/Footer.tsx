import React from "react";
import { Link } from "react-router-dom";
import { FOOTER_INFO_LINKS } from "../../config/navigation";
import { SITE_CONFIG } from "../../config/site";

export const Footer: React.FC = () => {
  return (
    <footer className="mt-10 border-t border-slate-200 pt-6 pb-8 text-xs text-slate-600 transition-colors dark:border-slate-800/80 dark:text-slate-400">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-start"
        >
          {FOOTER_INFO_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-sm font-semibold text-slate-700 transition hover:text-emerald-600 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none dark:text-slate-300 dark:hover:text-emerald-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="text-center sm:text-right">
          {SITE_CONFIG.responsibleGamingNote}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-center border-t border-slate-200/80 pt-4 sm:justify-start dark:border-slate-800/60">
        <p className="font-semibold text-slate-700 dark:text-slate-400">
          {SITE_CONFIG.copyrightText}
        </p>
      </div>
    </footer>
  );
};
