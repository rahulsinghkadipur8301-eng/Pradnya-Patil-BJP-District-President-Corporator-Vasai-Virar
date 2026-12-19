import React, {useEffect, useRef, useState} from "react";
import {useReducedMotion} from "../../hooks/useReducedMotion";
import {MOTION_CONFIG} from "../../utils/motionConfig";

function useOnceVisible(threshold: number = MOTION_CONFIG.viewportThreshold) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      {threshold, rootMargin: "0px 0px -32px 0px"}
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, visible]);

  return {ref, visible};
}

export const SectionReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}> = ({children, className = "", delayMs = 0}) => {
  const reduced = useReducedMotion();
  const {ref, visible} = useOnceVisible();
  const isShown = reduced || visible;

  return (
    <div
      ref={ref}
      data-visible={isShown ? "true" : "false"}
      style={delayMs ? {transitionDelay: `${delayMs}ms`} : undefined}
      className={`reveal-section ${className}`}
    >
      {children}
    </div>
  );
};

export const TextReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}> = ({children, className = "", delayMs = 0}) => {
  const reduced = useReducedMotion();
  const {ref, visible} = useOnceVisible(0.1);
  const isShown = reduced || visible;

  return (
    <div
      ref={ref}
      data-visible={isShown ? "true" : "false"}
      style={delayMs ? {transitionDelay: `${delayMs}ms`} : undefined}
      className={`reveal-text ${className}`}
    >
      {children}
    </div>
  );
};

export const ImageReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({children, className = ""}) => {
  const reduced = useReducedMotion();
  const {ref, visible} = useOnceVisible(0.1);
  const isShown = reduced || visible;

  return (
    <div
      ref={ref}
      data-visible={isShown ? "true" : "false"}
      className={`reveal-image ${className}`}
    >
      {children}
    </div>
  );
};

export const StaggerContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({children, className = ""}) => (
  <div className={className}>{children}</div>
);

export const ParallaxLayer: React.FC<{
  children: React.ReactNode;
  className?: string;
  strength?: number;
}> = ({children, className = "", strength = MOTION_CONFIG.parallaxMaxDesktop}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let rafId = 0;
    let listening = false;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - vh / 2) / vh));
      const maxShift =
        window.innerWidth < 768 ? Math.min(strength, MOTION_CONFIG.parallaxMaxMobile) : strength;
      el.style.transform = `translate3d(0, ${(progress * maxShift).toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const start = () => {
      if (listening) return;
      listening = true;
      update();
      window.addEventListener("scroll", onScroll, {passive: true});
    };

    const stop = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      start();
      return () => {
        stop();
        el.style.transform = "";
      };
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      {rootMargin: "160px 0px"}
    );
    obs.observe(el);

    return () => {
      obs.disconnect();
      stop();
      el.style.transform = "";
    };
  }, [reduced, strength]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export const PageTransition: React.FC<{
  routeKey: string;
  children: React.ReactNode;
  className?: string;
}> = ({routeKey, children, className = ""}) => (
  <div key={routeKey} className={`route-enter ${className}`}>
    {children}
  </div>
);

export const AnimatedButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement>
> = ({className = "", children, ...rest}) => (
  <button
    className={`btn-arrow-slide transition-all duration-200 active:scale-[0.98] ${className}`}
    {...rest}
  >
    {children}
  </button>
);

/**
 * Pure DOM-ref ScrollProgress bar (ZERO React state updates on scroll).
 */
export const ScrollProgress: React.FC<{className?: string}> = ({className = ""}) => {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("resize", onScroll, {passive: true});
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={`h-[2px] w-full bg-transparent overflow-hidden ${className}`} aria-hidden="true">
      <div
        ref={barRef}
        style={{transform: "scaleX(0)", transformOrigin: "left center"}}
        className="h-full w-full bg-gradient-to-r from-[#B58A45] to-[#C95013]"
      />
    </div>
  );
};
