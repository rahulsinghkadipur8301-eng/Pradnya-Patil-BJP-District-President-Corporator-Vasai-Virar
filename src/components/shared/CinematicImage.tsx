import {ImageOff, Maximize2} from "lucide-react";
import React, {useRef, useState} from "react";
import {useAdaptiveQuality} from "../../hooks/useAdaptiveQuality";
import {useOnceReveal} from "../../hooks/useOnceReveal";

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
  focalPoint = "50% 30%",
  loadingPriority = "lazy",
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
  const frameRef = useRef<HTMLDivElement | null>(null);
  const quality = useAdaptiveQuality();
  const isHero = loadingPriority === "hero";
  const {ref: revealRef, revealed} = useOnceReveal<HTMLElement>();

  const [loaded, setLoaded] = useState(isHero);
  const [failed, setFailed] = useState(false);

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
      ref={revealRef}
      data-reveal-frame
      data-revealed={isHero || revealed ? "true" : "false"}
      data-parallax={parallaxIntensity}
      style={maxNaturalWidth ? {maxWidth: `${maxNaturalWidth}px`} : undefined}
      className={`group relative w-full ${isHero ? "" : "reveal-item"} ${className}`}
    >
      <div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          aspectRatio: transparentFrame ? undefined : aspectRatio,
          transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={`relative overflow-hidden ${roundedCorners} ${
          transparentFrame
            ? "bg-transparent"
            : "bg-[#F5EBDC] border border-[#B58A45]/35 shadow-[0_10px_28px_rgba(11,31,53,0.09)]"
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
            src={src}
            alt={alt}
            loading={isHero || loadingPriority === "eager" ? "eager" : "lazy"}
            decoding={isHero ? "sync" : "async"}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            onClick={enableLightbox && onOpenLightbox ? onOpenLightbox : undefined}
            style={{
              objectPosition: focalPoint,
            }}
            className={`h-full w-full object-cover opacity-100 transition-transform duration-500 ${
              enableLightbox && onOpenLightbox ? "cursor-pointer" : ""
            } ${
              enableHover && !quality.reducedMotion ? "lg:group-hover:scale-[1.03]" : ""
            } ${imgClassName}`}
          />
        )}

        {enableLightbox && onOpenLightbox && !failed && (
          <button
            type="button"
            onClick={onOpenLightbox}
            aria-label={alt}
            className="absolute bottom-3 right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F35]/90 text-[#FCF9F2] opacity-95 shadow-md transition-all duration-200 hover:bg-[#C95013] hover:scale-105 lg:opacity-0 lg:group-hover:opacity-100 focus-visible:opacity-100"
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
