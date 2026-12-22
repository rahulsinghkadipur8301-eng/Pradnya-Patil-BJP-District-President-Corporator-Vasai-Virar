import {ArrowLeft, ArrowRight, ChevronDown, ChevronUp, ShieldAlert} from "lucide-react";
import React, {useState} from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {JourneyTimeline} from "../components/JourneyTimeline";
import {CinematicImage} from "../components/shared/CinematicImage";
import type {LanguageCode} from "../data/biography";
import {journeyMilestones} from "../data/journey";
import {useDeviceLayout} from "../hooks/useDeviceLayout";

export const Journey: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "en";
  const {isMobile} = useDeviceLayout();
  const [expandedId, setExpandedId] = useState<string | null>(
    journeyMilestones[0]?.id ?? null
  );

  if (!isMobile) {
    return (
      <main className="relative z-10 min-h-screen glass-page-veil pt-20 pb-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 pt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10243B] hover:text-[#F47B20]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t("nav.home")}</span>
          </Link>
        </div>
        <JourneyTimeline />
      </main>
    );
  }

  return (
    <main className="relative z-10 min-h-screen glass-page-veil px-4 pt-5 pb-12 space-y-6">
      <header className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B89455]">
          {t("sections.journey.category")}
        </p>
        <h1 className="type-section-heading text-[#10243B]">{t("sections.journey.title")}</h1>
        <p className="font-display-mr text-base font-semibold text-[#F47B20]">
          {t("sections.journey.subtitle")}
        </p>
      </header>

      <div className="relative pl-5 space-y-5 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#B89455]/35">
        {journeyMilestones.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <article
              key={item.id}
              className="relative rounded-2xl border border-[#B89455]/30 bg-white p-4 shadow-sm space-y-3"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[18px] top-6 h-3 w-3 rounded-full border-2 border-[#FAF7F0] bg-[#F47B20]"
              />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#F47B20]">
                    {item.archiveTag[lang]} · {item.phaseLabel[lang]}
                  </p>
                  <h2 className="mt-1 font-display-en text-lg font-bold text-[#10243B]">
                    {item.title[lang]}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-label={
                    isOpen ? t("mobileApp.collapseDetails") : t("mobileApp.expandDetails")
                  }
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#B89455]/30 text-[#10243B]"
                >
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>

              <CinematicImage
                src={item.image}
                alt={item.title[lang]}
                aspectRatio="4 / 3"
                focalPoint="50% 25%"
              />

              {isOpen && (
                <div className="space-y-2 border-t border-[#B89455]/20 pt-3">
                  <p className="text-xs font-semibold text-[#B89455]">
                    {item.roleOrContext[lang]} · {item.location[lang]}
                  </p>
                  <p className="text-sm leading-relaxed text-[#4A5568]">{item.description[lang]}</p>
                  {item.privacyNote && (
                    <p className="flex items-center gap-1.5 text-xs text-[#10243B]/75">
                      <ShieldAlert className="h-3.5 w-3.5 text-[#B89455]" />
                      <span>{item.privacyNote[lang]}</span>
                    </p>
                  )}
                  {item.eventId && (
                    <Link
                      to={`/updates/${item.eventId}`}
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#F47B20] pt-1"
                    >
                      <span>{t("sections.meetings.readMore")}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
};

export default Journey;
