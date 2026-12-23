import React, {useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import type {LanguageCode} from "../../data/biography";
import {images} from "../../data/images";
import {profileIdentity, socialLinks} from "../../data/social";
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

  const role1Ref = useRef<HTMLParagraphElement | null>(null);
  const role2Ref = useRef<HTMLParagraphElement | null>(null);
  const [roleSizes, setRoleSizes] = useState<{r1: number; r2: number; loc: number}>({
    r1: 17.5,
    r2: 16.5,
    loc: 15,
  });

  // Fit both designations cleanly onto one single line matching exact 390px reference proportions
  useEffect(() => {
    let disposed = false;
    let rafId = 0;

    const fitLine = (el: HTMLParagraphElement | null, desiredPx: number, maxWidth: number) => {
      if (!el) return desiredPx;
      const prev = el.style.fontSize;
      el.style.fontSize = `${desiredPx}px`;
      const measured = el.getBoundingClientRect().width;
      el.style.fontSize = prev;
      if (measured <= 0 || measured <= maxWidth) return desiredPx;
      return Math.max(10.5, Number(((desiredPx * maxWidth) / measured).toFixed(2)));
    };

    const measure = () => {
      if (disposed) return;
      const vw = Math.min(window.innerWidth || 390, 480);
      const scale = vw / 390;
      const maxWidth = vw * 0.94;
      const r1 = fitLine(role1Ref.current, Number((17.5 * scale).toFixed(2)), maxWidth);
      const r2 = fitLine(role2Ref.current, Number((16.5 * scale).toFixed(2)), maxWidth);
      const loc = Number(Math.max(12, Math.min(18, 15 * scale)).toFixed(2));
      setRoleSizes((prev) =>
        Math.abs(prev.r1 - r1) < 0.2 && Math.abs(prev.r2 - r2) < 0.2 && Math.abs(prev.loc - loc) < 0.2
          ? prev
          : {r1, r2, loc}
      );
    };

    const schedule = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    schedule();
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!disposed) schedule();
      });
    }
    window.addEventListener("resize", schedule, {passive: true});
    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", schedule);
    };
  }, [lang]);

  return (
    <main id="main-content" className="bg-transparent">
      {/* 01 — Full-screen Mobile & PWA Hero: exact matte black typography with thin champagne gold backing */}
      <section
        id="hero"
        ref={heroRef}
        aria-label={t("sections.hero.title")}
        className="mobile-hero-section px-4 flex flex-col justify-between"
      >
        <div
          ref={fgRef}
          data-mobile-hero-typo
          className="relative z-20 -mx-4 flex w-screen max-w-[100vw] flex-col items-center justify-center text-center pt-0.5 gap-1"
        >
          {/* Location line with sleek tapered muted champagne gold horizontal rules */}
          <div className="hero-seq-mr flex w-full max-w-[92vw] items-center justify-center gap-3 px-2">
            <span
              className="block h-[2.5px] flex-1 max-w-[78px] bg-[#C5A059]"
              style={{clipPath: "polygon(0 50%, 100% 0, 100% 100%)"}}
              aria-hidden="true"
            />
            <span
              className="whitespace-nowrap font-bold leading-[1.2] tracking-[0.02em] text-[#000000]"
              style={{
                fontFamily: "'Noto Serif Devanagari', 'Mukta', serif",
                fontSize: `${roleSizes.loc}px`,
              }}
            >
              {profileIdentity.location[lang]}
            </span>
            <span
              className="block h-[2.5px] flex-1 max-w-[78px] bg-[#C5A059]"
              style={{clipPath: "polygon(0 0, 100% 50%, 0 100%)"}}
              aria-hidden="true"
            />
          </div>

          {/* Pure matte black English & Marathi names with thin #C5A059 dimensional offset */}
          <div className="w-full overflow-visible">
            <HeroTypography3D
              firstName={t("hero.firstName")}
              lastName={t("hero.lastName")}
              marathiName={profileIdentity.name.mr}
              lang={lang}
              variant="mobile"
            />
          </div>

          {/* Single-line pure matte black designations with thin solid #C5A059 separator */}
          <div
            id="party"
            className="hero-seq-role flex w-full flex-col items-center justify-center gap-1 px-2"
          >
            <p
              ref={role1Ref}
              data-mobile-hero-role1
              className="whitespace-nowrap font-bold leading-[1.22] text-[#000000]"
              style={{
                fontFamily: "'Noto Serif Devanagari', 'Mukta', sans-serif",
                fontSize: `${roleSizes.r1}px`,
              }}
            >
              {profileIdentity.designation.role[lang]}
            </p>
            <span className="block h-[1.5px] w-[min(86%,336px)] bg-[#C5A059]" aria-hidden="true" />
            <p
              ref={role2Ref}
              data-mobile-hero-role2
              className="whitespace-nowrap font-bold leading-[1.22] text-[#000000]"
              style={{
                fontFamily: "'Noto Serif Devanagari', 'Mukta', sans-serif",
                fontSize: `${roleSizes.r2}px`,
              }}
            >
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

        {/* Official social media handles bar seated neatly in the space below the hero portrait */}
        <div
          data-mobile-hero-socials
          className="relative z-20 mt-6 flex w-full items-center justify-center"
        >
          <div className="grid w-full max-w-[366px] grid-cols-[1fr_auto_1fr] items-center rounded-2xl border border-[#B58A45]/45 bg-[#FCF9F2]/94 px-1.5 py-1.5 shadow-[0_8px_24px_rgba(11,31,53,0.12)]">
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram (${socialLinks.instagramHandle})`}
              className="flex min-h-[44px] min-w-0 items-center justify-center gap-2 rounded-xl px-2 py-1.5 text-left transition-colors duration-200 hover:bg-[#C95013]/10 active:scale-[0.98]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B58A45]/45 bg-white text-[#C95013] shadow-[0_2px_6px_rgba(11,31,53,0.06)]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-none stroke-current"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="text-[10px] font-semibold tracking-[0.02em] text-[#856125]">
                  {t("sections.social.switchInstagram")}
                </span>
                <span className="truncate text-[11px] font-bold text-[#0B1F35] min-[375px]:text-[12px]">
                  {socialLinks.instagramHandle}
                </span>
              </span>
            </a>

            <span className="mx-1 h-8 w-px bg-[#C5A059]/45" aria-hidden="true" />

            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Facebook (${socialLinks.facebookLabel})`}
              className="flex min-h-[44px] min-w-0 items-center justify-center gap-2 rounded-xl px-2 py-1.5 text-left transition-colors duration-200 hover:bg-[#0B1F35]/8 active:scale-[0.98]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#B58A45]/45 bg-white text-[#0B1F35] shadow-[0_2px_6px_rgba(11,31,53,0.06)]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-none stroke-current"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="text-[10px] font-semibold tracking-[0.02em] text-[#856125]">
                  {t("sections.social.switchFacebook")}
                </span>
                <span className="truncate text-[11px] font-bold text-[#0B1F35] min-[375px]:text-[12px]">
                  {socialLinks.facebookLabel}
                </span>
              </span>
            </a>
          </div>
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
