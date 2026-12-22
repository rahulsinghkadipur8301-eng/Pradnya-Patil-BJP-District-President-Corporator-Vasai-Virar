import React, {useEffect, useRef, useState} from "react";
import {useAppStore} from "../../store/appStore";
import {SectionReveal} from "../motion/MotionPrimitives";

export interface FullScreenSectionProps {
  sectionId: string;
  sectionNumber: string;
  background?: string;
  theme?: "ivory" | "champagne" | "navy" | "sunset";
  animationType?: "editorial" | "arch" | "expand" | "stagger";
  desktopLayout?: "split" | "centered" | "asymmetric" | "fullbleed";
  mobileLayout?: "stack" | "compact";
  contentAlignment?: "left" | "center" | "right";
  className?: string;
  children: React.ReactNode;
}

const themeClasses: Record<NonNullable<FullScreenSectionProps["theme"]>, string> = {
  ivory: "glass-section-ivory text-[#263443]",
  champagne: "glass-section-champagne text-[#263443]",
  navy: "glass-section-navy text-[#FCF9F2]",
  sunset: "glass-section-sunset text-[#263443]",
};

const INTRINSIC_HEIGHT_MAP: Record<string, string> = {
  about: "auto 720px",
  leadership: "auto 760px",
  audience: "auto 820px",
  community: "auto 820px",
  journey: "auto 1800px",
  meetings: "auto 860px",
  culture: "auto 980px",
  events: "auto 860px",
  gallery: "auto 980px",
  social: "auto 720px",
  contact: "auto 980px",
};

export const FullScreenSection: React.FC<FullScreenSectionProps> = ({
  sectionId,
  sectionNumber,
  background,
  theme = "ivory",
  animationType = "editorial",
  desktopLayout = "split",
  mobileLayout = "stack",
  contentAlignment = "left",
  className = "",
  children,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const setActiveSection = useAppStore((s) => s.setActiveSection);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const indexNum = Math.max(0, parseInt(sectionNumber, 10) - 1);
    const activeObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection(indexNum, sectionId);
          setRevealed(true);
        }
      },
      {threshold: [0.05, 0.25], rootMargin: "-18% 0px -38% 0px"}
    );
    activeObserver.observe(el);
    return () => activeObserver.disconnect();
  }, [sectionId, sectionNumber, setActiveSection]);

  const intrinsicSize = INTRINSIC_HEIGHT_MAP[sectionId];

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      data-section-number={sectionNumber}
      data-animation-type={animationType}
      data-desktop-layout={desktopLayout}
      data-mobile-layout={mobileLayout}
      data-align={contentAlignment}
      data-revealed={revealed ? "true" : "false"}
      style={{
        ...(background ? {background} : {}),
        ...(sectionId !== "hero" && intrinsicSize ? {containIntrinsicSize: intrinsicSize} : {}),
      }}
      className={`fullscreen-section fullscreen-section-mobile ${
        sectionId !== "hero" ? "cv-section" : ""
      } flex flex-col justify-center px-4 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20 ${
        themeClasses[theme]
      } ${className}`}
    >
      <SectionReveal className="relative z-10 mx-auto w-full max-w-[1320px]">
        {children}
      </SectionReveal>
    </section>
  );
};
