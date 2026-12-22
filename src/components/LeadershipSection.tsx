import {ArrowRight} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {biographyData, type LanguageCode} from "../data/biography";
import {images} from "../data/images";
import {useAppStore} from "../store/appStore";
import {CinematicImage} from "./shared/CinematicImage";
import {FullScreenSection} from "./shared/FullScreenSection";
import {RevealParagraph} from "./shared/RevealText";
import {SectionHeading} from "./shared/SectionHeading";

export const LeadershipSection: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const openLightbox = useAppStore((s) => s.openLightbox);

  const items = biographyData.responsibilitiesList[lang];

  return (
    <FullScreenSection
      sectionId="leadership"
      sectionNumber="03"
      theme="navy"
      desktopLayout="split"
      animationType="arch"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
        {/* Left: Responsibilities & Governance inside dark frosted glass */}
        <div className="lg:col-span-6 glass-dark-card rounded-3xl p-6 sm:p-8 space-y-6">
          <SectionHeading
            number={t("sections.leadership.num")}
            category={t("sections.leadership.category")}
            title={t("sections.leadership.title")}
            direction="left"
            dark
          />

          <RevealParagraph direction="left" className="type-body text-[#FCF9F2]/88">
            {biographyData.sections[1].body[lang]}
          </RevealParagraph>

          <ul className="space-y-3 border-t border-[#B58A45]/35 pt-5">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base text-[#FCF9F2]/92 leading-relaxed"
              >
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E2C285]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Link
              to="/events"
              className="btn-arrow-slide inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#C95013] px-6 py-3 text-sm sm:text-[15px] font-semibold text-white transition-all duration-200 hover:bg-[#A8410E] hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>{t("sections.leadership.cta")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right: 3:2 Organisational Speech Frame */}
        <div className="lg:col-span-6">
          <CinematicImage
            src={images.leadershipSpeech}
            alt="Pradnya Patil holding notes and speaking with microphone in an organisational meeting"
            aspectRatio="3 / 2"
            focalPoint="50% 25%"
            revealDirection="right"
            enableLightbox
            onOpenLightbox={() => openLightbox("gal-leadership-speech")}
          />
        </div>
      </div>
    </FullScreenSection>
  );
};
