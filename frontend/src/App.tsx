import { AnimatePresence } from "motion/react";
import { lazy, Suspense, useState } from "react";
import { OfflineStatus } from "./components/OfflineStatus";
import { Preferences } from "./components/Preferences";
import { Landing } from "./components/Landing";
import { Icon } from "./components/Icon";
import { AnalysisGuide } from "./components/AnalysisGuide";
import { useWorkshop } from "./workshop";
const Workspace = lazy(() =>
  import("./components/Workspace").then((m) => ({ default: m.Workspace })),
);
const CameraWorkbench = lazy(() =>
  import("./components/CameraWorkbench").then((m) => ({
    default: m.CameraWorkbench,
  })),
);
export default function App() {
  const workshop = useWorkshop();
  const [guide, setGuide] = useState<string | null>(null),
    [guideModel, setGuideModel] = useState(""),
    [guidePhoto, setGuidePhoto] = useState(""),
    [guideIssue, setGuideIssue] = useState(""),
    [menuOpen, setMenuOpen] = useState(false),
    [guideDeviceId, setGuideDeviceId] = useState<string>(),
    [explicit, setExplicit] = useState(false);
  const route = location.pathname;
  const dashboard = route === "/app",
    studio = route === "/scan";
  function openGuide(id?: string, model = "", deviceId?: string) {
    setExplicit(Boolean(id));
    setGuideDeviceId(deviceId);
    setMenuOpen(false);
    setGuide(id || "washer");
    setGuideModel(model);
    setGuidePhoto("");
    setGuideIssue("");
  }
  function visualGuide(
    id: string,
    model: string,
    photo: string,
    issue: string,
  ) {
    openGuide(id, model);
    setGuidePhoto(photo);
    setGuideIssue(issue);
  }
  const nav = [
    { href: "/scan", label: "Repair studio", active: studio },
    { href: "/#how-it-works", label: "How it works", active: false },
    { href: "/app", label: "My workspace", active: dashboard },
  ];
  const activeGuide = (
    <AnimatePresence>
      {guide !== null ? (
        <AnalysisGuide
          key="guide"
          embedded={studio}
          initialDeviceId={guideDeviceId}
          explicitAppliance={explicit}
          initialAppliance={guide}
          initialModel={guideModel}
          initialPhoto={guidePhoto}
          initialIssue={guideIssue}
          onClose={() => setGuide(null)}
          workshop={workshop}
        />
      ) : null}
    </AnimatePresence>
  );
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="/" aria-label="Reparo home">
            <span className="brand-symbol">r.</span>reparo
            <span className="brand-period">.</span>
          </a>
          <nav
            className={menuOpen ? "nav-open" : ""}
            id="main-nav"
            aria-label="Main navigation"
            onKeyDown={(e) => {
              if (e.key === "Escape" && menuOpen) {
                setMenuOpen(false);
                document
                  .querySelector<HTMLButtonElement>(".menu-toggle")
                  ?.focus();
              }
            }}
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a href="/scan" className="nav-cta">
              Start a repair <Icon name="arrow" size={16} />
            </a>
            <button
              className="menu-toggle icon-button"
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => {
                const next = !menuOpen;
                setMenuOpen(next);
                if (next)
                  requestAnimationFrame(() =>
                    document
                      .querySelector<HTMLAnchorElement>("#main-nav a")
                      ?.focus(),
                  );
              }}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
      <div className="utility-row">
        <span className="utility-note">
          <span className="status-dot" /> A little clarity. A lot more care.
        </span>
        <Preferences />
      </div>
      <OfflineStatus />
      <main
        id="main"
        className={
          dashboard ? "workspace-main" : studio ? "studio-main" : "home-main"
        }
      >
        <Suspense
          fallback={
            <div className="page-loading" role="status">
              <span className="loading-mark">r.</span>
              <p>Getting your care desk ready…</p>
            </div>
          }
        >
          {dashboard ? (
            <Workspace workshop={workshop} onStart={openGuide} />
          ) : studio ? (
            <>
              <div hidden={guide !== null}>
                <CameraWorkbench
                  onGuide={visualGuide}
                  onManual={(photo, issue) => {
                    openGuide();
                    setGuidePhoto(photo || "");
                    setGuideIssue(issue || "");
                  }}
                />
              </div>
              {activeGuide}
            </>
          ) : (
            <Landing onStart={openGuide} />
          )}
        </Suspense>
      </main>
      {!studio ? activeGuide : null}
      <footer className="site-footer">
        <div className="footer-top">
          <a className="wordmark" href="/" aria-label="Reparo home">
            <span className="brand-symbol">r.</span>reparo
            <span className="brand-period">.</span>
          </a>
          <p>Care for what you keep.</p>
          <a
            className="text-button"
            href="https://github.com/souma888/Reparo"
            target="_blank"
            rel="noreferrer"
          >
            Built in the open <Icon name="arrow" size={16} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Reparo</span>
          <p>Informational guidance. Never a safety certification.</p>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
