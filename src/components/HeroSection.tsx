import {ArrowDown, ArrowUpRight} from "lucide-react";
import React, {useEffect, useRef} from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import type {LanguageCode} from "../data/biography";
import {images} from "../data/images";
import {profileIdentity} from "../data/social";
import {useAdaptiveQuality} from "../hooks/useAdaptiveQuality";
import {ensureScrollEngine, gsap} from "../utils/scrollEngine";
import {HeroSlideBackground} from "./HeroSlideBackground";
import {SocialIcons} from "./shared/SocialIcons";

export const HeroSection: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const quality = useAdaptiveQuality();
  const heroRef = useRef<HTMLElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const fgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const bgWrap = bgParallaxRef.current;
    const fg = fgRef.current;
    if (!hero || !bgWrap || !fg || !quality.enableParallax || quality.reducedMotion) return;

    ensureScrollEngine();
    const ctx = gsap.context(() => {
      gsap.to(bgWrap, {
        y: quality.heroBgParallaxPx,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: quality.scrubValue === false ? false : quality.scrubValue,
        },
      });

      gsap.to(fg, {
        y: -quality.heroHeadingParallaxPx,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: quality.scrubValue === false ? false : quality.scrubValue,
        },
      });
    }, hero);

    return () => ctx.revert();
  }, [
    quality.enableParallax,
    quality.heroBgParallaxPx,
    quality.heroHeadingParallaxPx,
    quality.reducedMotion,
    quality.scrubValue,
  ]);

  const scrollToAbout = () => {
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({behavior: "smooth"});
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label={t("sections.hero.title")}
      className="w-full min-h-[100dvh] pt-[68px] flex items-end"
    >
      {/* Separate scroll-parallax wrapper so CSS continuous sliding never competes */}
      <div ref={bgParallaxRef} className="hero-bg-parallax">
        <HeroSlideBackground />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-end gap-4 lg:gap-8 min-h-[calc(100dvh-68px)]">
        {/* Left: Editorial foreground with coordinated 1.65s non-blocking entry */}
        <div
          ref={fgRef}
          className="lg:col-span-6 flex flex-col justify-center self-center py-6 lg:py-10"
        >
          <div className="hero-seq-mr flex flex-wrap items-center gap-3">
            <span className="type-label text-[#856125]">
              {profileIdentity.location[lang]}
            </span>
          </div>

          <h1 className="mt-3 type-hero-name hero-text-halo text-[#0B1F35]">
            <span className="hero-seq-first block">{t("hero.firstName")}</span>
            <span className="hero-seq-last block">{t("hero.lastName")}</span>
          </h1>

          <p className="hero-seq-mr hero-text-halo mt-3 font-display-mr text-2xl sm:text-3xl font-bold text-[#0B1F35]">
            {profileIdentity.name.mr}
          </p>

          <div id="party" className="hero-seq-role mt-4 flex items-stretch gap-3 pl-0.5">
            <div
              aria-hidden="true"
              className="w-[3px] shrink-0 rounded-full bg-[#C95013]"
            />
            <div className="space-y-2.5">
              <p className="text-sm sm:text-lg font-bold text-[#0B1F35]">
                <strong className="hero-role-accent">
                  {profileIdentity.designation.role[lang]}
                </strong>
              </p>
              <p className="text-xs sm:text-base font-semibold text-[#263443]">
                {profileIdentity.designation.secondaryRole[lang]}
              </p>
            </div>
          </div>

          <div className="hero-seq-cta mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/journey"
              className="btn-editorial-primary btn-arrow-slide inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm sm:text-[15px] font-semibold"
            >
              <span>{t("hero.primaryCta")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              to="/contact"
              className="btn-editorial-secondary btn-arrow-slide inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm sm:text-[15px] font-semibold"
            >
              <span>{t("hero.secondaryCta")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="hero-seq-cta mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#B58A45]/30 pt-4">
            <SocialIcons size="sm" />

            <button
              type="button"
              onClick={scrollToAbout}
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#0B1F35] hover:text-[#C95013] transition-colors"
            >
              <span>{t("hero.scrollIndicator")}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Mirrored transparent white saree cutout with progressive fade mask */}
        <div className="relative lg:col-span-6 flex items-end justify-center lg:justify-end self-end">
          <img
            id="portrait"
            src={images.heroCutoutResponsive.w1024}
            srcSet={`${images.heroCutoutResponsive.w480} 480w, ${images.heroCutoutResponsive.w768} 768w, ${images.heroCutoutResponsive.w1024} 1024w, ${images.heroCutoutResponsive.w4k} 1254w`}
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 520px, 640px"
            alt="Pradnya Patil in a crisp white saree"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="hero-portrait h-auto max-h-[46dvh] lg:max-h-[84dvh] w-auto select-none"
          />
          <div className="hero-portrait-seam" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
