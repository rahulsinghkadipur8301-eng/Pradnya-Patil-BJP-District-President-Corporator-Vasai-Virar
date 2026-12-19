import {ArrowRight, MapPin} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import type {LanguageCode} from "../data/biography";
import {eventsData} from "../data/events";
import {useAppStore} from "../store/appStore";
import {CinematicImage} from "./shared/CinematicImage";
import {FullScreenSection} from "./shared/FullScreenSection";
import {SectionHeading} from "./shared/SectionHeading";

export const MeetingsSection: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const openLightbox = useAppStore((s) => s.openLightbox);

  const featured = eventsData.filter((e) => e.featuredInMeetings);
  const primary = featured[0];
  const secondary = featured[1];

  if (!primary) return null;

  return (
    <FullScreenSection
      sectionId="meetings"
      sectionNumber="07"
      theme="ivory"
      desktopLayout="asymmetric"
      animationType="editorial"
    >
      <div className="space-y-10">
        <SectionHeading
          number={t("sections.meetings.num")}
          category={t("sections.meetings.category")}
          title={t("sections.meetings.title")}
        />

        {/* Asymmetric 65% / 35% editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-10">
          {/* Primary 65% feature */}
          <article className="lg:col-span-8 space-y-4">
            <CinematicImage
              src={primary.image}
              alt={primary.title[lang]}
              aspectRatio="16 / 10"
              focalPoint="50% 28%"
              revealDirection="left"
              enableLightbox
              onOpenLightbox={() => openLightbox("gal-document-submission")}
            />
            <div className="type-label flex flex-wrap items-center gap-3 text-[#856125]">
              <span>{primary.dateLabel[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#0B1F35]">
                <MapPin className="h-3.5 w-3.5 text-[#C95013]" />
                {primary.location[lang]}
              </span>
            </div>
            <h3 className="type-subheading font-display-mr text-[#0B1F35]">
              {primary.title[lang]}
            </h3>
            <p className="type-body text-[#526174]">{primary.summary[lang]}</p>
            <Link
              to={`/events/${primary.id}`}
              className="btn-arrow-slide inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#B0430D] hover:text-[#0B1F35] transition-colors"
            >
              <span>{t("sections.meetings.readMore")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>

          {/* Secondary 35% feature */}
          {secondary && (
            <article className="lg:col-span-4 space-y-4 rounded-[20px] border border-[#B58A45]/30 bg-[#F5EBDC] p-5 shadow-[0_10px_28px_rgba(11,31,53,0.05)]">
              <CinematicImage
                src={secondary.image}
                alt={secondary.title[lang]}
                aspectRatio="4 / 3"
                focalPoint="50% 30%"
                revealDirection="right"
                enableLightbox
                onOpenLightbox={() => openLightbox("gal-document-submission")}
              />
              <p className="type-label !text-[12px] text-[#856125]">
                {secondary.location[lang]}
              </p>
              <h3 className="font-display-mr text-xl font-bold text-[#0B1F35]">
                {secondary.title[lang]}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#263443]">{secondary.summary[lang]}</p>
              <Link
                to={`/events/${secondary.id}`}
                className="btn-arrow-slide inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#0B1F35] hover:text-[#C95013] transition-colors"
              >
                <span>{t("sections.meetings.readMore")}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          )}
        </div>
      </div>
    </FullScreenSection>
  );
};
