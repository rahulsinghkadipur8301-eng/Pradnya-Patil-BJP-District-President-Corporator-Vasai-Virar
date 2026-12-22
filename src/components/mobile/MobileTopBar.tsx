import {Menu, Settings, X} from "lucide-react";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {Link, useLocation} from "react-router-dom";
import {useAppStore} from "../../store/appStore";
import {ScrollProgress} from "../motion/MotionPrimitives";
import {PWAInstallButton} from "../pwa/PWAInstallButton";
import {LanguageSelector} from "../shared/LanguageSelector";
import {SocialIcons} from "../shared/SocialIcons";

export const MobileTopBar: React.FC = () => {
  const {t, i18n} = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const mobileMenuOpen = useAppStore((s) => s.mobileMenuOpen);
  const setMobileMenuOpen = useAppStore((s) => s.setMobileMenuOpen);
  const isEn = i18n.language.startsWith("en");
  const brandLabel = isEn ? "Pradnya Patil" : "प्रज्ञा पाटील";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, setMobileMenuOpen]);

  const menuLinks = [
    {to: "/home", label: t("nav.home")},
    {to: "/about", label: t("nav.about")},
    {to: "/journey", label: t("nav.journey")},
    {to: "/updates", label: t("nav.updates")},
    {to: "/gallery", label: t("nav.gallery")},
    {to: "/contact", label: t("nav.contact")},
    {to: "/settings", label: t("settings.title")},
  ];

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-40 pt-safe glass-nav transition-shadow duration-300 ${
        scrolled ? "shadow-[0_10px_28px_rgba(11,31,53,0.12)]" : ""
      }`}
    >
      <ScrollProgress />
      <div className="flex h-[60px] items-center justify-between px-3.5">
        {/* Left: Official BJP SVG emblem + bold luxury name */}
        <Link to="/home" className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white border border-[#B58A45]/35 p-1 shadow-[0_2px_8px_rgba(11,31,53,0.08)]">
            <img
              src="/bjp-logo.svg"
              alt={isEn ? "Bharatiya Janata Party logo" : "भारतीय जनता पार्टी चिन्ह"}
              className="h-full w-full object-contain"
            />
          </span>
          <span
            className={`${
              isEn ? "font-display-en text-[18px]" : "font-display-mr text-[18px] leading-relaxed py-0.5"
            } font-extrabold tracking-tight text-[#0B1F35] whitespace-nowrap`}
          >
            {brandLabel}
          </span>
        </Link>

        {/* Right: Language selector + Settings shortcut + Hamburger */}
        <div className="flex items-center gap-1.5 shrink-0">
          <LanguageSelector compact />

          <Link
            to="/settings"
            aria-label={t("settings.title")}
            className="glass-pill flex h-11 w-11 items-center justify-center rounded-xl text-[#0B1F35] active:scale-95 transition-transform"
          >
            <Settings className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t("nav.close") : t("nav.menu")}
            className="glass-pill flex h-11 w-11 items-center justify-center rounded-xl text-[#0B1F35] active:scale-95 transition-transform"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Pure-CSS animated App Drawer Menu (zero extra animation engine dependency) */}
      <div className="mobile-drawer-panel" data-open={mobileMenuOpen ? "true" : "false"} aria-hidden={!mobileMenuOpen}>
        <div className="mobile-drawer-inner">
          <div className="border-t border-[#B58A45]/25 glass-card-strong px-4 py-4">
            <p className="type-label !text-[11px] text-[#856125] mb-3">
              {t("conceptBanner")}
            </p>
            <nav aria-label="Mobile app menu" className="grid grid-cols-2 gap-2">
              {menuLinks.map((item) => {
                const active =
                  item.to === "/home"
                    ? location.pathname === "/" || location.pathname === "/home"
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center rounded-xl border px-3.5 py-2 text-sm font-semibold active:scale-[0.98] transition-transform ${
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

            <div className="mt-3">
              <PWAInstallButton compact className="w-full" />
            </div>

            <div className="mt-3.5 flex items-center justify-between border-t border-[#B58A45]/20 pt-3">
              <SocialIcons size="sm" />
              <div className="flex gap-4 text-xs font-semibold text-[#0B1F35]">
                <Link to="/privacy" tabIndex={mobileMenuOpen ? 0 : -1} onClick={() => setMobileMenuOpen(false)}>
                  {t("footer.privacy")}
                </Link>
                <Link to="/terms" tabIndex={mobileMenuOpen ? 0 : -1} onClick={() => setMobileMenuOpen(false)}>
                  {t("footer.terms")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
