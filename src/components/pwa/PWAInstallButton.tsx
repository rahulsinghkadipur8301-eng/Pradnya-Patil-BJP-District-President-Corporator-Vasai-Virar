import {Check, Download, Share, X} from "lucide-react";
import React, {useState} from "react";
import {useTranslation} from "react-i18next";
import {usePWAInstall} from "../../hooks/usePWAInstall";

interface PWAInstallButtonProps {
  className?: string;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  className = "",
  compact = false,
}) => {
  const {t} = useTranslation();
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (compact) return null;
    return (
      <p className={`inline-flex items-center gap-2 text-sm font-semibold text-[#174C3C] ${className}`}>
        <Check className="h-4 w-4 shrink-0" />
        <span>{t("pwa.installedBadge")}</span>
      </p>
    );
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (!ok) return;
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F35] font-semibold text-[#FCF9F2] hover:bg-[#C95013] transition-colors active:scale-[0.98] ${
          compact ? "min-h-[42px] px-3.5 py-2 text-xs" : "min-h-[46px] px-5 py-2.5 text-sm"
        } ${className}`}
      >
        <Download className={compact ? "h-3.5 w-3.5 shrink-0" : "h-4 w-4 shrink-0"} />
        <span>{t("pwa.installBtn")}</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isIOS ? t("pwa.iosTitle") : t("pwa.installTitle")}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B192B]/75 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowGuide(false);
          }}
        >
          <div className="w-full max-w-sm rounded-2xl border border-[#B58A45]/40 bg-[#FCF9F2] p-5 text-[#0B1F35] shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="/icons/icon-96x96.png"
                  alt="Pradnya Patil app icon"
                  className="h-11 w-11 shrink-0 rounded-xl border border-[#B58A45]/35"
                />
                <div className="min-w-0">
                  <h3 className="font-display-mr text-base font-bold text-[#0B1F35] leading-tight">
                    {isIOS ? t("pwa.iosTitle") : t("pwa.browserInstallTitle")}
                  </h3>
                  <p className="text-xs text-[#526174] truncate">{t("pwa.installTitle")}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={t("nav.close")}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#526174] hover:text-[#0B1F35]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2 rounded-xl bg-[#EFE8DC] p-3.5 text-xs leading-relaxed text-[#0B1F35]">
                <li className="flex items-center gap-2">
                  <Share className="h-4 w-4 shrink-0 text-[#C95013]" />
                  <span>{t("pwa.iosStep1")}</span>
                </li>
                <li>2. {t("pwa.iosStep2")}</li>
              </ol>
            ) : (
              <ol className="space-y-2 rounded-xl bg-[#EFE8DC] p-3.5 text-xs leading-relaxed text-[#0B1F35]">
                <li>1. {t("pwa.browserStep1")}</li>
                <li>2. {t("pwa.browserStep2")}</li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full min-h-[42px] rounded-xl bg-[#0B1F35] text-xs font-bold text-[#FCF9F2] hover:bg-[#C95013] transition-colors"
            >
              {t("nav.close")}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
