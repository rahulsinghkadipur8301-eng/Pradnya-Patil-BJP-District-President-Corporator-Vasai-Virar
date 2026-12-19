import {House, Images, Newspaper, Phone, Route} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {useLocation, useNavigate} from "react-router-dom";
import {useAppStore} from "../../store/appStore";

export const MobileBottomNavigation: React.FC = () => {
  const {t} = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const saveTabScroll = useAppStore((s) => s.saveTabScroll);

  const tabs = [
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
    const isCurrent = tab.match.some((prefix) =>
      prefix === "/" || prefix === "/home"
        ? location.pathname === "/" || location.pathname === "/home"
        : location.pathname.startsWith(prefix)
    );

    if (isCurrent) {
      if (tab.id === "home") {
        window.scrollTo({top: 0, behavior: "smooth"});
      }
      return;
    }

    const currentKey = location.pathname === "/" ? "/home" : location.pathname;
    saveTabScroll(currentKey, window.scrollY);
    navigate(targetFor(tab));
  };

  const targetFor = (tab: (typeof tabs)[number]) => tab.to;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 px-2.5 pb-safe pointer-events-none">
      <nav
        aria-label="Mobile bottom navigation"
        className="pointer-events-auto mx-auto mb-2.5 grid max-w-md grid-cols-5 rounded-2xl border border-[#B58A45]/40 bg-[#FCF9F2]/90 backdrop-blur-xl px-1.5 py-1.5 shadow-[0_14px_34px_rgba(11,31,53,0.16)]"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.match.some((prefix) =>
            prefix === "/" || prefix === "/home"
              ? location.pathname === "/" || location.pathname === "/home"
              : location.pathname.startsWith(prefix)
          );
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabPress(tab)}
              aria-current={active ? "page" : undefined}
              className={`relative flex min-h-[54px] min-w-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-semibold transition-all duration-200 active:scale-95 ${
                active
                  ? "bg-[#C95013]/10 text-[#B0430D]"
                  : "text-[#0B1F35] hover:text-[#B0430D]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 top-0 h-[2.5px] rounded-b-full bg-gradient-to-r from-[#B58A45] to-[#C95013] transition-transform duration-300 ${
                  active ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <Icon className="h-[19px] w-[19px] transition-transform duration-200" strokeWidth={active ? 2.2 : 1.75} />
              <span className="truncate max-w-full tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
