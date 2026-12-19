import React from "react";
import {useTranslation} from "react-i18next";
import {images} from "../data/images";
import {useAppStore} from "../store/appStore";
import {CinematicImage} from "./shared/CinematicImage";
import {FullScreenSection} from "./shared/FullScreenSection";
import {SectionHeading} from "./shared/SectionHeading";

export const CultureSection: React.FC = () => {
  const {t} = useTranslation();
  const openLightbox = useAppStore((s) => s.openLightbox);

  return (
    <FullScreenSection
      sectionId="culture"
      sectionNumber="08"
      theme="champagne"
      desktopLayout="split"
      animationType="editorial"
      background="linear-gradient(135deg, #FCF9F2 0%, #F5EBDC 58%, #ECE0CC 100%)"
    >
      <div className="space-y-10">
        {/* Decorative Maharashtrian textile hairline divider */}
        <div
          aria-hidden="true"
          className="h-[2.5px] w-full bg-[repeating-linear-gradient(90deg,#B58A45_0_16px,transparent_16px_22px,#C95013_22px_30px,transparent_30px_36px)] opacity-55"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-12">
          {/* Left: Heritage Narrative & Cultural Portrait */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              number={t("sections.culture.num")}
              category={t("sections.culture.category")}
              title={t("sections.culture.title")}
              direction="left"
            />

            <p className="type-body text-[#263443]">
              {t("sections.culture.description")}
            </p>

            <CinematicImage
              src={images.culturalPortrait}
              alt="Pradnya Patil in traditional Maharashtrian cultural attire"
              aspectRatio="4 / 5"
              focalPoint="50% 22%"
              revealDirection="up"
              enableLightbox
              onOpenLightbox={() => openLightbox("gal-traditional-portrait")}
            />
          </div>

          {/* Right: 3-Photo Festival & Ceremonial Heritage Trio */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:mt-6">
            <div className="sm:col-span-2">
              <CinematicImage
                src={images.lampLighting}
                alt="Ceremonial Deep Prajwalan lighting the brass lamp"
                aspectRatio="16 / 9"
                focalPoint="50% 28%"
                revealDirection="down"
                enableLightbox
                onOpenLightbox={() => openLightbox("gal-lamp-lighting")}
              />
            </div>

            <CinematicImage
              src={images.ceremonialEvent}
              alt="Joining colleagues at an inaugural ceremony inside a convention hall"
              aspectRatio="4 / 3"
              focalPoint="50% 28%"
              revealDirection="left"
              enableLightbox
              onOpenLightbox={() => openLightbox("gal-ceremonial-group")}
            />

            <CinematicImage
              src={images.ganeshFestival}
              alt="Participating in Vasai-Virar Ganeshotsav darshan and celebrations"
              aspectRatio="4 / 3"
              focalPoint="50% 28%"
              revealDirection="right"
              enableLightbox
              onOpenLightbox={() => openLightbox("gal-ganesh-offerings")}
            />
          </div>
        </div>
      </div>
    </FullScreenSection>
  );
};
