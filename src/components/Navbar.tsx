import {Menu, SlidersHorizontal, X} from "lucide-react";
import React, {useEffect} from "react";
import {useTranslation} from "react-i18next";
import {Link, useLocation, useNavigate} from "react-router-dom";
import type {LanguageCode} from "../data/biography";
import {profileIdentity} from "../data/social";
import {useAppStore} from "../store/appStore";
import {ScrollProgress} from "./motion/MotionPrimitives";
import {LanguageSelector} from "./shared/LanguageSelector";
import {SocialIcons} from "./shared/SocialIcons";

export const Navbar: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const location = useLocation();
  const navigate = useNavigate();

  const mobileMenuOpen = useAppStore((s) => s.mobileMenuOpen);
  const setMobileMenuOpen = useAppStore((s) => s.setMobileMenuOpen);
  const setSettingsOpen = useAppStore((s) => s.setSettingsOpen);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, setMobileMenuOpen]);

  const navItems = [
    {to: "/", label: t("nav.home")},
    {to: "/about", label: t("nav.about")},
    {to: "/journey", label: t("nav.journey")},
    {to: "/updates", label: t("nav.activities")},
    {to: "/gallery", label: t("nav.gallery")},
    {to: "/contact", label: t("nav.contact")},
  ];

  const handleContactAction = () => {
    navigate("/contact");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 pt-safe bg-[#FCF9F2]/96 border-b border-[#B58A45]/25 shadow-[0_4px_20px_rgba(11,31,53,0.05)]">
      {/* Pure DOM-ref ScrollProgress bar (zero React state updates on scroll) */}
      <ScrollProgress />

      <div className="mx-auto flex h-[58px] lg:h-[66px] max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link to="/" className="group flex items-center gap-2.5 min-w-0">
          <span className="flex h-9 w-9 lg:h-10 lg:w-10 shrink-0 items-center justify-center rounded-full bg-white border border-[#B58A45]/35 p-1 shadow-[0_2px_10px_rgba(11,31,53,0.08)] transition-transform duration-200 group-hover:scale-105">
            <img
              src="/bjp-logo.svg"
              alt="Bharatiya Janata Party logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span className={`${lang === "en" ? "font-display-en" : "font-display-mr"} text-lg sm:text-xl font-extrabold tracking-tight text-[#0B1F35] whitespace-nowrap`}>
            {lang === "en" ? "Pradnya Patil" : profileIdentity.name.mr}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const active =
              item.to === "/"
                ? location.pathname === "/" || location.pathname === "/home"
                : item.to === "/updates"
                  ? location.pathname.startsWith("/updates") || location.pathname.startsWith("/events")
                  : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1.5 text-[15px] font-semibold transition-colors whitespace-nowrap ${
                  active ? "text-[#B0430D]" : "text-[#0B1F35] hover:text-[#B0430D]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#C95013] transition-transform duration-200 origin-left ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="hidden md:flex">
            <SocialIcons size="sm" />
          </div>

          <LanguageSelector compact={false} />

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label={t("nav.settings")}
            title={t("nav.settings")}
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl border border-[#B58A45]/35 bg-[#FCF9F2] text-[#0B1F35] hover:border-[#C95013] hover:text-[#B0430D] transition-colors"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleContactAction}
            className="btn-editorial-primary hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-xl px-4 py-2 text-xs lg:text-sm font-semibold whitespace-nowrap"
          >
            {t("nav.contactOffice")}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t("nav.close") : t("nav.menu")}
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#B58A45]/35 bg-[#FCF9F2] text-[#0B1F35]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#B58A45]/25 bg-[#FCF9F2] px-5 py-5 shadow-xl">
          <nav aria-label="Tablet drawer navigation" className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {navItems.map((item) => {
              const active =
                item.to === "/"
                  ? location.pathname === "/" || location.pathname === "/home"
                  : item.to === "/updates"
                    ? location.pathname.startsWith("/updates") || location.pathname.startsWith("/events")
                    : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl border px-3.5 py-2 text-sm font-semibold ${
                    active
                      ? "border-[#0B1F35] bg-[#0B1F35] text-[#FCF9F2]"
                      : "border-[#B58A45]/30 bg-white text-[#0B1F35]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-[#B58A45]/20 pt-4">
            <SocialIcons size="sm" />
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSettingsOpen(true);
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#B58A45]/35 px-3 py-1.5 text-xs font-semibold text-[#0B1F35]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#C95013]" />
              <span>{t("nav.settings")}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
