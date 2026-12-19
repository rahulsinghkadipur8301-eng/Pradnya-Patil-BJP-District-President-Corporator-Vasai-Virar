import {ArrowLeft, Check, Download, Info, Share, Shield, SlidersHorizontal, Sparkles} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {usePWAInstall} from "../hooks/usePWAInstall";
import {useAppStore, type VisualQuality} from "../store/appStore";

const LANGUAGES = [
  {code: "en", label: "English"},
  {code: "mr", label: "मराठी"},
  {code: "hi", label: "हिन्दी"},
] as const;

const QUALITIES: Array<{id: VisualQuality; key: string}> = [
  {id: "auto", key: "settings.auto"},
  {id: "ultra", key: "settings.ultra"},
  {id: "high", key: "settings.high"},
  {id: "tablet", key: "settings.tablet"},
  {id: "mobile", key: "settings.mobile"},
  {id: "lite", key: "settings.lite"},
];

export const Settings: React.FC = () => {
  const {t, i18n} = useTranslation();
  const visualQuality = useAppStore((s) => s.visualQuality);
  const setVisualQuality = useAppStore((s) => s.setVisualQuality);
  const animationsEnabled = useAppStore((s) => s.animationsEnabled);
  const setAnimationsEnabled = useAppStore((s) => s.setAnimationsEnabled);
  const lastRefreshedAt = useAppStore((s) => s.lastRefreshedAt);
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();

  const refreshedFormatted = lastRefreshedAt
    ? new Date(lastRefreshedAt).toLocaleString()
    : null;

  return (
    <main className="relative z-10 min-h-screen bg-[#FAF7F0]/95 pt-6 lg:pt-24 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10243B] hover:text-[#F47B20]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("nav.home")}</span>
        </Link>

        <header className="space-y-1 border-b border-[#B89455]/30 pb-4">
          <h1 className="type-section-heading text-[#10243B]">{t("settings.title")}</h1>
          {refreshedFormatted && (
            <p className="text-xs text-[#4A5568]">
              {t("pwa.lastRefreshed")}: {refreshedFormatted}
            </p>
          )}
        </header>

        {/* Language Selection */}
        <section className="rounded-2xl border border-[#B89455]/30 bg-white p-5 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#B89455]">
            {t("settings.languageLabel")}
          </h2>
          <div className="grid grid-cols-3 gap-2.5">
            {LANGUAGES.map((l) => {
              const active = i18n.language === l.code;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => void i18n.changeLanguage(l.code)}
                  className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "border-[#10243B] bg-[#10243B] text-[#FAF7F0]"
                      : "border-[#B89455]/30 bg-[#FAF7F0] text-[#10243B]"
                  }`}
                >
                  <span>{l.label}</span>
                  {active && <Check className="h-3.5 w-3.5 text-[#F47B20]" />}
                </button>
              );
            })}
          </div>
        </section>

        {/* Animation Preferences */}
        <section className="rounded-2xl border border-[#B89455]/30 bg-white p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-[#10243B]">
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
        </section>

        {/* Graphics Quality */}
        <section className="rounded-2xl border border-[#B89455]/30 bg-white p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B89455]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#F47B20]" />
            <span>{t("settings.qualityLabel")}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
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
                      : "border-[#B89455]/30 bg-[#FAF7F0] text-[#10243B]"
                  }`}
                >
                  <span>{t(q.key)}</span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      active ? "bg-[#F47B20]" : "bg-[#B89455]/40"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* Install App */}
        <section className="rounded-2xl border border-[#B89455]/30 bg-white p-5 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#B89455]">
            {t("settings.installSection")}
          </h2>
          {isInstalled ? (
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#174C3C]">
              <Check className="h-4 w-4" />
              <span>{t("pwa.installedBadge")}</span>
            </p>
          ) : isInstallable ? (
            <button
              type="button"
              onClick={() => void install()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#10243B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#F47B20]"
            >
              <Download className="h-4 w-4" />
              <span>{t("pwa.installBtn")}</span>
            </button>
          ) : isIOS ? (
            <div className="rounded-xl bg-[#FAF7F0] p-3 text-xs text-[#10243B] space-y-1">
              <p className="font-bold">{t("pwa.iosTitle")}</p>
              <p className="flex items-center gap-1.5">
                <Share className="h-3.5 w-3.5 text-[#F47B20]" />
                <span>{t("pwa.iosStep1")}</span>
              </p>
              <p>2. {t("pwa.iosStep2")}</p>
            </div>
          ) : (
            <p className="text-xs text-[#4A5568]">{t("pwa.installBody")}</p>
          )}
        </section>

        {/* Privacy & App Info */}
        <section className="rounded-2xl border border-[#B89455]/30 bg-[#F5F0E7] p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[#10243B]">
            <Info className="h-4 w-4 text-[#F47B20]" />
            <span>{t("settings.appInfoTitle")}</span>
          </div>
          <p className="text-xs leading-relaxed text-[#4A5568]">{t("settings.appInfoBody")}</p>
          <div className="flex flex-wrap gap-4 pt-1 text-xs font-bold text-[#10243B]">
            <Link to="/privacy" className="inline-flex items-center gap-1 hover:text-[#F47B20]">
              <Shield className="h-3.5 w-3.5" />
              <span>{t("footer.privacy")}</span>
            </Link>
            <Link to="/terms" className="hover:text-[#F47B20]">
              {t("footer.terms")}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Settings;
