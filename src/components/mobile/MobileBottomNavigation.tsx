import {House, Images, Newspaper, Phone, Route} from "lucide-react";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {useLocation, useNavigate} from "react-router-dom";
import {useAppStore} from "../../store/appStore";

type TabId = "home" | "journey" | "updates" | "gallery" | "contact";

function mapSectionToTab(sectionId: string): TabId {
  switch (sectionId) {
    case "about":
    case "leadership":
    case "journey":
      return "journey";
    case "audience":
    case "community":
    case "meetings":
    case "culture":
    case "events":
      return "updates";
    case "gallery":
      return "gallery";
    case "social":
    case "contact":
      return "contact";
    default:
      return "home";
  }
}

const SECTION_TARGET_FOR_TAB: Record<TabId, string> = {
  home: "hero",
  journey: "journey",
  updates: "events",
  gallery: "gallery",
  contact: "contact",
};

export const MobileBottomNavigation: React.FC = () => {
  const {t} = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const saveTabScroll = useAppStore((s) => s.saveTabScroll);
  const activeSectionId = useAppStore((s) => s.activeSectionId);
  const isHome = location.pathname === "/" || location.pathname === "/home";
  const [scrollTab, setScrollTab] = useState<TabId>("home");

  // Reliable scroll-spy for Home page so active indicator updates accurately across hero -> contact/footer
  useEffect(() => {
    if (!isHome) return;

    const orderedSections: Array<{id: string; tab: TabId}> = [
      {id: "hero", tab: "home"},
      {id: "about", tab: "journey"},
      {id: "leadership", tab: "journey"},
      {id: "audience", tab: "updates"},
      {id: "community", tab: "updates"},
      {id: "journey", tab: "journey"},
      {id: "meetings", tab: "updates"},
      {id: "culture", tab: "updates"},
      {id: "events", tab: "updates"},
      {id: "gallery", tab: "gallery"},
      {id: "social", tab: "contact"},
      {id: "contact", tab: "contact"},
    ];

    let rafId = 0;
    const computeActive = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      const vh = window.innerHeight || 800;
      const docH = document.documentElement.scrollHeight;

      if (y < vh * 0.42) {
        setScrollTab("home");
        return;
      }
      if (y + vh >= docH - 120) {
        setScrollTab("contact");
        return;
      }

      const pivot = vh * 0.36;
      let current: TabId = mapSectionToTab(activeSectionId);
      for (const sec of orderedSections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= pivot && rect.bottom > pivot * 0.65) {
          current = sec.tab;
        }
      }
      setScrollTab(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener("scroll", onScroll, {passive: true});
    window.addEventListener("resize", onScroll, {passive: true});
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [activeSectionId, isHome]);

  const tabs: Array<{
    id: TabId;
    to: string;
    match: string[];
    label: string;
    icon: typeof House;
  }> = [
    {id: "home", to: "/home", match: ["/", "/home"], label: t("nav.home"), icon: House},
    {id: "journey", to: "/journey", match: ["/journey"], label: t("nav.journey"), icon: Route},
    {
      id: "updates",
      to: "/updates",
      match: ["/updates", "/events"],
      label: t("nav.activities"),
      icon: Newspaper,
    },
    {id: "gallery", to: "/gallery", match: ["/gallery"], label: t("nav.gallery"), icon: Images},
    {id: "contact", to: "/contact", match: ["/contact"], label: t("nav.contact"), icon: Phone},
  ];

  const handleTabPress = (tab: (typeof tabs)[number]) => {
    if (isHome) {
      if (tab.id === "home") {
        window.scrollTo({top: 0, behavior: "smooth"});
        setScrollTab("home");
        return;
      }
      const targetId = SECTION_TARGET_FOR_TAB[tab.id];
      const el = document.getElementById(targetId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({top: Math.max(0, y), behavior: "smooth"});
        setScrollTab(tab.id);
        return;
      }
    }

    const isCurrent = tab.match.some((prefix) =>
      prefix === "/" || prefix === "/home"
        ? location.pathname === "/" || location.pathname === "/home"
        : location.pathname.startsWith(prefix)
    );
    if (isCurrent) {
      window.scrollTo({top: 0, behavior: "smooth"});
      return;
    }

    const currentKey = location.pathname === "/" ? "/home" : location.pathname;
    saveTabScroll(currentKey, window.scrollY);
    navigate(tab.to);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 px-2.5 pb-safe pointer-events-none">
      <nav
        aria-label={t("nav.menu")}
        className="pointer-events-auto glass-bottom-nav mx-auto mb-2 grid max-w-md grid-cols-5 rounded-2xl px-1.5 py-1.5"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isHome
            ? scrollTab === tab.id
            : tab.match.some((prefix) =>
                prefix === "/" || prefix === "/home"
                  ? false
                  : location.pathname.startsWith(prefix)
              );

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabPress(tab)}
              aria-current={active ? "page" : undefined}
              className={`relative flex min-h-[52px] min-w-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-semibold transition-all duration-200 active:scale-95 ${
                active
                  ? "bg-[#C95013]/12 text-[#B0430D]"
                  : "text-[#0B1F35] hover:text-[#B0430D]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 top-0 h-[2.5px] rounded-b-full bg-gradient-to-r from-[#B58A45] to-[#C95013] transition-transform duration-300 ${
                  active ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.25 : 1.75} />
              <span className="truncate max-w-full">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
