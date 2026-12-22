import React, {useEffect, useRef} from "react";
import {useTranslation} from "react-i18next";
import type {LanguageCode} from "../../data/biography";
import {images} from "../../data/images";
import {profileIdentity} from "../../data/social";
import {useAdaptiveQuality} from "../../hooks/useAdaptiveQuality";
import {ensureScrollEngine, gsap} from "../../utils/scrollEngine";
import {AboutSection} from "../AboutSection";
import {CinematicAudience} from "../CinematicAudience";
import {CommunitySection} from "../CommunitySection";
import {ContactSection} from "../ContactSection";
import {CultureSection} from "../CultureSection";
import {EventsSection} from "../EventsSection";
import {JourneyTimeline} from "../JourneyTimeline";
import {LeadershipSection} from "../LeadershipSection";
import {MeetingsSection} from "../MeetingsSection";
import {PhotoGallery} from "../PhotoGallery";
import {SocialConnectSection} from "../SocialConnectSection";
import {HeroTypography3D} from "../three/HeroTypography3D";

export const MobileHome: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const quality = useAdaptiveQuality();
  const heroRef = useRef<HTMLElement | null>(null);
  const fgRef = useRef<HTMLDivElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const fg = fgRef.current;
    const portraitWrap = portraitWrapRef.current;
    if (!hero || !fg || !portraitWrap || quality.reducedMotion) return;

    ensureScrollEngine();
    const ctx = gsap.context(() => {
      gsap.to(fg, {
        y: -14,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.25,
        },
      });

      gsap.to(portraitWrap, {
        y: -8,
        scale: 1.02,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.28,
        },
      });
    }, hero);

    return () => ctx.revert();
  }, [quality.reducedMotion]);

  return (
    <main id="main-content" className="bg-transparent">
      {/* 01 — Full-screen Mobile & PWA Hero: centered gold-beveled 3D name, borderless designations over vivid moving mosaic, sharp unblurred portrait */}
      <section
        id="hero"
        ref={heroRef}
        aria-label={t("sections.hero.title")}
        className="mobile-hero-section px-4 flex flex-col justify-between"
      >
        <div ref={fgRef} className="relative z-20 flex w-full flex-col items-center text-center pt-1 gap-1.5">
          {/* Location line with tapering gold horizontal rules */}
          <div className="hero-seq-mr flex w-full max-w-[330px] items-center justify-center gap-2.5">
            <span className="hero-gold-wing-left" aria-hidden="true" />
            <span className="hero-text-halo whitespace-nowrap text-[12px] font-extrabold tracking-[0.06em] text-[#0A0A0A]">
              {profileIdentity.location[lang]}
            </span>
            <span className="hero-gold-wing-right" aria-hidden="true" />
          </div>

          {/* Centered single-line pure black 3D text with rich golden backing */}
          <div className="w-[calc(100%+18px)] -mx-2 max-w-[440px]">
            <HeroTypography3D
              firstName={t("hero.firstName")}
              lastName={t("hero.lastName")}
              marathiName={profileIdentity.name.mr}
              lang={lang}
              variant="mobile"
            />
          </div>

          {/* Centered borderless designations with crisp gold hairline divider */}
          <div
            id="party"
            className="hero-seq-role flex w-full max-w-[356px] flex-col items-center gap-1 px-2"
          >
            <p className="hero-text-halo text-[14px] font-extrabold leading-[1.3] text-[#060606]">
              {profileIdentity.designation.role[lang]}
            </p>
            <span className="hero-designation-divider" aria-hidden="true" />
            <p className="hero-text-halo text-[13px] font-bold leading-[1.3] text-[#0A0A0A]">
              {profileIdentity.designation.secondaryRole[lang]}
            </p>
          </div>
        </div>

        {/* Mirrored transparent white saree portrait: sharp full head-to-arms framed cleanly above floating bottom navigation */}
        <div
          ref={portraitWrapRef}
          className="mobile-hero-portrait-wrap relative z-10 mt-auto -mx-4 flex items-end justify-center overflow-hidden origin-bottom will-change-transform"
        >
          <img
            id="portrait"
            src={images.heroCutoutResponsive.w768}
            srcSet={`${images.heroCutoutResponsive.w480} 480w, ${images.heroCutoutResponsive.w768} 768w, ${images.heroCutoutResponsive.w1024} 1024w`}
            sizes="130vw"
            alt={lang === "en" ? "Pradnya Patil in a crisp white saree" : "पांढऱ्या साडीतील प्रज्ञा पाटील"}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="hero-portrait mobile-hero-portrait h-auto w-auto max-w-none select-none"
          />
          <div className="hero-portrait-seam" aria-hidden="true" />
        </div>
      </section>

      {/* 02 — Introduction and Biography */}
      <AboutSection />

      {/* 03 — Leadership and Responsibilities */}
      <LeadershipSection />

      {/* 04 — Public Addresses */}
      <CinematicAudience />

      {/* 05 — Community Engagement */}
      <CommunitySection />

      {/* 06 — Public Service & Journey Timeline */}
      <JourneyTimeline />

      {/* 07 — Meetings and Public Engagements */}
      <MeetingsSection />

      {/* 08 — Culture and Traditions */}
      <CultureSection />

      {/* 09 — Events and Activities */}
      <EventsSection />

      {/* 10 — Interactive Photo Gallery */}
      <PhotoGallery limit={0} />

      {/* 11 — Social Media and Digital Presence */}
      <SocialConnectSection />

      {/* 12 — Contact and Office Location */}
      <ContactSection />
    </main>
  );
};

export default MobileHome;
