import React from "react";
import {useTranslation} from "react-i18next";
import type {LanguageCode} from "../data/biography";
import {contactInfo} from "../data/contact";
import {OfficeLocationCard} from "./shared/OfficeLocationCard";

export const RegionalMap: React.FC<{
  onSelectLocalityName?: (name: string) => void;
  loadMapInitially?: boolean;
}> = ({onSelectLocalityName, loadMapInitially = true}) => {
  const {i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";

  return (
    <div className="space-y-4">
      <OfficeLocationCard loadMapInitially={loadMapInitially} />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {contactInfo.localities.map((loc) => (
          <button
            key={loc.id}
            type="button"
            onClick={() => onSelectLocalityName?.(loc.name[lang])}
            className="min-h-[40px] rounded-xl border border-[#B89455]/30 bg-white px-3 py-2 text-xs font-semibold text-[#10243B] hover:border-[#F47B20] hover:text-[#F47B20] transition-colors"
          >
            {loc.name[lang]}
          </button>
        ))}
      </div>
    </div>
  );
};
