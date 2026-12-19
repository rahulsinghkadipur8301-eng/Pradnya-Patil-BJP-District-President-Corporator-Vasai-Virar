import React, {useEffect, useRef} from "react";
import {useAdaptiveQuality} from "../../hooks/useAdaptiveQuality";
import {ensureScrollEngine, gsap} from "../../utils/scrollEngine";

interface SectionHeadingProps {
  number: string;
  category: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: "left" | "center";
  direction?: "up" | "left" | "right";
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  category,
  title,
  dark = false,
  align = "left",
  direction = "up",
}) => {
  const isCenter = align === "center";
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const quality = useAdaptiveQuality();

  useEffect(() => {
    const wrap = wrapRef.current;
    const label = labelRef.current;
    const line = lineRef.current;
    const heading = headingRef.current;
    if (!wrap || !label || !line || !heading || quality.reducedMotion || quality.level === "low") {
      return;
    }

    ensureScrollEngine();
    const xFrom = direction === "left" ? -16 : direction === "right" ? 16 : 0;
    const yFrom = direction === "up" ? (quality.isMobile ? 12 : 20) : 0;
    const scrub = quality.isMobile ? 0.25 : 0.45;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top 94%",
          end: "top 68%",
          scrub,
        },
      });

      // 0% to 20%: section label & horizontal gold line
      tl.fromTo(label, {opacity: 0.35, y: 8}, {opacity: 1, y: 0, duration: 0.22, ease: "power2.out"}, 0);
      tl.fromTo(
        line,
        {scaleX: 0.15, transformOrigin: "left center"},
        {scaleX: 1, duration: 0.26, ease: "power3.out"},
        0
      );

      // 10% to 45%: main heading (whole line, never splitting Devanagari matras)
      tl.fromTo(
        heading,
        {opacity: 0.22, x: xFrom, y: yFrom},
        {opacity: 1, x: 0, y: 0, duration: 0.45, ease: "power3.out"},
        0.1
      );
    }, wrap);

    return () => ctx.revert();
  }, [direction, quality.isMobile, quality.level, quality.reducedMotion]);

  return (
    <div ref={wrapRef} className={isCenter ? "mx-auto text-center max-w-3xl" : "max-w-3xl"}>
      <div
        ref={labelRef}
        className={`type-label flex items-center gap-3 ${
          isCenter ? "justify-center" : ""
        } ${dark ? "text-[#E2C285]" : "text-[#856125]"}`}
      >
        <span className="tabular-nums font-bold">{number}</span>
        <span
          ref={lineRef}
          data-reveal-line
          className={`inline-block h-[1.5px] w-10 ${dark ? "bg-[#E2C285]" : "bg-[#B58A45]"}`}
          aria-hidden="true"
        />
        <span>{category}</span>
      </div>

      <div className="mt-3 overflow-visible py-1">
        <h2
          ref={headingRef}
          data-reveal-heading
          className={`type-section-heading ${
            dark ? "text-[#FCF9F2]" : "text-[#0B1F35]"
          }`}
        >
          {title}
        </h2>
      </div>
    </div>
  );
};
