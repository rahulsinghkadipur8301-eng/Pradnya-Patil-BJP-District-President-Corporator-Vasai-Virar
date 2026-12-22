import {ArrowDown, ArrowUpRight} from "lucide-react";
import React, {useEffect, useRef} from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import type {LanguageCode} from "../data/biography";
import {images} from "../data/images";
import {profileIdentity} from "../data/social";
import {useAdaptiveQuality} from "../hooks/useAdaptiveQuality";
import {ensureScrollEngine, gsap} from "../utils/scrollEngine";
import {HeroRotatingLine} from "./HeroRotatingLine";
import {SocialIcons} from "./shared/SocialIcons";
import {HeroTypography3D} from "./three/HeroTypography3D";

export const HeroSection: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const quality = useAdaptiveQuality();
  const heroRef = useRef<HTMLElement | null>(null);
  const fgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const fg = fgRef.current;
    if (!hero || !fg || !quality.enableParallax || quality.reducedMotion) return;

    ensureScrollEngine();
    const ctx = gsap.context(() => {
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
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-end gap-4 lg:gap-8 min-h-[calc(100dvh-68px)]">
        {/* Left: Editorial foreground with Three.js 3D typography + permanent designations */}
        <div
          ref={fgRef}
          className="lg:col-span-6 flex flex-col justify-center self-center py-6 lg:py-10"
        >
          <div className="hero-seq-mr flex flex-wrap items-center gap-3">
            <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 type-label !text-[11px] text-[#6E4D19]">
              <span className="h-[1.5px] w-3 rounded-full bg-[#C95013]" aria-hidden="true" />
              {profileIdentity.location[lang]}
            </span>
          </div>

          <div className="mt-2 w-full max-w-[560px]">
            <HeroTypography3D
              firstName={t("hero.firstName")}
              lastName={t("hero.lastName")}
              marathiName={profileIdentity.name.mr}
              lang={lang}
              variant="desktop"
            />
          </div>

          <div
            id="party"
            className="hero-seq-role glass-card-strong mt-3 flex items-stretch gap-3 rounded-2xl px-4 py-3.5 max-w-xl"
          >
            <div
              aria-hidden="true"
              className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#C95013] to-[#B58A45]"
            />
            <div className="space-y-2">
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

          <HeroRotatingLine className="mt-3 self-start w-fit text-sm sm:text-[14.5px] font-semibold text-[#0B1F35]" />

          <div className="hero-seq-cta mt-5 flex flex-wrap items-center gap-3">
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

          <div className="hero-seq-cta mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#B58A45]/35 pt-4">
            <SocialIcons size="sm" />

            <button
              type="button"
              onClick={scrollToAbout}
              className="glass-pill inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 text-xs font-semibold tracking-[0.12em] text-[#0B1F35] hover:text-[#C95013] transition-colors"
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
