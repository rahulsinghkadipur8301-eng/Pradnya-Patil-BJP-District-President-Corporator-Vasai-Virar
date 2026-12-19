/**
 * Centralized motion architecture configuration.
 * All transitions use GPU compositor properties (transform, opacity, clip-path).
 */
export const MOTION_CONFIG = {
  duration: {
    micro: 200,
    nav: 220,
    pageDesktop: 300,
    pageMobile: 220,
    reveal: 620,
    heading: 700,
    image: 800,
    heroTitle: 1000,
    underline: 840,
  },
  easing: {
    editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
    smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
    exit: "cubic-bezier(0.4, 0, 1, 1)",
  },
  staggerMs: 75,
  viewportThreshold: 0.12,
  parallaxMaxDesktop: 34,
  parallaxMaxMobile: 12,
} as const;
