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

export const AboutSection: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const openLightbox = useAppStore((s) => s.openLightbox);

  const docSection = biographyData.sections[2];

  return (
    <FullScreenSection
      sectionId="about"
      sectionNumber="02"
      theme="champagne"
      desktopLayout="split"
      animationType="editorial"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
        {/* Left 52%: Desk & Administrative Preparation Portrait revealed from left */}
        <div className="lg:col-span-6">
          <CinematicImage
            src={images.administrativeWork}
            alt="Pradnya Patil working quietly at her desk, reviewing documents and writing notes"
            aspectRatio="4 / 3"
            focalPoint="50% 30%"
            revealDirection="left"
            enableLightbox
            onOpenLightbox={() => openLightbox("gal-leadership-speech")}
          />
        </div>

        {/* Right 48%: Editorial Biography inside frosted glass card */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <SectionHeading
            number={t("sections.about.num")}
            category={t("sections.about.category")}
            title={t("sections.about.title")}
            direction="right"
          />

          <RevealParagraph direction="right" className="type-body text-[#263443]">
            {biographyData.lead[lang]}
          </RevealParagraph>

          <RevealParagraph direction="right" className="type-body text-[#526174]">
            {docSection.body[lang]}
          </RevealParagraph>

          <div className="pt-2">
            <Link
              to="/about"
              className="btn-editorial-primary btn-arrow-slide inline-flex min-h-[48px] items-center gap-2.5 rounded-xl px-6 py-3 text-sm sm:text-[15px] font-semibold"
            >
              <span>{t("sections.about.cta")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </FullScreenSection>
  );
};
