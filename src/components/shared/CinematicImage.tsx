import {ImageOff, Maximize2} from "lucide-react";
import React, {useEffect, useRef, useState} from "react";
import {useAdaptiveQuality} from "../../hooks/useAdaptiveQuality";
import {ensureScrollEngine, gsap} from "../../utils/scrollEngine";

export interface CinematicImageProps {
  src: string;
  alt: string;
  placeholder?: string;
  aspectRatio?: string;
  focalPoint?: string;
  loadingPriority?: "hero" | "eager" | "lazy";
  revealDirection?: "up" | "down" | "left" | "right";
  animationDuration?: number;
  parallaxIntensity?: number;
  roundedCorners?: string;
  enableHover?: boolean;
  enableLightbox?: boolean;
  onOpenLightbox?: () => void;
  maxNaturalWidth?: number;
  caption?: string;
  className?: string;
  imgClassName?: string;
  transparentFrame?: boolean;
}

export const CinematicImage: React.FC<CinematicImageProps> = ({
  src,
  alt,
  placeholder,
  aspectRatio = "4 / 3",
  focalPoint = "50% 35%",
  loadingPriority = "lazy",
  revealDirection = "up",
  parallaxIntensity = 0.04,
  roundedCorners = "rounded-[18px]",
  enableHover = true,
  enableLightbox = false,
  onOpenLightbox,
  maxNaturalWidth,
  caption,
  className = "",
  imgClassName = "",
  transparentFrame = false,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const quality = useAdaptiveQuality();
  const isHero = loadingPriority === "hero";

  const [loaded, setLoaded] = useState(isHero);
  const [failed, setFailed] = useState(false);

  // Scroll-synchronised reveal (opacity 0.15->1, scale 1.035->1, y 20->0) via unified GSAP ScrollTrigger
  useEffect(() => {
    const figure = containerRef.current;
    const img = imgRef.current;
    if (!figure || !img || isHero || quality.reducedMotion || quality.level === "low") return;

    ensureScrollEngine();
    const yOffset =
      revealDirection === "down"
        ? -Math.round(quality.imageShiftPx * 0.7)
        : revealDirection === "up"
          ? quality.imageShiftPx
          : Math.round(quality.imageShiftPx * 0.5);
    const xOffset =
      quality.enableDirectionalMasks && revealDirection === "left"
        ? -14
        : quality.enableDirectionalMasks && revealDirection === "right"
          ? 14
          : 0;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        figure,
        {
          opacity: 0.15,
          y: yOffset,
          x: xOffset,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: figure,
            start: "top 94%",
            end: "top 58%",
            scrub: quality.isMobile ? 0.25 : 0.4,
          },
        }
      );

      gsap.fromTo(
        img,
        {scale: 1.035},
        {
          scale: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: figure,
            start: "top 94%",
            end: "top 58%",
            scrub: quality.isMobile ? 0.25 : 0.4,
          },
        }
      );
    }, figure);

    return () => ctx.revert();
  }, [
    isHero,
    quality.enableDirectionalMasks,
    quality.imageShiftPx,
    quality.isMobile,
    quality.level,
    quality.reducedMotion,
    revealDirection,
  ]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el || quality.reducedMotion || !enableHover || quality.isMobile || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-ny * 1.4).toFixed(2);
    const ry = (nx * 1.4).toFixed(2);
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const handlePointerLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = "";
    }
  };

  return (
    <figure
      ref={containerRef}
      data-reveal-frame
      data-parallax={parallaxIntensity}
      style={maxNaturalWidth ? {maxWidth: `${maxNaturalWidth}px`} : undefined}
      className={`group relative w-full ${className}`}
    >
      <div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          aspectRatio: transparentFrame ? undefined : aspectRatio,
          transition: "transform 480ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        className={`relative overflow-hidden ${roundedCorners} ${
          transparentFrame
            ? "bg-transparent"
            : "bg-[#F5EBDC] border border-[#B58A45]/30 shadow-[0_14px_34px_rgba(11,31,53,0.08)]"
        }`}
      >
        {!transparentFrame && !loaded && !failed && (
          <div aria-hidden="true" className="absolute inset-0 bg-[#F5EBDC]">
            {placeholder && (
              <img
                src={placeholder}
                alt=""
                className="h-full w-full object-cover blur-md scale-105 opacity-60"
              />
            )}
          </div>
        )}

        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#EDE2D1] p-6 text-center text-[#0B1F35]">
            <ImageOff className="h-6 w-6 text-[#856125]" />
            <span className="text-xs font-medium">{alt}</span>
          </div>
        ) : (
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            loading={isHero || loadingPriority === "eager" ? "eager" : "lazy"}
            decoding={isHero ? "sync" : "async"}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            style={{
              objectPosition: focalPoint,
            }}
            className={`h-full w-full object-cover transition-transform duration-500 ${
              enableHover && !quality.reducedMotion ? "lg:group-hover:scale-[1.03]" : ""
            } ${imgClassName}`}
          />
        )}

        {enableLightbox && onOpenLightbox && !failed && (
          <button
            type="button"
            onClick={onOpenLightbox}
            aria-label={`Open full view: ${alt}`}
            className="absolute bottom-3 right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F35]/90 text-[#FCF9F2] opacity-90 shadow-md transition-all duration-200 hover:bg-[#C95013] hover:scale-105 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        )}
      </div>

      {caption && (
        <figcaption className="mt-3 text-sm leading-relaxed text-[#526174]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
