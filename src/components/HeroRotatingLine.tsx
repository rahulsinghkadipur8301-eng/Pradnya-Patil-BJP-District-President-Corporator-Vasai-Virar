import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {useReducedMotion} from "../hooks/useReducedMotion";

export const HeroRotatingLine: React.FC<{className?: string}> = ({className = ""}) => {
  const {t, i18n} = useTranslation();
  const reducedMotion = useReducedMotion();
  const raw = t("hero.rotatingLines", {returnObjects: true});
  const lines = Array.isArray(raw) ? raw.filter((item): item is string => typeof item === "string") : [];
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setIndex(0);
    setVisible(true);
  }, [i18n.language]);

  useEffect(() => {
    if (reducedMotion || lines.length <= 1) return;
    let swapTimer = 0;
    const interval = window.setInterval(() => {
      setVisible(false);
      swapTimer = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % lines.length);
        setVisible(true);
      }, 280);
    }, 5500);

    return () => {
      window.clearInterval(interval);
      if (swapTimer) window.clearTimeout(swapTimer);
    };
  }, [lines.length, reducedMotion]);

  if (!lines.length) return null;

  return (
    <p
      aria-live="off"
      className={`inline-flex items-center gap-2 rounded-full glass-pill px-3 py-1 transition-opacity duration-300 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      } ${className}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C95013]" aria-hidden="true" />
      <span>{lines[index % lines.length]}</span>
    </p>
  );
};
