import {ArrowRight} from "lucide-react";
import React, {useEffect, useRef} from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {images} from "../data/images";
import {useReducedMotion} from "../hooks/useReducedMotion";
import {FullScreenSection} from "./shared/FullScreenSection";

export const CinematicAudience: React.FC = () => {
  const {t} = useTranslation();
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
            className="absolute inset-0 h-full w-full object-cover object-[50%_28%]"
          />
        ) : (
          <video
            ref={videoRef}
            src="/media/public_address.mp4"
            poster={images.audienceSpeech}
            loop
            muted
            playsInline
            preload="none"
            aria-label="Pradnya Patil addressing citizens and delegates from the lectern"
            className="absolute inset-0 h-full w-full object-cover object-[50%_24%]"
          />
        )}

        {/* Midnight navy gradient overlay for crisp typography readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071525]/94 via-[#0B1F35]/52 to-[#0B1F35]/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 py-10 sm:px-8 lg:px-14 lg:py-14">
          <div className="type-label flex items-center gap-3 text-[#E2C285]">
            <span className="tabular-nums font-bold">{t("sections.audience.num")}</span>
            <span
              data-reveal-line
              className="inline-block h-[1.5px] w-10 bg-[#E2C285]"
              aria-hidden="true"
            />
            <span>{t("sections.audience.category")}</span>
          </div>

          <h2
            data-reveal-heading
            className="mt-3 type-section-heading text-[#FCF9F2] max-w-2xl"
          >
            {t("sections.audience.title")}
          </h2>

          <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#FCF9F2]/92">
            {t("sections.audience.description")}
          </p>

          <div className="mt-6">
            <Link
              to="/updates?category=addresses"
              className="btn-arrow-slide inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#C95013] px-6 py-3 text-sm sm:text-[15px] font-semibold text-white shadow-lg transition-all duration-200 hover:bg-[#A8410E] hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>{t("sections.audience.cta")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </FullScreenSection>
  );
};
