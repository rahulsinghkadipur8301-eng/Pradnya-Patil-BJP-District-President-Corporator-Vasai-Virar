import React, {memo, useEffect, useRef} from "react";
import {
  HERO_WALL_DELAYS,
  HERO_WALL_DURATIONS,
  HERO_WALL_ORDER,
  HERO_WALL_PHOTOS,
} from "../data/heroWall";
import {useReducedMotion} from "../hooks/useReducedMotion";
import {useAppStore} from "../store/appStore";

/**
 * Slide Cinematic Hero Background
 * Pre-renders each column strip once into offscreen-sized <canvas> elements
 * and slides them seamlessly via pure CSS translate3d compositor animations.
 * Wrapped in React.memo so language switches or parent re-renders never restart playback.
 */
const HeroSlideBackgroundInner: React.FC = () => {
  const canvas = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const animationsEnabled = useAppStore((s) => s.animationsEnabled);
  const visualQuality = useAppStore((s) => s.visualQuality);
  const modalOpen = useAppStore((s) => !!s.lightboxPhotoId || s.settingsOpen || s.mobileMenuOpen);

  // Keep latest pause signals in refs so changing them toggles class without re-rasterizing strips
  const pausedRef = useRef(reducedMotion || !animationsEnabled || visualQuality === "lite");
  const modalOpenRef = useRef(modalOpen);
  const visibleRef = useRef(true);

  useEffect(() => {
    pausedRef.current = reducedMotion || !animationsEnabled || visualQuality === "lite";
    modalOpenRef.current = modalOpen;
    const container = canvas.current;
    if (container) {
      container.classList.toggle(
        "idle",
        !visibleRef.current || document.hidden || pausedRef.current || modalOpenRef.current
      );
    }
  }, [reducedMotion, animationsEnabled, visualQuality, modalOpen]);

  useEffect(() => {
    const container = canvas.current;
    if (!container) return;

    const page = 0;
    let lastW = 0;
    let lastH = 0;
    let ready = false;
    let disposed = false;

    const images = HERO_WALL_PHOTOS.map((entry) => {
      const im = new Image();
      im.decoding = "async";
      if (entry.src) {
        im.src = entry.src;
      }
      return im;
    });

    const fallbackId = 15; // Valid existing photo (650028073) used only when slot 0 (612576517) is missing

    const run = () => {
      if (!canvas.current) return;
      canvas.current.classList.toggle(
        "idle",
        !!page || !visibleRef.current || document.hidden || pausedRef.current || modalOpenRef.current
      );
    };

    const resize = () => {
      const host = canvas.current;
      if (disposed || !ready || page || !host || !host.clientWidth || !host.clientHeight) return;

      const width = host.clientWidth;
      const height = host.clientHeight;
      // Ignore tiny mobile URL-bar height jitter (< 8px) to avoid expensive re-rasterization
      if (width === lastW && Math.abs(height - lastH) < 8) return;
      lastW = width;
      lastH = height;

      const mobile = width < 800;
      const widths = mobile ? [24, 27, 21, 28] : [18, 23, 17, 22, 20];
      const rows = mobile
        ? [
            [18, 24, 16, 22, 20],
            [25, 13, 22, 18, 22],
            [19, 22, 16, 26, 17],
            [24, 29, 21, 26],
          ]
        : [
            [29, 18, 31, 22],
            [18, 34, 21, 27],
            [35, 26, 39],
            [22, 28, 17, 33],
            [24, 16, 38, 22],
          ];

      const dpr = window.devicePixelRatio || 1;
      const scale = Math.min(mobile ? 1.15 : 1.25, dpr, 1600 / width, 1500 / height);
      let cursor = 0;
      const times = Array.from(host.children, (el) => el.getAnimations?.()[0]?.currentTime ?? null);

      const tracks = rows.map((sizes, col) => {
        const strip = document.createElement("canvas");
        const w = (strip.width = Math.max(1, Math.ceil((width * widths[col] * scale) / 100)));
        const h = Math.max(1, Math.round(height * scale));
        strip.height = 2 * h;
        const pen = strip.getContext("2d");

        if (pen) {
          let y = 0;
          sizes.forEach((fraction, j) => {
            const rawId = HERO_WALL_ORDER[cursor++];
            const resolvedId = HERO_WALL_PHOTOS[rawId]?.src ? rawId : fallbackId;
            const entry = HERO_WALL_PHOTOS[resolvedId];
            const im = images[resolvedId];
            const iw = im?.naturalWidth || 0;
            const ih = im?.naturalHeight || 0;
            const b = j === sizes.length - 1 ? h - y : Math.round((h * fraction) / 100);

            if (iw && ih && b > 0) {
              const r = Math.min(iw / w, ih / b) / Math.sqrt(entry.z);
              const sw = w * r;
              const sh = b * r;
              const sx = Math.max(0, Math.min(iw - sw, (iw * entry.fx) / 100 - sw * 0.5));
              const sy = Math.max(0, Math.min(ih - sh, (ih * entry.fy) / 100 - sh * 0.42));
              pen.drawImage(im, sx, sy, sw, sh, 0, y, w, b);
            }
            y += b;
          });
          // Duplicate strip vertically for gap-free continuous CSS translate3d loop
          pen.drawImage(strip, 0, 0, w, h, 0, h, w, h);
        }

        strip.style.cssText =
          `width:${widths[col]}%;` +
          `animation-duration:${HERO_WALL_DURATIONS[col]}s;` +
          `animation-direction:${col % 2 ? "reverse" : "normal"};` +
          `animation-delay:-${HERO_WALL_DELAYS[col]}s;`;

        return strip;
      });

      host.replaceChildren(...tracks);
      tracks.forEach((el, i) => {
        const anim = el.getAnimations?.()[0];
        const savedTime = times[i];
        if (anim && savedTime != null && (typeof savedTime !== "number" || Number.isFinite(savedTime))) {
          anim.currentTime = savedTime;
        }
      });
    };

    let resizeRaf = 0;
    const scheduleResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        resize();
      });
    };

    const ro = new ResizeObserver(scheduleResize);
    ro.observe(container);

    const io = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      run();
    });
    io.observe(container);

    document.addEventListener("visibilitychange", run);

    const decodePromises = images
      .filter((im) => !!im.src)
      .map((im) => (typeof im.decode === "function" ? im.decode() : Promise.resolve()));

    const fallbackTimer = window.setTimeout(() => {
      if (disposed || ready) return;
      ready = true;
      resize();
      run();
    }, 350);

    void Promise.allSettled(decodePromises).then(() => {
      if (disposed) return;
      window.clearTimeout(fallbackTimer);
      ready = true;
      lastW = 0; // force crisp full redraw once all images finish decoding
      resize();
      run();
    });

    return () => {
      disposed = true;
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      window.clearTimeout(fallbackTimer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
      container.replaceChildren();
    };
  }, []);

  return <div id="back" ref={canvas} aria-hidden="true" />;
};

export const HeroSlideBackground = memo(HeroSlideBackgroundInner);
