import React, { useEffect, useMemo } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setMobileMenuOpen } from "../../features/slots/slotSlice";
import { HEADER_SITE_LINKS, LOBBY_ROUTES } from "../../config/navigation";
import { SITE_CONFIG } from "../../config/site";
import logo from "../../assets/logo.png";

interface SidebarProps {
  showOnDesktop?: boolean;
  sidebarCollapsed?: boolean;
}

let activeScrollLockCount = 0;

function acquireBodyScrollLock(): () => void {
  if (typeof document === "undefined") return () => {};
  activeScrollLockCount += 1;
  if (activeScrollLockCount === 1) {
    document.body.style.overflow = "hidden";
  }
  return () => {
    activeScrollLockCount = Math.max(0, activeScrollLockCount - 1);
    if (activeScrollLockCount === 0) {
      document.body.style.overflow = "";
    }
  };
}

export const Sidebar: React.FC<SidebarProps> = ({
  showOnDesktop = true,
  sidebarCollapsed = false,
}) => {
  const dispatch = useAppDispatch();
  const mobileMenuOpen = useAppSelector((state) => state.slots.mobileMenuOpen);
  const favoriteIds = useAppSelector((state) => state.slots.favoriteIds);

  const visibleSidebarRoutes = useMemo(
    () =>
      LOBBY_ROUTES.filter((route) => {
        if (!route.showInSidebar) return false;
        if (route.category === "favorites" && favoriteIds.length === 0) {
          return false;
        }
        return true;
      }),
    [favoriteIds.length],
  );

  const closeMobileMenu = () => {
    dispatch(setMobileMenuOpen(false));
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const releaseScrollLock = acquireBodyScrollLock();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch(setMobileMenuOpen(false));
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      releaseScrollLock();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen, dispatch]);

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileMenuOpen && (
        <div
          onClick={closeMobileMenu}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[1px] transition-opacity md:hidden dark:bg-black/65"
        />
      )}

      <aside
        aria-label="Category navigation"
        className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0 border-r border-slate-200 bg-white transition-transform duration-250 ease-out dark:border-slate-800/80 dark:bg-[#101418] ${
          showOnDesktop
            ? `md:static md:z-auto md:translate-x-0 md:transition-[width] md:duration-200 ${
                sidebarCollapsed ? "md:w-14" : "md:w-52"
              }`
            : "md:hidden"
        } ${
          mobileMenuOpen
            ? "translate-x-0 shadow-2xl shadow-slate-950/25 dark:shadow-black/80"
            : "-translate-x-full"
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-slate-200 px-3.5 md:hidden dark:border-slate-800/80">
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-2 rounded-md focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none"
          >
            <img
              src={logo}
              alt={`${SITE_CONFIG.brandName} logo`}
              className="h-8 w-8 shrink-0 rounded-full object-contain"
            />
            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              {SITE_CONFIG.brandName}
            </span>
          </Link>
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close navigation menu"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-xs text-slate-700 hover:text-slate-950 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none dark:border-slate-800 dark:bg-[#171c21] dark:text-slate-300 dark:hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto p-2.5 md:p-2">
          {/* Mobile-only site links (hidden on desktop where Header displays them) */}
          <div className="mb-4 border-t border-slate-200 pt-3 md:hidden dark:border-slate-800/80">
            <p className="px-2.5 py-1.5 text-left text-[10px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500">
              Information
            </p>
            <ul className="space-y-1">
              {HEADER_SITE_LINKS.filter((item) => item.to !== "/").map(
                (item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={closeMobileMenu}
                      className={({ isActive }) =>
                        `flex w-full items-center rounded-lg px-3 py-2 text-xs font-semibold transition focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none ${
                          isActive
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#171c21] dark:hover:text-slate-200"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </div>

          <p
            className={`px-2.5 py-1.5 text-left text-[10px] font-bold tracking-wider text-slate-400 uppercase dark:text-slate-500 ${
              sidebarCollapsed ? "md:hidden" : "block"
            }`}
          >
            Categories
          </p>

          <ul className="space-y-1">
            {visibleSidebarRoutes.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMobileMenu}
                  title={sidebarCollapsed ? item.label : undefined}
                  aria-label={sidebarCollapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-semibold transition focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none md:gap-2.5 md:px-2.5 md:py-2 ${
                      sidebarCollapsed ? "md:justify-center md:px-0" : ""
                    } ${
                      isActive
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-[#171c21] dark:hover:text-slate-200"
                    }`
                  }
                >
                  <span className="shrink-0 text-sm">{item.icon}</span>
                  <span
                    className={`truncate ${
                      sidebarCollapsed ? "md:hidden" : "inline"
                    }`}
                  >
                    {item.label}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
};
