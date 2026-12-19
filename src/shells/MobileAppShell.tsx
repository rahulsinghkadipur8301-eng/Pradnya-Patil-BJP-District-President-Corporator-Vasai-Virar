import React from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {MobileBottomNavigation} from "../components/mobile/MobileBottomNavigation";
import {MobileTopBar} from "../components/mobile/MobileTopBar";

interface MobileAppShellProps {
  children: React.ReactNode;
}

export const MobileAppShell: React.FC<MobileAppShellProps> = ({children}) => {
  const {t, i18n} = useTranslation();
  const isMr = i18n.language.startsWith("mr");
  const isHi = i18n.language.startsWith("hi");
  const brandLabel = isMr || isHi ? "प्रज्ञा पाटील" : "Pradnya Patil";

  return (
    <div
      data-shell="mobile"
      className="relative min-h-dvh flex flex-col bg-[#FCF9F2] text-[#263443] pb-[calc(86px+env(safe-area-inset-bottom,0px))]"
    >
      <MobileTopBar />

      <div className="flex-1">{children}</div>

      {/* Lightweight Mobile App Footer Strip */}
      <footer className="mx-4 mt-8 mb-4 rounded-2xl border border-[#B58A45]/25 bg-[#F5EBDC] p-4 text-xs text-[#526174] space-y-2">
        <p className="font-bold text-[#0B1F35]">
          {brandLabel} · {t("conceptBanner")}
        </p>
        <div className="flex flex-wrap items-center gap-4 font-semibold text-[#0B1F35]">
          <Link to="/about" className="hover:text-[#B0430D]">
            {t("nav.about")}
          </Link>
          <Link to="/settings" className="hover:text-[#B0430D]">
            {t("nav.settings")}
          </Link>
          <Link to="/privacy" className="hover:text-[#B0430D]">
            {t("footer.privacy")}
          </Link>
          <Link to="/terms" className="hover:text-[#B0430D]">
            {t("footer.terms")}
          </Link>
        </div>
      </footer>

      <MobileBottomNavigation />
    </div>
  );
};
