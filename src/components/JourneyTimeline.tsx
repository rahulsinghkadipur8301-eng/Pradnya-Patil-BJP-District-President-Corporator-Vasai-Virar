import {ArrowRight, ShieldAlert} from "lucide-react";
import React, {useEffect, useRef} from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import type {LanguageCode} from "../data/biography";
import {journeyMilestones} from "../data/journey";
import {useAdaptiveQuality} from "../hooks/useAdaptiveQuality";
import {ensureScrollEngine, gsap} from "../utils/scrollEngine";
import {CinematicImage} from "./shared/CinematicImage";
import {FullScreenSection} from "./shared/FullScreenSection";
import {SectionHeading} from "./shared/SectionHeading";

export const JourneyTimeline: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const quality = useAdaptiveQuality();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const rail = railRef.current;
    if (!timeline || !rail || quality.reducedMotion) return;

    ensureScrollEngine();
    const ctx = gsap.context(() => {
      // Gold vertical line draws downward and reverses naturally on upward scroll
      gsap.fromTo(
        rail,
        {scaleY: 0.04, transformOrigin: "top center"},
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 75%",
            end: "bottom 75%",
            scrub: quality.isMobile ? 0.2 : 0.45,
          },
        }
      );

      // Highlight milestone dot nodes as each milestone crosses mid-viewport
      const nodes = timeline.querySelectorAll("[data-timeline-node]");
      nodes.forEach((node) => {
        gsap.fromTo(
          node,
          {scale: 0.85, backgroundColor: "#FCF9F2", borderColor: "#B58A45"},
          {
            scale: 1.2,
            backgroundColor: "#C95013",
            borderColor: "#C95013",
            ease: "power2.out",
            scrollTrigger: {
              trigger: node,
              start: "top 72%",
              end: "top 58%",
              scrub: 0.25,
            },
          }
        );
      });
    }, timeline);

    return () => ctx.revert();
  }, [quality.isMobile, quality.reducedMotion]);

  return (
    <FullScreenSection
      sectionId="journey"
      sectionNumber="06"
      theme="champagne"
      desktopLayout="centered"
      animationType="stagger"
    >
      <div className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            number={t("sections.journey.num")}
            category={t("sections.journey.category")}
            title={t("sections.journey.title")}
          />

          <Link
            to="/journey"
            className="btn-editorial-secondary btn-arrow-slide inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <span>{t("sections.journey.cta")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Architectural Golden Scroll-Controlled Timeline */}
        <div ref={timelineRef} className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#B58A45]/25"
          >
            <div
              ref={railRef}
              data-timeline-line
              className="h-full w-full bg-gradient-to-b from-[#C95013] to-[#B58A45]"
            />
          </div>

          <div className="space-y-12 lg:space-y-16">
            {journeyMilestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <article
                  key={item.id}
                  className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-12"
                >
                  {/* Scroll-activated timeline center node */}
                  <span
                    data-timeline-node
                    aria-hidden="true"
                    className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 border-[#B58A45] bg-[#FCF9F2] shadow-sm z-10"
                  />

                  <div className={`lg:col-span-6 ${isLeft ? "lg:order-1" : "lg:order-2"}`}>
                    <CinematicImage
                      src={item.image}
                      alt={item.title[lang]}
                      aspectRatio="4 / 3"
                      focalPoint={item.id === "civic-election-archive" ? "50% 8%" : "50% 25%"}
                      revealDirection={isLeft ? "left" : "right"}
                    />
                  </div>

                  <div
                    className={`lg:col-span-6 glass-card rounded-3xl p-5 sm:p-7 ${
                      isLeft ? "lg:order-2" : "lg:order-1 lg:text-right"
                    } space-y-2.5`}
                  >
                    <p className="type-label text-[#B0430D]">
                      {item.archiveTag[lang]} · {item.phaseLabel[lang]}
                    </p>
                    <h3 className="type-subheading font-display-mr text-[#0B1F35]">
                      {item.title[lang]}
                    </h3>
                    <p className="text-sm font-semibold text-[#856125]">
                      {item.roleOrContext[lang]} · {item.location[lang]}
                    </p>
                    <p className="type-body text-[#263443]">
                      {item.description[lang]}
                    </p>

                    {item.privacyNote && (
                      <p
                        className={`inline-flex items-center gap-1.5 text-xs text-[#526174] pt-1 ${
                          isLeft ? "" : "lg:justify-end"
                        }`}
                      >
                        <ShieldAlert className="h-3.5 w-3.5 text-[#856125]" />
                        <span>{item.privacyNote[lang]}</span>
                      </p>
                    )}

                    {item.eventId && (
                      <div className="pt-2">
                        <Link
                          to={`/events/${item.eventId}`}
                          className="btn-arrow-slide inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#0B1F35] hover:text-[#C95013] transition-colors"
                        >
                          <span>{t("sections.meetings.readMore")}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </FullScreenSection>
  );
};
