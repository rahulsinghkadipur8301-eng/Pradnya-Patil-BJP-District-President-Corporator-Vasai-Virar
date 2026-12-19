import {Download, Share, X} from "lucide-react";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {usePWAInstall} from "../../hooks/usePWAInstall";
import {useAppStore} from "../../store/appStore";

export const InstallPrompt: React.FC = () => {
  const {t} = useTranslation();
  const {isInstallable, isInstalled, isIOS, dismissed, install, dismiss} = usePWAInstall();
  const scrollProgress = useAppStore((s) => s.scrollProgress);
  const [dwellReady, setDwellReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDwellReady(true), 12000);
    return () => window.clearTimeout(timer);
  }, []);

  if (isInstalled || dismissed) return null;
  if (!isInstallable && !isIOS) return null;
  // Never cover the Hero first paint; appear only after meaningful scroll or dwell
  if (scrollProgress < 0.18 && !dwellReady) return null;

  return (
    <aside
      aria-label={t("pwa.installTitle")}
      className="fixed bottom-20 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-40 sm:w-[360px] rounded-2xl border border-[#B89455]/45 bg-[#FAF7F0] p-4 text-[#10243B] shadow-[0_20px_50px_rgba(16,36,59,0.2)]"
    >
      <div className="flex items-start gap-3">
        <img
          src="/icons/icon-96x96.png"
          alt="Pradnya Patil app icon"
          className="h-12 w-12 shrink-0 rounded-xl border border-[#B89455]/30"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display-en text-base font-bold text-[#10243B]">
              {isIOS ? t("pwa.iosTitle") : t("pwa.installTitle")}
            </h4>
            <button
              type="button"
              onClick={dismiss}
              aria-label={t("nav.close")}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4A5568] hover:text-[#10243B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#4A5568]">{t("pwa.installBody")}</p>
        </div>
      </div>

      {isInstallable ? (
        <div className="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => void install()}
            className="flex-1 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#10243B] px-4 py-2 text-xs font-semibold text-[#FAF7F0] hover:bg-[#F47B20] transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t("pwa.installBtn")}</span>
          </button>
          <button
            type="button"
            onClick={dismiss}
            className="min-h-[42px] rounded-xl border border-[#B89455]/35 px-3 py-2 text-xs font-semibold text-[#10243B] hover:border-[#10243B]"
          >
            {t("pwa.laterBtn")}
          </button>
        </div>
      ) : (
        <ol className="mt-3 space-y-1.5 rounded-xl bg-[#EFE8DC] p-3 text-xs text-[#10243B]">
          <li className="flex items-center gap-2">
            <Share className="h-3.5 w-3.5 shrink-0 text-[#F47B20]" />
            <span>{t("pwa.iosStep1")}</span>
          </li>
          <li>2. {t("pwa.iosStep2")}</li>
        </ol>
      )}
    </aside>
  );
};
