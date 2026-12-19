import {RefreshCw} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {useRegisterSW} from "virtual:pwa-register/react";

export const UpdateNotification: React.FC = () => {
  const {t} = useTranslation();
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  if (!needRefresh) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 z-40 sm:max-w-sm rounded-2xl border border-[#B89455]/45 bg-[#10243B] px-4 py-3.5 text-[#FAF7F0] shadow-xl"
    >
      <div className="flex flex-col gap-2.5">
        <p className="text-xs font-medium leading-snug">{t("pwa.updateAvailable")}</p>
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setNeedRefresh(false)}
            className="min-h-[36px] rounded-lg border border-[#FAF7F0]/25 px-3 py-1.5 text-xs font-semibold text-[#FAF7F0]/85 hover:text-white transition-colors"
          >
            {t("pwa.updateLater")}
          </button>
          <button
            type="button"
            onClick={() => void updateServiceWorker(true)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#F47B20] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#d96712] transition-colors"
          >
            <RefreshCw className="h-3 w-3" />
            <span>{t("pwa.updateNow")}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
