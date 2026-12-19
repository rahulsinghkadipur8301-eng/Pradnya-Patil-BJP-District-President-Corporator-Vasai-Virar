import gsap from "gsap";
import React, {useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {useReducedMotion} from "../../hooks/useReducedMotion";
import {useAppStore} from "../../store/appStore";

export const Preloader: React.FC = () => {
  const {t} = useTranslation();
  const reducedMotion = useReducedMotion();
  const setIntroCompleted = useAppStore((s) => s.setIntroCompleted);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get("autostart") === "1") return false;
    if (sessionStorage.getItem("pp_intro_seen") === "1") return false;
    return true;
  });

  const rootRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const mrRef = useRef<HTMLParagraphElement | null>(null);
  const enRef = useRef<HTMLHeadingElement | null>(null);

  const dismiss = () => {
    sessionStorage.setItem("pp_intro_seen", "1");
    setIntroCompleted(true);
    setVisible(false);
  };

  useEffect(() => {
    if (!visible || reducedMotion) {
      sessionStorage.setItem("pp_intro_seen", "1");
      setIntroCompleted(true);
      setVisible(false);
      return;
    }

    const path = pathRef.current;
    if (path) {
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: dismiss,
      });

      if (path) {
        tl.to(path, {strokeDashoffset: 0, duration: 0.55, ease: "power2.out"}, 0.05);
      }
      tl.fromTo(
        mrRef.current,
        {opacity: 0, y: 12},
        {opacity: 1, y: 0, duration: 0.35, ease: "power3.out"},
        0.35
      );
      tl.fromTo(
        enRef.current,
        {opacity: 0, y: 14},
        {opacity: 1, y: 0, duration: 0.35, ease: "power3.out"},
        0.58
      );
      tl.to(
        rootRef.current,
        {opacity: 0, duration: 0.38, ease: "power2.inOut"},
        1.15
      );
    }, rootRef);

    return () => ctx.revert();
  }, [visible, reducedMotion]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Opening sequence"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF7F0] paper-texture px-6 text-center"
    >
      <svg
        viewBox="0 0 360 110"
        className="w-64 sm:w-80 text-[#B89455]"
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M20 92 L58 92 L58 46 L74 46 L74 56 L90 56 L90 46 L112 46 L112 92 L145 92 L145 58 C145 34 215 34 215 58 L215 92 L248 92 L248 46 L270 46 L270 56 L286 56 L286 46 L302 46 L302 92 L340 92"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <p
        ref={mrRef}
        className="mt-4 font-display-mr text-2xl sm:text-3xl font-bold text-[#10243B] opacity-0"
      >
        प्रज्ञा पाटील
      </p>
      <h2
        ref={enRef}
        className="mt-1 font-display-en text-lg sm:text-xl tracking-[0.22em] font-bold text-[#B89455] opacity-0"
      >
        PRADNYA PATIL
      </h2>

      <button
        type="button"
        onClick={dismiss}
        className="mt-8 rounded-lg border border-[#B89455]/45 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#10243B] hover:border-[#F47B20] hover:text-[#F47B20] transition-colors"
      >
        {t("hero.skipIntro")}
      </button>
    </div>
  );
};
