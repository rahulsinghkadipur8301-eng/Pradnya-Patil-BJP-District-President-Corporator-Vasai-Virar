import {ExternalLink, Facebook, Instagram} from "lucide-react";
import React, {useState} from "react";
import {useTranslation} from "react-i18next";
import {images} from "../data/images";
import {profileIdentity, socialLinks} from "../data/social";
import type {LanguageCode} from "../data/biography";
import {FullScreenSection} from "./shared/FullScreenSection";
import {RevealParagraph} from "./shared/RevealText";
import {SectionHeading} from "./shared/SectionHeading";

export const SocialConnectSection: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const [channel, setChannel] = useState<"instagram" | "facebook">("instagram");

  const rawAlts = t("sections.social.photoAlts", {returnObjects: true});
  const photoAlts = Array.isArray(rawAlts) ? rawAlts : [];

  const previewPhotos = [
    {src: images.communityWomen, alt: String(photoAlts[0] ?? t("sections.community.title"))},
    {src: images.podiumAddress, alt: String(photoAlts[1] ?? t("sections.audience.title"))},
    {src: images.lampLighting, alt: String(photoAlts[2] ?? t("sections.culture.title"))},
    {src: images.ganeshFestival, alt: String(photoAlts[3] ?? t("sections.culture.title"))},
  ];

  const isInsta = channel === "instagram";
  const activeUrl = isInsta ? socialLinks.instagram : socialLinks.facebook;
  const activeHandle = isInsta ? socialLinks.instagramHandle : socialLinks.facebookLabel;
  const activeChannelName = isInsta
    ? t("sections.social.instagramName")
    : t("sections.social.facebookName");

  return (
    <FullScreenSection
      sectionId="social"
      sectionNumber="11"
      theme="champagne"
      desktopLayout="split"
      animationType="editorial"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
        {/* Left: Editorial Copy & Verified Links */}
        <div className="lg:col-span-6 glass-card rounded-3xl p-5 sm:p-8 space-y-5">
          <SectionHeading
            number={t("sections.social.num")}
            category={t("sections.social.category")}
            title={t("sections.social.title")}
          />

          <RevealParagraph className="type-body text-[#263443]">
            {t("sections.social.description")}
          </RevealParagraph>

          <p className="type-label !text-[12px] text-[#856125]">
            {t("sections.social.previewLabel")}
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-primary btn-arrow-slide inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <Instagram className="h-4 w-4" />
              <span>{t("sections.social.instagramBtn")}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-secondary btn-arrow-slide inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
            >
              <Facebook className="h-4 w-4" />
              <span>{t("sections.social.facebookBtn")}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right: Compact Native Social Profile Card (no oversized phone bezel) */}
        <div className="lg:col-span-6">
          <div className="mx-auto max-w-md rounded-[22px] border border-[#B58A45]/35 bg-white p-4 sm:p-5 shadow-[0_12px_32px_rgba(11,31,53,0.09)] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={images.heroCutoutResponsive.w480}
                  alt={profileIdentity.name[lang]}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 shrink-0 rounded-full border border-[#B58A45]/40 bg-[#FCF9F2] object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0B1F35] truncate">{activeHandle}</p>
                  <p className="text-xs font-medium text-[#856125] truncate">
                    {activeChannelName} · {t("sections.social.officialChannel")}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#FAF7F0] p-1 border border-[#B58A45]/25">
              <button
                type="button"
                onClick={() => setChannel("instagram")}
                className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  isInsta ? "bg-[#0B1F35] text-[#FCF9F2]" : "text-[#0B1F35]"
                }`}
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{t("sections.social.switchInstagram")}</span>
              </button>
              <button
                type="button"
                onClick={() => setChannel("facebook")}
                className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  !isInsta ? "bg-[#0B1F35] text-[#FCF9F2]" : "text-[#0B1F35]"
                }`}
              >
                <Facebook className="h-3.5 w-3.5" />
                <span>{t("sections.social.switchFacebook")}</span>
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {previewPhotos.map((item, i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-xl bg-[#EDE2D1]">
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
              href={activeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#C95013] text-xs font-bold text-white hover:bg-[#A8410E] transition-colors"
            >
              <span>
                {isInsta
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
