import {ArrowUp} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import type {LanguageCode} from "../data/biography";
import {profileIdentity} from "../data/social";
import {SocialIcons} from "./shared/SocialIcons";

export const Footer: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "en";
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: "smooth"});
  };

  return (
    <footer className="relative z-10 bg-[#071525] text-[#FCF9F2] pt-14 pb-24 lg:pb-12 border-t border-[#B58A45]/35 overflow-hidden">
      {/* Subtle architectural Vasai Fort + Coastal horizon line SVG silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 120"
        className="w-full h-14 sm:h-20 text-[#E2C285]/25 mb-6"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 105 L240 105 L240 62 L270 62 L270 72 L295 72 L295 55 L345 55 L345 105 L430 105 L430 70 C430 42 520 42 520 70 L520 105 L680 105 C750 85 830 88 900 105 L1030 105 L1045 68 L1060 105 L1200 105"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#B58A45]/25">
          <div className="md:col-span-5 space-y-3">
            <h2
              className={`${
                lang === "en" ? "font-display-en" : "font-display-mr"
              } text-2xl sm:text-3xl font-bold text-[#FCF9F2]`}
            >
              {lang === "en" ? profileIdentity.name.en : profileIdentity.name.mr}
            </h2>
            <div className="space-y-1 text-sm text-[#FCF9F2]/85 leading-relaxed max-w-md">
              <p>{profileIdentity.designation.role[lang]}</p>
              <p className="text-[#FCF9F2]/75">{profileIdentity.designation.secondaryRole[lang]}</p>
            </div>
            <p className="type-label !text-[12px] text-[#E2C285]">
              {t("conceptBanner")}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="type-label !text-[12px] text-[#E2C285]">
              {t("footer.quickLinks")}
            </p>
            <ul className="space-y-2 text-sm text-[#FCF9F2]/85">
              <li>
                <Link to="/about" className="hover:text-[#E2C285] transition-colors">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link to="/journey" className="hover:text-[#E2C285] transition-colors">
                  {t("nav.journey")}
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-[#E2C285] transition-colors">
                  {t("nav.activities")}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#E2C285] transition-colors">
                  {t("nav.gallery")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E2C285] transition-colors">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="type-label !text-[12px] text-[#E2C285]">
              {t("footer.socialTitle")}
            </p>
            <SocialIcons dark showLabels />
            <p className="text-xs leading-relaxed text-[#FCF9F2]/70 pt-1">
              {t("footer.socialNote")}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FCF9F2]/75">
          <p>
            © {year} {t("footer.copyright")}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-[#E2C285] transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" className="hover:text-[#E2C285] transition-colors">
              {t("footer.terms")}
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-[#E2C285] hover:text-white transition-colors"
            >
              <span>{t("footer.backToTop")}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
