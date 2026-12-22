import {ExternalLink, Facebook, Instagram} from "lucide-react";
import React, {useState} from "react";
import {useTranslation} from "react-i18next";
import igProfileShowcase from "../Marathi profile with colorful cultural posters.png";
import type {LanguageCode} from "../data/biography";
import {images} from "../data/images";
import {profileIdentity, socialLinks} from "../data/social";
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
        {/* Left: Editorial Copy (no duplicate Instagram/Facebook buttons) */}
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

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold text-[#0B1F35]">
            <span className="inline-flex items-center gap-1.5">
              <Instagram className="h-3.5 w-3.5 text-[#C95013]" />
              <span>{socialLinks.instagramHandle}</span>
            </span>
            <span aria-hidden="true" className="text-[#B58A45]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Facebook className="h-3.5 w-3.5 text-[#0B1F35]" />
              <span>{socialLinks.facebookLabel}</span>
            </span>
          </div>
        </div>

        {/* Right: Native Social Profile Showcase Card (single CTA, full IG screenshot on IG tab) */}
        <div className="lg:col-span-6">
          <div className="mx-auto max-w-[390px] rounded-[22px] border border-[#B58A45]/35 bg-white p-3.5 sm:p-4 shadow-[0_12px_32px_rgba(11,31,53,0.09)] space-y-3.5">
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

            {isInsta ? (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profileIdentity.name[lang]} ${socialLinks.instagramHandle}`}
                className="block overflow-hidden rounded-2xl border border-[#B58A45]/30 bg-[#0A0D10] shadow-[0_8px_24px_rgba(11,31,53,0.14)]"
              >
                <img
                  src={igProfileShowcase}
                  alt={`${profileIdentity.name[lang]} ${socialLinks.instagramHandle}`}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full select-none"
                />
              </a>
            ) : (
              <>
                <div className="flex items-center gap-3 min-w-0 px-1">
                  <img
                    src={images.heroPortrait}
                    alt={profileIdentity.name[lang]}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-12 shrink-0 rounded-full border border-[#C5A059]/60 bg-[#FCF9F2] object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0B1F35] truncate leading-tight">
                      {profileIdentity.name[lang]}
                    </p>
                    <p className="text-xs font-semibold text-[#263443] truncate">{activeHandle}</p>
                    <p className="text-[11px] font-medium text-[#856125] truncate">
                      {activeChannelName} · {t("sections.social.officialChannel")}
                    </p>
                  </div>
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
              </>
            )}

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
