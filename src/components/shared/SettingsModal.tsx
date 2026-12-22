import {SlidersHorizontal, Sparkles, X} from "lucide-react";
import React, {useEffect} from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {useAppStore, type VisualQuality} from "../../store/appStore";
import {PWAInstallButton} from "../pwa/PWAInstallButton";

const QUALITIES: Array<{id: VisualQuality; key: string}> = [
  {id: "auto", key: "settings.auto"},
  {id: "ultra", key: "settings.ultra"},
  {id: "high", key: "settings.high"},
  {id: "tablet", key: "settings.tablet"},
  {id: "mobile", key: "settings.mobile"},
  {id: "lite", key: "settings.lite"},
];

export const SettingsModal: React.FC = () => {
  const {t} = useTranslation();
  const settingsOpen = useAppStore((s) => s.settingsOpen);
  const setSettingsOpen = useAppStore((s) => s.setSettingsOpen);
  const visualQuality = useAppStore((s) => s.visualQuality);
  const setVisualQuality = useAppStore((s) => s.setVisualQuality);
  const animationsEnabled = useAppStore((s) => s.animationsEnabled);
  const setAnimationsEnabled = useAppStore((s) => s.setAnimationsEnabled);

  useEffect(() => {
    if (!settingsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSettingsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [settingsOpen, setSettingsOpen]);

  if (!settingsOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("settings.title")}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B192B]/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSettingsOpen(false);
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-[#B89455]/40 bg-[#FAF7F0] p-6 text-[#10243B] shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-[#B89455]/25 pb-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#F47B20]" />
            <h3 className="font-display-en text-xl font-bold">{t("settings.title")}</h3>
          </div>
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            aria-label={t("nav.close")}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B89455]/30 text-[#10243B] hover:border-[#F47B20] hover:text-[#F47B20] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-xl border border-[#B89455]/25 bg-white p-3.5">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-sm font-bold text-[#10243B]">
              <Sparkles className="h-4 w-4 text-[#F47B20]" />
              <span>{t("settings.animationsLabel")}</span>
            </div>
            <p className="text-xs text-[#4A5568]">{t("settings.animationsDesc")}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={animationsEnabled}
            onClick={() => setAnimationsEnabled(!animationsEnabled)}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              animationsEnabled ? "bg-[#F47B20]" : "bg-[#B89455]/40"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                animationsEnabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B89455]">
            {t("settings.qualityLabel")}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {QUALITIES.map((q) => {
              const active = visualQuality === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setVisualQuality(q.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    active
                      ? "border-[#10243B] bg-[#10243B] text-[#FAF7F0]"
                      : "border-[#B89455]/30 bg-white text-[#10243B] hover:border-[#F47B20]"
                  }`}
                >
                  <span>{t(q.key)}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      active ? "bg-[#F47B20]" : "bg-[#B89455]/35"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#B89455]/25 pt-3">
          <PWAInstallButton compact />
          <Link
            to="/settings"
            onClick={() => setSettingsOpen(false)}
            className="text-xs font-bold uppercase tracking-wider text-[#F47B20] hover:text-[#10243B] whitespace-nowrap"
          >
            {t("settings.title")} →
          </Link>
        </div>
      </div>
    </div>
  );
};
