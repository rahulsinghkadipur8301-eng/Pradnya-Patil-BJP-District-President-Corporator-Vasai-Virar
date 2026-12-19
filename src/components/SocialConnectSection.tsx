import {ExternalLink, Facebook, Instagram} from "lucide-react";
import React, {useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {images} from "../data/images";
import {socialLinks} from "../data/social";
import {useAdaptiveQuality} from "../hooks/useAdaptiveQuality";
import {ensureScrollEngine, gsap} from "../utils/scrollEngine";
import {FullScreenSection} from "./shared/FullScreenSection";
import {RevealParagraph} from "./shared/RevealText";
import {SectionHeading} from "./shared/SectionHeading";

export const SocialConnectSection: React.FC = () => {
  const {t} = useTranslation();
  const quality = useAdaptiveQuality();
  const [channel, setChannel] = useState<"instagram" | "facebook">("instagram");
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card || quality.reducedMotion || quality.level === "low") return;

    ensureScrollEngine();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        card,
        {
          y: quality.isMobile ? 14 : 26,
          rotateY: channel === "facebook" ? 8 : -8,
          rotateX: 4,
        },
        {
          y: quality.isMobile ? -8 : -16,
          rotateY: channel === "facebook" ? -4 : 4,
          rotateX: -2,
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top 95%",
            end: "bottom 15%",
            scrub: quality.isMobile ? 0.25 : 0.45,
          },
        }
      );
    }, stage);

    return () => ctx.revert();
  }, [channel, quality.isMobile, quality.level, quality.reducedMotion]);

  const previewPhotos = [
    {src: images.communityWomen, alt: "Community women interaction"},
    {src: images.podiumAddress, alt: "Public address at podium"},
    {src: images.lampLighting, alt: "Deep Prajwalan ceremonial lighting"},
    {src: images.ganeshFestival, alt: "Ganeshotsav celebration"},
  ];

  return (
    <FullScreenSection
      sectionId="social"
      sectionNumber="11"
      theme="ivory"
      desktopLayout="split"
      animationType="editorial"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
        {/* Left: Editorial Copy & Verified Profile Buttons */}
        <div className="lg:col-span-6 space-y-6">
          <SectionHeading
            number={t("sections.social.num")}
            category={t("sections.social.category")}
            title={t("sections.social.title")}
            direction="left"
          />

          <RevealParagraph direction="left" className="type-body text-[#263443]">
            {t("sections.social.description")}
          </RevealParagraph>

          <p className="type-label !text-[12px] text-[#856125]">
            {t("sections.social.previewLabel")}
          </p>

          {/* Interactive Smartphone Screen Preview Switcher */}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setChannel("instagram")}
              className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                channel === "instagram"
                  ? "border-[#0B1F35] bg-[#0B1F35] text-[#FCF9F2]"
                  : "border-[#B58A45]/35 bg-[#FCF9F2] text-[#0B1F35] hover:border-[#C95013]"
              }`}
            >
              <Instagram className="h-4 w-4" />
              <span>{t("sections.social.switchInstagram")}</span>
            </button>
            <button
              type="button"
              onClick={() => setChannel("facebook")}
              className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                channel === "facebook"
                  ? "border-[#0B1F35] bg-[#0B1F35] text-[#FCF9F2]"
                  : "border-[#B58A45]/35 bg-[#FCF9F2] text-[#0B1F35] hover:border-[#C95013]"
              }`}
            >
              <Facebook className="h-4 w-4" />
              <span>{t("sections.social.switchFacebook")}</span>
            </button>
          </div>

          {/* Direct Verified External Links */}
          <div className="flex flex-wrap gap-3.5 pt-2">
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-primary btn-arrow-slide inline-flex min-h-[48px] items-center gap-2.5 rounded-xl px-6 py-3 text-sm sm:text-[15px] font-semibold"
            >
              <span>{t("sections.social.instagramBtn")}</span>
              <ExternalLink className="h-4 w-4" />
            </a>

            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-secondary btn-arrow-slide inline-flex min-h-[48px] items-center gap-2.5 rounded-xl px-6 py-3 text-sm sm:text-[15px] font-semibold"
            >
              <span>{t("sections.social.facebookBtn")}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right: GPU-Composited 3D-Perspective Smartphone Preview (Zero WebGL) */}
        <div ref={stageRef} className="lg:col-span-6 flex justify-center social-phone-stage py-4">
          <div
            ref={cardRef}
            className="social-phone-card w-full max-w-[310px] rounded-[34px] border-[6px] border-[#0B1F35] bg-[#FCF9F2] p-3 shadow-[0_24px_60px_rgba(11,31,53,0.18)]"
          >
            {/* Subtle speaker notch */}
            <div className="mx-auto mb-2.5 h-1.5 w-16 rounded-full bg-[#0B1F35]/20" aria-hidden="true" />

            <div className="rounded-t-2xl bg-[#0B1F35] px-4 py-3 text-[#FCF9F2]">
              <div className="flex items-center gap-2.5">
                <img
                  src={images.heroCutoutResponsive.w480}
                  alt="Pradnya Patil"
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-9 rounded-full bg-[#FCF9F2] object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate">
                    {channel === "instagram"
                      ? socialLinks.instagramHandle
                      : socialLinks.facebookLabel}
                  </p>
                  <p className="text-[11px] text-[#E2C285] font-semibold truncate">
                    {channel === "instagram" ? "Instagram" : "Facebook"}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 py-2.5">
              {previewPhotos.map((item, i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-lg bg-[#EDE2D1]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_22%]"
                  />
                </div>
              ))}
            </div>

            <a
              href={channel === "instagram" ? socialLinks.instagram : socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#C95013] text-xs font-bold text-white hover:bg-[#A8410E] transition-colors duration-200"
            >
              <span>
                {channel === "instagram"
                  ? t("sections.social.instagramBtn")
                  : t("sections.social.facebookBtn")}
              </span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </FullScreenSection>
  );
};
