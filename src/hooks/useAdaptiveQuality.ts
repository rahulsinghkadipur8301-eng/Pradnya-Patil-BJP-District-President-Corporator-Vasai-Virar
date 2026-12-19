import {useEffect, useState} from "react";

export type AdaptiveQualityLevel = "high" | "medium" | "low";

export interface AdaptiveQualityProfile {
  level: AdaptiveQualityLevel;
  isMobile: boolean;
  reducedMotion: boolean;
  scrubValue: number | false;
  enableParallax: boolean;
  enableDirectionalMasks: boolean;
  heroBgParallaxPx: number;
  heroHeadingParallaxPx: number;
  imageShiftPx: number;
}

function detectQualityLevel(): {level: AdaptiveQualityLevel; isMobile: boolean; reducedMotion: boolean} {
  if (typeof window === "undefined") {
    return {level: "high", isMobile: false, reducedMotion: false};
  }

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  const isMobile = window.innerWidth < 768;

  if (reducedMotion) {
    return {level: "low", isMobile, reducedMotion: true};
  }

  const nav = navigator as Navigator & {deviceMemory?: number};
  const memory = nav.deviceMemory;
  const cores = navigator.hardwareConcurrency || 4;

  if ((memory !== undefined && memory <= 2) || cores <= 2) {
    return {level: "low", isMobile, reducedMotion: false};
  }

  if (isMobile || (memory !== undefined && memory <= 4) || cores <= 4) {
    return {level: "medium", isMobile, reducedMotion: false};
  }

  return {level: "high", isMobile, reducedMotion: false};
}

let cachedDetection: {level: AdaptiveQualityLevel; isMobile: boolean; reducedMotion: boolean} | null = null;

export function getAdaptiveQualitySnapshot(): AdaptiveQualityProfile {
  if (!cachedDetection && typeof window !== "undefined") {
    cachedDetection = detectQualityLevel();
  }
  const {level, isMobile, reducedMotion} = cachedDetection || {
    level: "high" as AdaptiveQualityLevel,
    isMobile: false,
    reducedMotion: false,
  };

  if (reducedMotion || level === "low") {
    return {
      level: "low",
      isMobile,
      reducedMotion,
      scrubValue: false,
      enableParallax: false,
      enableDirectionalMasks: false,
      heroBgParallaxPx: 0,
      heroHeadingParallaxPx: 0,
      imageShiftPx: 0,
    };
  }

  if (level === "medium") {
    return {
      level: "medium",
      isMobile,
      reducedMotion: false,
      scrubValue: isMobile ? 0.2 : 0.4,
      enableParallax: true,
      enableDirectionalMasks: false,
      heroBgParallaxPx: isMobile ? 18 : 28,
      heroHeadingParallaxPx: isMobile ? 10 : 14,
      imageShiftPx: isMobile ? 10 : 14,
    };
  }

  return {
    level: "high",
    isMobile,
    reducedMotion: false,
    scrubValue: isMobile ? 0.22 : 0.5,
    enableParallax: true,
    enableDirectionalMasks: true,
    heroBgParallaxPx: isMobile ? 18 : 40,
    heroHeadingParallaxPx: isMobile ? 10 : 20,
    imageShiftPx: isMobile ? 12 : 20,
  };
}

/**
 * Locked once at startup to prevent quality thrashing during scrolling.
 */
export function useAdaptiveQuality(): AdaptiveQualityProfile {
  const [profile] = useState<AdaptiveQualityProfile>(() => getAdaptiveQualitySnapshot());

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!media) return;
    // Update cached snapshot only if system reduced-motion preference changes
    const onChange = () => {
      cachedDetection = detectQualityLevel();
    };
    media.addEventListener?.("change", onChange);
    return () => media.removeEventListener?.("change", onChange);
  }, []);

  return profile;
}
