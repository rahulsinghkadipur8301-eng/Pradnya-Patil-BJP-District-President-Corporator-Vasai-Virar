import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {getAdaptiveQualitySnapshot} from "../hooks/useAdaptiveQuality";

let initialized = false;
let fontsRefreshScheduled = false;

/**
 * Single centralized GSAP ScrollTrigger initializer.
 * Uses native browser scrolling (no Lenis, no scroll hijacking, no snapping).
 */
export function ensureScrollEngine(): typeof gsap {
  if (typeof window === "undefined") return gsap;
  if (!initialized) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load",
    });
    initialized = true;
  }

  if (!fontsRefreshScheduled && document.fonts?.ready) {
    fontsRefreshScheduled = true;
    void document.fonts.ready.then(() => {
      window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    });
  }

  return gsap;
}

export function refreshScrollEngine(): void {
  if (typeof window === "undefined" || !initialized) return;
  ScrollTrigger.refresh();
}

export function getScrubConfig(): number | true {
  const q = getAdaptiveQualitySnapshot();
  if (q.scrubValue === false) return true;
  return q.scrubValue;
}

export {gsap, ScrollTrigger};
