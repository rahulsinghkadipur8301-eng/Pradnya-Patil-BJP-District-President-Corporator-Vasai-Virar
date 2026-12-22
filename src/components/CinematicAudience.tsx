import React, {useEffect, useRef} from "react";
import {images} from "../data/images";
import {useReducedMotion} from "../hooks/useReducedMotion";
import {FullScreenSection} from "./shared/FullScreenSection";

export const CinematicAudience: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame || reducedMotion) return;

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      {threshold: 0.15, rootMargin: "120px 0px"}
    );

    obs.observe(frame);
    return () => {
      obs.disconnect();
      video.pause();
    };
  }, [reducedMotion]);

  return (
    <FullScreenSection
      sectionId="audience"
      sectionNumber="04"
      theme="navy"
      desktopLayout="fullbleed"
      animationType="expand"
      className="!px-0 !py-0 lg:!px-0 lg:!py-0 overflow-hidden"
    >
      <div
        ref={frameRef}
        className="relative mx-auto flex h-[64dvh] sm:h-[70dvh] lg:h-[84dvh] w-full items-end overflow-hidden"
      >
        {reducedMotion ? (
          <img
            src={images.audienceSpeech}
            alt="Pradnya Patil addressing a packed hall of citizens and colleagues from the lectern"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[50%_24%]"
          />
        ) : (
          <video
            ref={videoRef}
            src="/media/public_address.mp4"
            poster={images.audienceSpeech}
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="Pradnya Patil addressing citizens and delegates from the lectern"
            className="absolute inset-0 h-full w-full object-cover object-[50%_24%]"
          />
        )}
      </div>
    </FullScreenSection>
  );
};
