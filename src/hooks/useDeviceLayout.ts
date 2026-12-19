import {useEffect, useState} from "react";
import {resolveShellMode, type ShellMode} from "../utils/sceneMath";

function getViewportSnapshot() {
  if (typeof window === "undefined") {
    return {
      width: 1440,
      height: 900,
      isStandalone: false,
      orientation: "landscape" as "portrait" | "landscape",
    };
  }
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as unknown as {standalone?: boolean}).standalone === true;
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    isStandalone,
    orientation:
      window.innerHeight >= window.innerWidth ? ("portrait" as const) : ("landscape" as const),
  };
}

export function useDeviceLayout(): {
  mode: ShellMode;
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isStandalone: boolean;
  orientation: "portrait" | "landscape";
} {
  const [snap, setSnap] = useState(getViewportSnapshot);

  useEffect(() => {
    const update = () => setSnap(getViewportSnapshot());
    const mqStandalone = window.matchMedia("(display-mode: standalone)");
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    mqStandalone.addEventListener?.("change", update);

    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
      mqStandalone.removeEventListener?.("change", update);
    };
  }, []);

  const mode = resolveShellMode(snap.width);

  return {
    mode,
    width: snap.width,
    height: snap.height,
    isMobile: mode === "mobile",
    isTablet: mode === "tablet",
    isDesktop: mode === "desktop",
    isStandalone: snap.isStandalone,
    orientation: snap.orientation,
  };
}
