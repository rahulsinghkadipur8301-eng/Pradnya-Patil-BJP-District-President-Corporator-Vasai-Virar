import {useEffect, useRef, useState} from "react";
import {useReducedMotion} from "./useReducedMotion";
import {useAppStore} from "../store/appStore";

/**
 * Single coordinated IntersectionObserver reveal hook.
 * Content defaults visible when observer is unavailable or reduced motion is active,
 * and stays permanently visible (opacity: 1) once revealed — never fades out on fast or reverse scroll.
 */
export function useOnceReveal<T extends HTMLElement = HTMLDivElement>(
  opts: {threshold?: number; rootMargin?: string} = {}
) {
  const {threshold = 0.05, rootMargin = "0px 0px 80px 0px"} = opts;
  const ref = useRef<T | null>(null);
  const reducedMotion = useReducedMotion();
  const animationsEnabled = useAppStore((s) => s.animationsEnabled);
  const skipAnimation = reducedMotion || !animationsEnabled;
  const [revealed, setRevealed] = useState(() => {
    if (skipAnimation) return true;
    return typeof IntersectionObserver === "undefined";
  });

  useEffect(() => {
    if (skipAnimation) {
      setRevealed(true);
      return;
    }
    if (revealed) return;

    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    // Immediate check for elements already inside or above the viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < (window.innerHeight || 800) + 80) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < (window.innerHeight || 800)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      {threshold, rootMargin}
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed, rootMargin, skipAnimation, threshold]);

  return {ref, revealed: skipAnimation || revealed};
}
