import React, { useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Header } from "./components/Layout/Header";
import { Sidebar } from "./components/Layout/Sidebar";
import { Footer } from "./components/Layout/Footer";
import { LoginModal } from "./features/auth/LoginModal";
import { GameModal } from "./features/slots/GameModal";
import { ProfilePage } from "./features/profile/ProfilePage";
import { LobbyPage } from "./pages/LobbyPage";
import { InfoPageView } from "./pages/InfoPageView";
import { LOBBY_ROUTES } from "./config/navigation";
import { INFO_PAGES } from "./config/pages";
import { SITE_CONFIG } from "./config/site";
import { useAppDispatch } from "./store/hooks";
import { setMobileMenuOpen } from "./features/slots/slotSlice";

const CASINO_PATHS = new Set(LOBBY_ROUTES.map((route) => route.path));

const AppShell: React.FC = () => {
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();

  const normalizedPathname =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  const isCasinoPage = CASINO_PATHS.has(normalizedPathname);
  const showDesktopSidebar = SITE_CONFIG.features.sidebarOnCasinoPagesOnly
    ? isCasinoPage
    : true;

  useEffect(() => {
    dispatch(setMobileMenuOpen(false));
    window.scrollTo(0, 0);
  }, [normalizedPathname, dispatch]);

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 transition-colors dark:bg-[#0d1013] dark:text-slate-100">
      <Header showDesktopToggle={showDesktopSidebar} />

      <div className="flex w-full">
        <Sidebar showOnDesktop={showDesktopSidebar} />

        <main className="min-w-0 flex-1 px-3 py-4 sm:px-5 sm:py-5">
          <Routes>
            {LOBBY_ROUTES.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<LobbyPage category={route.category} />}
              />
            ))}

            {INFO_PAGES.map((page) => (
              <Route
                key={page.path}
                path={page.path}
                element={<InfoPageView config={page} />}
              />
            ))}

            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <Footer />
        </main>
      </div>

      <GameModal />
      <LoginModal />
    </div>
  );
};

const ROUTER_BASENAME = import.meta.env.BASE_URL.replace(/\/+$/, "") || "/";

export const App: React.FC = () => {
  return (
    <BrowserRouter basename={ROUTER_BASENAME}>
      <AppShell />
    </BrowserRouter>
  );
};
