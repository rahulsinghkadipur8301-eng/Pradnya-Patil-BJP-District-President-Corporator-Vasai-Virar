import {RefreshCw, WifiOff} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {useNetworkStatus} from "../../hooks/useNetworkStatus";
import {useAppStore} from "../../store/appStore";

export const OfflineIndicator: React.FC = () => {
  const {t} = useTranslation();
  const isOnline = useNetworkStatus();
  const lastRefreshedAt = useAppStore((s) => s.lastRefreshedAt);

  if (isOnline) return null;

  const refreshedText = lastRefreshedAt
    ? `${t("pwa.lastRefreshed")}: ${new Date(lastRefreshedAt).toLocaleString()}`
    : null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-[68px] left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-lg rounded-xl border border-[#F47B20]/60 bg-[#10243B] px-4 py-3 text-[#FAF7F0] shadow-xl"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <WifiOff className="h-4 w-4 shrink-0 text-[#F47B20] mt-0.5" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F47B20]">
              {t("pwa.offlineTitle")}
            </p>
            <p className="text-xs text-[#FAF7F0]/85">{t("pwa.offlineMessage")}</p>
            {refreshedText && (
              <p className="mt-1 text-[11px] text-[#B89455]">{refreshedText}</p>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#F47B20] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#d96712] transition-colors"
        >
          <RefreshCw className="h-3 w-3" />
          <span>{t("pwa.retryConnection")}</span>
        </button>
      </div>
    </div>
  );
};
