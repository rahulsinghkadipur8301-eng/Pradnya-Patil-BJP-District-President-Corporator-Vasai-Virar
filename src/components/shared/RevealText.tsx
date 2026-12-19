import React, {useEffect, useRef} from "react";
import {useAdaptiveQuality} from "../../hooks/useAdaptiveQuality";
import {ensureScrollEngine, gsap} from "../../utils/scrollEngine";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  as?: "h2" | "h3" | "p" | "div";
  delayProgress?: number;
}

/**
 * Scroll-synchronised heading reveal.
 * Animates complete heading lines/blocks without splitting Devanagari characters or matras.
 */
export const RevealHeading: React.FC<RevealProps> = ({
  children,
  className = "",
  direction = "up",
  as = "h2",
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const quality = useAdaptiveQuality();

  useEffect(() => {
    const el = ref.current;
    if (!el || quality.level === "low" || quality.reducedMotion) return;

    ensureScrollEngine();
    const xFrom = direction === "left" ? -18 : direction === "right" ? 18 : 0;
    const yFrom = direction === "up" ? (quality.isMobile ? 12 : 20) : 0;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {opacity: 0.2, x: xFrom, y: yFrom},
        {
          opacity: 1,
          x: 0,
          y: 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            end: "top 68%",
            scrub: quality.scrubValue === false ? false : quality.scrubValue,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [direction, quality.isMobile, quality.level, quality.reducedMotion, quality.scrubValue]);

  const Tag = as;
  return (
    <Tag ref={ref as never} data-reveal-heading className={className}>
      {children}
    </Tag>
  );
};

/**
 * Scroll-synchronised paragraph reveal with readable minimum opacity
 * so fast scrolling never leaves text invisible.
 */
export const RevealParagraph: React.FC<RevealProps> = ({
  children,
  className = "",
  direction = "up",
}) => {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const quality = useAdaptiveQuality();

  useEffect(() => {
    const el = ref.current;
    if (!el || quality.level === "low" || quality.reducedMotion) return;

    ensureScrollEngine();
    const xFrom = direction === "left" ? -12 : direction === "right" ? 12 : 0;
    const yFrom = direction === "up" ? (quality.isMobile ? 10 : 16) : 0;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {opacity: 0.28, x: xFrom, y: yFrom},
        {
          opacity: 1,
          x: 0,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 96%",
            end: "top 66%",
            scrub: quality.scrubValue === false ? false : quality.scrubValue,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [direction, quality.isMobile, quality.level, quality.reducedMotion, quality.scrubValue]);

  return (
    <p ref={ref} data-reveal-paragraph className={className}>
      {children}
    </p>
  );
};
