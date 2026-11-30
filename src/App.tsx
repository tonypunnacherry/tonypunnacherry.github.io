import { useEffect, useState } from "react";
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { Particles } from "@/components/ui/particles";
import { SeasonalCanvas } from "@/components/SeasonalCanvas";
import { NavbarDock, type TabId } from "@/components/NavbarDock";
import { SeasonDock } from "@/components/SeasonDock";
import { getCurrentSeason, SEASON_THEMES, type Season } from "@/lib/season";
import { SideGraphics } from "./components/SideGraphics";
import { OverviewTab } from "./components/Overview";
import { ProjectsTab } from "./components/Projects";
import { ExperienceTab } from "./components/Resume";
import { AdventuresTab } from "./components/Adventures";
import { ScrollToTop } from "./components/ScrollToTop";
import { ScrollProgress } from "./components/ui/scroll-progress";

const TAB_PATHS: Record<TabId, string> = {
  overview: "/",
  projects: "/projects",
  resume: "/resume",
  adventures: "/adventures",
};

function pathnameToTab(pathname: string): TabId {
  switch (pathname) {
    case "/projects":
      return "projects";
    case "/resume":
      return "resume";
    case "/adventures":
      return "adventures";
    case "/":
    default:
      return "overview";
  }
}

function PortfolioShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const [season, setSeason] = useState<Season>(() => getCurrentSeason());

  const activeTab = pathnameToTab(location.pathname);
  const theme = SEASON_THEMES[season];
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;

  useEffect(() => {
    document.documentElement.style.setProperty("--primary", theme.primaryOklch);
    document.documentElement.style.setProperty("--ring", theme.primaryOklch);
  }, [theme]);

  const handleSelectTab = (tab: TabId) => {
    const targetPath = TAB_PATHS[tab];
    if (location.pathname !== targetPath) {
      navigate(targetPath);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden pb-28">
      {/* Art */}
      <div className="print:hidden" data-no-print="true">
        <Particles
          className="pointer-events-none fixed inset-0 z-0"
          quantity={isMobile ? 100 : 200}
          size={isMobile ? 0.9 : 1.1}
          staticity={24}
          ease={45}
          color={theme.particleColors[0]}
          refresh
        />

        <SeasonalCanvas season={season} />
        <SideGraphics season={season} />
      </div>

      <SeasonDock season={season} onChangeSeason={setSeason} />

      <main className="relative z-10 mx-auto max-w-4xl bg-white/80 lg:bg-white px-6 pt-16">
        <Routes>
          <Route
            path="/"
            element={<OverviewTab season={season} onNavigate={handleSelectTab} />}
          />
          <Route path="/projects" element={<ProjectsTab season={season} />} />
          <Route path="/resume" element={<ExperienceTab season={season} />} />
          <Route path="/adventures" element={<AdventuresTab season={season} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <NavbarDock activeTab={activeTab} onSelectTab={handleSelectTab} />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollProgress className="top-0 print:hidden" />
      <HashRouter>
        <ScrollToTop />
        <PortfolioShell />
      </HashRouter>
    </>
  );
}