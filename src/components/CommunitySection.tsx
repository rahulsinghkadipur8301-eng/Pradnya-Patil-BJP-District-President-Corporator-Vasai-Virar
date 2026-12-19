import React from "react";
import {useTranslation} from "react-i18next";
import {images} from "../data/images";
import {useAppStore} from "../store/appStore";
import {CinematicImage} from "./shared/CinematicImage";
import {FullScreenSection} from "./shared/FullScreenSection";
import {SectionHeading} from "./shared/SectionHeading";

export const CommunitySection: React.FC = () => {
  const {t} = useTranslation();
  const openLightbox = useAppStore((s) => s.openLightbox);

  return (
    <FullScreenSection
      sectionId="community"
      sectionNumber="05"
      theme="ivory"
      desktopLayout="asymmetric"
      animationType="editorial"
    >
      <div className="space-y-10">
        <SectionHeading
          number={t("sections.community.num")}
          category={t("sections.community.category")}
          title={t("sections.community.title")}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-12">
          {/* Left wide 4:3 */}
          <div className="lg:col-span-7">
            <CinematicImage
              src={images.communityWomen}
              alt="Pradnya Patil engaging directly with women residents in a neighbourhood gathering"
              aspectRatio="4 / 3"
              focalPoint="50% 30%"
              revealDirection="left"
              enableLightbox
              onOpenLightbox={() => openLightbox("gal-community-women")}
              caption={t("sections.community.womenCaption")}
            />
          </div>

          {/* Right asymmetric 4:5 portrait */}
          <div className="lg:col-span-5 lg:mt-10">
            <CinematicImage
              src={images.marketplace}
              alt="Pradnya Patil greeting citizens and shopkeepers in a Vasai-Virar marketplace"
              aspectRatio="4 / 5"
              focalPoint="50% 65%"
              revealDirection="right"
              enableLightbox
              onOpenLightbox={() => openLightbox("gal-marketplace")}
              caption={t("sections.community.marketCaption")}
            />
          </div>
        </div>
      </div>
    </FullScreenSection>
  );
};
