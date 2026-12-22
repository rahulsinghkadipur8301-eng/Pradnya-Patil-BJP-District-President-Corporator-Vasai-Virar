import React, {Suspense, lazy, useEffect} from "react";
import {BrowserRouter, Route, Routes, useLocation} from "react-router-dom";
import {PageTransition} from "./components/motion/MotionPrimitives";
import {InstallPrompt} from "./components/pwa/InstallPrompt";
import {OfflineIndicator} from "./components/pwa/OfflineIndicator";
import {UpdateNotification} from "./components/pwa/UpdateNotification";
import {ErrorBoundary} from "./components/shared/ErrorBoundary";
import {GlobalPhotoBackdrop} from "./components/shared/GlobalPhotoBackdrop";
import {ImageViewer} from "./components/shared/ImageViewer";
import {SettingsModal} from "./components/shared/SettingsModal";
import {useDeviceLayout} from "./hooks/useDeviceLayout";
import Home from "./pages/Home";
import {DesktopShell} from "./shells/DesktopShell";
import {MobileAppShell} from "./shells/MobileAppShell";
import {TabletShell} from "./shells/TabletShell";
import {useAppStore} from "./store/appStore";

function lazyWithRetry<T extends React.ComponentType<any>>(
  importer: () => Promise<{default: T}>
) {
  return lazy(() =>
    importer().catch(
      () =>
        new Promise<{default: T}>((resolve, reject) => {
          window.setTimeout(() => {
            importer().then(resolve).catch(reject);
          }, 600);
        })
    )
  );
}

const loadAbout = () => import("./pages/About");
const loadJourney = () => import("./pages/Journey");
const loadEvents = () => import("./pages/Events");
const loadEventDetails = () => import("./pages/EventDetails");
const loadGallery = () => import("./pages/Gallery");
const loadContact = () => import("./pages/Contact");
const loadSettings = () => import("./pages/Settings");
const loadLegalPage = () => import("./pages/LegalPage");

const About = lazyWithRetry(loadAbout);
const Journey = lazyWithRetry(loadJourney);
const Events = lazyWithRetry(loadEvents);
const EventDetails = lazyWithRetry(loadEventDetails);
const Gallery = lazyWithRetry(loadGallery);
const Contact = lazyWithRetry(loadContact);
const Settings = lazyWithRetry(loadSettings);
const LegalPage = lazyWithRetry(loadLegalPage);

const ScrollCoordinator: React.FC<{isMobile: boolean}> = ({isMobile}) => {
  const location = useLocation();

  useEffect(() => {
    const store = useAppStore.getState();
    const key = location.pathname === "/" ? "/home" : location.pathname;
    const savedY = isMobile ? store.tabScrollPositions[key] : undefined;

    if (typeof savedY === "number" && savedY > 0) {
      window.requestAnimationFrame(() => window.scrollTo(0, savedY));
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, isMobile]);

  useEffect(() => {
    if (navigator.onLine) {
      useAppStore.getState().markRefreshed();
    }
    const onOnline = () => useAppStore.getState().markRefreshed();
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, []);

  // Prefetch secondary routes when idle unless Data Saver is enabled
  useEffect(() => {
    const conn = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection;
    if (conn?.saveData) return;

    const prefetch = () => {
      if (typeof navigator !== "undefined" && !navigator.onLine) return;
      void loadAbout().catch(() => undefined);
      void loadEvents().catch(() => undefined);
      void loadGallery().catch(() => undefined);
      void loadContact().catch(() => undefined);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: {timeout: number}) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(prefetch, {timeout: 3500});
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(prefetch, 2000);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
};

const ShellRouter: React.FC = () => {
  const location = useLocation();
  const {mode, isMobile, isStandalone} = useDeviceLayout();

  const routes = (
    <ErrorBoundary>
      <Suspense
        fallback={
          <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF7F0] text-[#10243B]">
            <span className="font-display-mr text-xl font-bold">प्रज्ञा पाटील</span>
          </div>
        }
      >
        <PageTransition routeKey={location.pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/updates" element={<Events />} />
            <Route path="/updates/:id" element={<EventDetails />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/privacy" element={<LegalPage mode="privacy" />} />
            <Route path="/terms" element={<LegalPage mode="terms" />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </PageTransition>
      </Suspense>
    </ErrorBoundary>
  );

  return (
    <div
      translate="no"
      data-display-mode={isStandalone ? "standalone" : "browser"}
      className="notranslate relative min-h-screen paper-texture selection:bg-[#F47B20] selection:text-white"
    >
      <GlobalPhotoBackdrop />
      <ScrollCoordinator isMobile={isMobile} />

      <OfflineIndicator />

      <div className="relative z-10">
        {mode === "mobile" ? (
          <MobileAppShell>{routes}</MobileAppShell>
        ) : mode === "tablet" ? (
          <TabletShell>{routes}</TabletShell>
        ) : (
          <DesktopShell>{routes}</DesktopShell>
        )}
      </div>

      <ImageViewer />
      <SettingsModal />
      <InstallPrompt />
      <UpdateNotification />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <ShellRouter />
    </BrowserRouter>
  );
}

export default App;
