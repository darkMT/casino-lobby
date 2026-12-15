import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setMobileMenuOpen } from "../../features/slots/slotSlice";
import { logoutDummyUser, openAuthModal } from "../../features/auth/authSlice";
import { HEADER_SITE_LINKS } from "../../config/navigation";
import { SITE_CONFIG } from "../../config/site";
import { ThemeToggle } from "../ThemeToggle";
import logo from "../../assets/logo.png";

interface HeaderProps {
  showDesktopToggle?: boolean;
}

export const Header: React.FC<HeaderProps> = () => {
  const dispatch = useAppDispatch();
  const mobileMenuOpen = useAppSelector((state) => state.slots.mobileMenuOpen);
  const user = useAppSelector((state) => state.auth.user);

  const closeMobileMenu = () => {
    dispatch(setMobileMenuOpen(false));
  };

  const handleOpenLogin = () => {
    dispatch(setMobileMenuOpen(false));
    dispatch(openAuthModal());
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-3 backdrop-blur transition-colors sm:px-4 dark:border-slate-800/80 dark:bg-[#111519]/95">
      <div className="flex items-center gap-1 md:gap-3">
        <button
          type="button"
          onClick={() => dispatch(setMobileMenuOpen(!mobileMenuOpen))}
          aria-label={
            mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileMenuOpen}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-sm text-slate-700 hover:border-slate-300 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none md:hidden dark:border-slate-800 dark:bg-[#171c21] dark:text-slate-200 dark:hover:border-slate-700"
        >
          ☰
        </button>

        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex items-center gap-1 rounded-md focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none md:gap-2"
        >
          <img
            src={logo}
            alt={`${SITE_CONFIG.brandName} logo`}
            className="h-7 w-7 shrink-0 rounded-full object-contain"
          />
          <span className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base md:text-lg dark:text-white">
            {SITE_CONFIG.brandName}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="ml-4 hidden items-center gap-1.5 text-xs font-semibold md:flex"
        >
          {HEADER_SITE_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                `relative rounded-md px-2.5 py-1.5 transition focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none ${
                  isActive
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-slate-600 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-1.5 md:gap-2">
        {!user ? (
          <button
            type="button"
            onClick={handleOpenLogin}
            className="cursor-pointer rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
          >
            Sign In
          </button>
        ) : (
          <>
            <span className="hidden rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 sm:inline-block dark:text-emerald-300">
              {user.username} · {user.currency} {user.balance.toFixed(2)}
            </span>

            <NavLink
              to="/profile"
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `rounded-md border px-3 py-1.5 text-xs font-semibold transition focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none ${
                  isActive
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-300"
                    : "border-slate-200 bg-slate-100 text-slate-800 hover:border-slate-300 hover:bg-slate-200/70 dark:border-slate-700 dark:bg-[#171c21] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-[#1e242b]"
                }`
              }
            >
              Profile
            </NavLink>

            <button
              type="button"
              onClick={() => dispatch(logoutDummyUser())}
              aria-label="Sign Out"
              title="Sign Out"
              className="inline-flex h-8 w-8 cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-200/70 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none max-[320px]:gap-0 max-[320px]:px-2 dark:border-slate-700 dark:bg-[#171c21] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-[#1e242b]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
                />
              </svg>
            </button>
          </>
        )}

        <ThemeToggle />
      </div>
    </header>
  );
};
