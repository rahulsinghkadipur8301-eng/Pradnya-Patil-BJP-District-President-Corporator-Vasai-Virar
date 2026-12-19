import {useEffect, useState} from "react";
import {useAppStore} from "../store/appStore";

export function useReducedMotion(): boolean {
  const animationsEnabled = useAppStore((s) => s.animationsEnabled);
  const [systemReduced, setSystemReduced] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setSystemReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return systemReduced || !animationsEnabled;
}
