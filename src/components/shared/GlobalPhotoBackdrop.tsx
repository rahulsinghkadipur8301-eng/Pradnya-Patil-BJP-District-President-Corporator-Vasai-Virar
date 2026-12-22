import React, {memo, useEffect, useRef} from "react";
import {useLocation} from "react-router-dom";
import {HeroSlideBackground} from "../HeroSlideBackground";

/**
 * Single fixed sliding photo-wall backdrop shared across the entire site.
 * On the homepage hero (scrollY = 0), it renders clearly and vividly.
 * As the user scrolls past the hero (or views secondary pages), it smoothly
 * fades back into a soft ambient wall visible beneath frosted glass sections.
 */
const GlobalPhotoBackdropInner: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const isHome = location.pathname === "/" || location.pathname === "/home";

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const mobileQuery = window.matchMedia("(max-width: 850px)");
    let rafId = 0;
    let lastOpacity = "";
    let lastVeil = "";
    let lastShift = "";
    let lastStage = "";

    const applyState = () => {
      rafId = 0;
      const isMobile = mobileQuery.matches;

      if (!isHome) {
        const op = isMobile ? "0.34" : "0.38";
        const veil = "0.28";
        if (lastStage !== "faded") {
          el.dataset.stage = "faded";
          lastStage = "faded";
        }
        if (lastOpacity !== op) {
          el.style.setProperty("--wall-opacity", op);
          lastOpacity = op;
        }
        if (lastVeil !== veil) {
          el.style.setProperty("--wall-veil-opacity", veil);
          lastVeil = veil;
        }
        if (lastShift !== "0px") {
          el.style.setProperty("--wall-shift-y", "0px");
          lastShift = "0px";
        }
        return;
      }

      const vh = window.innerHeight || 800;
      const y = window.scrollY || 0;
      const progress = Math.max(0, Math.min(1, y / (vh * 0.85)));
      const eased = progress * progress * (3 - 2 * progress);

      const heroOpacity = 1;
      const fadedOpacity = isMobile ? 0.34 : 0.38;
      const opacity = (heroOpacity + (fadedOpacity - heroOpacity) * eased).toFixed(3);
      const veilOpacity = (0 + 0.30 * eased).toFixed(3);
      const shiftY = `${(-Math.min(24, progress * 24)).toFixed(1)}px`;
      const stage = eased > 0.5 ? "faded" : "hero";

      if (lastStage !== stage) {
        el.dataset.stage = stage;
        lastStage = stage;
      }
      if (lastOpacity !== opacity) {
        el.style.setProperty("--wall-opacity", opacity);
        lastOpacity = opacity;
      }
      if (lastVeil !== veilOpacity) {
        el.style.setProperty("--wall-veil-opacity", veilOpacity);
        lastVeil = veilOpacity;
      }
      if (lastShift !== shiftY) {
        el.style.setProperty("--wall-shift-y", shiftY);
        lastShift = shiftY;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(applyState);
    };

    applyState();
    window.addEventListener("scroll", schedule, {passive: true});
    window.addEventListener("resize", schedule, {passive: true});
    mobileQuery.addEventListener?.("change", schedule);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mobileQuery.removeEventListener?.("change", schedule);
    };
  }, [isHome]);

  return (
    <div
      ref={rootRef}
      data-global-backdrop="true"
      data-stage={isHome ? "hero" : "faded"}
      aria-hidden="true"
      className="global-photo-backdrop"
    >
      <div className="global-photo-backdrop-wall">
        <HeroSlideBackground />
      </div>
      <div className="global-photo-backdrop-veil" />
    </div>
  );
};

export const GlobalPhotoBackdrop = memo(GlobalPhotoBackdropInner);
