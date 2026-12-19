import {Globe} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";

const CYCLE = [
  {code: "mr", label: "मराठी", short: "मर"},
  {code: "en", label: "English", short: "EN"},
  {code: "hi", label: "हिन्दी", short: "हि"},
] as const;

/**
 * Single-tap language cycler: मराठी → English → हिन्दी → मराठी
 * Preserves scroll position and never restarts the hero background.
 */
export const LanguageSelector: React.FC<{compact?: boolean}> = ({compact = false}) => {
  const {i18n} = useTranslation();

  const currentIdx = Math.max(
    0,
    CYCLE.findIndex((l) => l.code === i18n.language)
  );
  const current = CYCLE[currentIdx];
  const next = CYCLE[(currentIdx + 1) % CYCLE.length];

  const handleCycle = () => {
    void i18n.changeLanguage(next.code);
  };

  return (
    <button
      type="button"
      onClick={handleCycle}
      aria-label={`Change language (${current.label} to ${next.label})`}
      title={`${current.label} → ${next.label}`}
      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#B89455]/40 bg-[#FAF7F0] px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#10243B] transition-colors duration-200 hover:border-[#F47B20] hover:text-[#F47B20] active:scale-[0.97] whitespace-nowrap shrink-0"
    >
      <Globe className="h-3.5 w-3.5 text-[#B89455]" />
      <span>{compact ? current.short : current.label}</span>
    </button>
  );
};
