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
import {HeroSlideBackground} from "../HeroSlideBackground";
import {JourneyTimeline} from "../JourneyTimeline";
import {LeadershipSection} from "../LeadershipSection";
import {MeetingsSection} from "../MeetingsSection";
import {PhotoGallery} from "../PhotoGallery";
import {SocialConnectSection} from "../SocialConnectSection";

export const MobileHome: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const quality = useAdaptiveQuality();
  const heroRef = useRef<HTMLElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const fgRef = useRef<HTMLDivElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const bgWrap = bgParallaxRef.current;
    const fg = fgRef.current;
    const portraitWrap = portraitWrapRef.current;
    if (!hero || !bgWrap || !fg || !portraitWrap || quality.reducedMotion) return;

    ensureScrollEngine();
    const ctx = gsap.context(() => {
      // Smooth continuous scroll depth without hiding text prematurely
      gsap.to(bgWrap, {
        y: 30,
        scale: 1.03,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.25,
        },
      });

      gsap.to(fg, {
        y: -16,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.22,
        },
      });

      gsap.to(portraitWrap, {
        y: -10,
        scale: 1.025,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 0.25,
        },
      });
    }, hero);

    return () => ctx.revert();
  }, [quality.reducedMotion]);

  return (
    <main id="main-content" className="bg-[#FCF9F2]">
      {/* 01 — Full-screen Mobile & PWA Hero: complete name, designations, and full upper-body portrait framed above bottom nav */}
      <section
        id="hero"
        ref={heroRef}
        aria-label={t("sections.hero.title")}
        className="mobile-hero-section px-4 flex flex-col justify-between"
      >
        <div ref={bgParallaxRef} className="hero-bg-parallax">
          <HeroSlideBackground />
        </div>

        <div ref={fgRef} className="relative z-20 flex flex-col items-start gap-1">
          <div className="hero-seq-mr inline-flex items-center gap-1.5 rounded-full bg-[#FCF9F2]/72 backdrop-blur-sm px-2 py-[1px]">
            <span className="h-[1.5px] w-3 rounded-full bg-[#C95013]" aria-hidden="true" />
            <span className="type-label !text-[9.5px] !tracking-[0.11em] font-bold text-[#6E4D19]">
              {profileIdentity.location[lang]}
            </span>
          </div>

          <h1 className="mobile-hero-name hero-text-halo font-display-en font-extrabold text-[#0B1F35]">
            <span className="hero-seq-first block">{t("hero.firstName")}</span>
            <span className="hero-seq-last block">{t("hero.lastName")}</span>
          </h1>

          <p className="hero-seq-mr hero-text-halo font-display-mr text-[18px] font-bold text-[#0B1F35] leading-[1.15]">
            {profileIdentity.name.mr}
          </p>

          <div
            id="party"
            className="hero-seq-role mt-0.5 w-full rounded-2xl bg-[#FCF9F2]/76 backdrop-blur-md border border-[#B58A45]/35 px-3 py-1.5 shadow-[0_8px_22px_rgba(11,31,53,0.09)] flex items-stretch gap-2.5"
          >
            <span className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#C95013] to-[#B58A45]" aria-hidden="true" />
            <div className="text-[11.5px] leading-[1.28] space-y-1 min-w-0 flex-1">
              <p className="font-bold text-[#0B1F35] pb-1 border-b border-[#C95013]/55">
                {profileIdentity.designation.role[lang]}
              </p>
              <p className="font-semibold text-[#263443] text-[11px] leading-[1.26]">
                {profileIdentity.designation.secondaryRole[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Mirrored transparent white saree portrait: full head-to-arms framed cleanly above the floating bottom navigation */}
        <div
          ref={portraitWrapRef}
          className="mobile-hero-portrait-wrap relative z-10 mt-auto -mx-4 flex items-end justify-center overflow-hidden origin-bottom will-change-transform"
        >
          <img
            id="portrait"
            src={images.heroCutoutResponsive.w768}
            srcSet={`${images.heroCutoutResponsive.w480} 480w, ${images.heroCutoutResponsive.w768} 768w, ${images.heroCutoutResponsive.w1024} 1024w`}
            sizes="130vw"
            alt="Pradnya Patil in a crisp white saree"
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
