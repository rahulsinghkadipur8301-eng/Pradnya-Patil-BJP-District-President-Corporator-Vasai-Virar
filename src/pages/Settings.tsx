import {ArrowLeft, Bell, BellOff, Check, Info, Shield, SlidersHorizontal, Sparkles} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {PWAInstallButton} from "../components/pwa/PWAInstallButton";
import {useEventNotifications} from "../hooks/useEventNotifications";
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
  const {
    isSupported,
    permission,
    enabled: alertsEnabled,
    feedback: alertFeedback,
    enableAlerts,
    disableAlerts,
    sendTestNotification,
  } = useEventNotifications();

  const refreshedFormatted = lastRefreshedAt
    ? new Date(lastRefreshedAt).toLocaleString()
    : null;

  return (
    <main className="relative z-10 min-h-screen glass-page-veil pt-6 lg:pt-24 pb-16">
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
        <section className="glass-card rounded-2xl p-5 space-y-3">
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
                      : "glass-pill text-[#10243B]"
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
        <section className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4">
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
        <section className="glass-card rounded-2xl p-5 space-y-3">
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
                      : "glass-pill text-[#10243B]"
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
        <section className="glass-card rounded-2xl p-5 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#B89455]">
            {t("settings.installSection")}
          </h2>
          <p className="text-xs leading-relaxed text-[#4A5568]">{t("pwa.installBody")}</p>
          <PWAInstallButton />
        </section>

        {/* Event & Update Alerts */}
        <section className="glass-card rounded-2xl p-5 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-[#10243B]">
                {alertsEnabled ? (
                  <Bell className="h-4 w-4 text-[#C95013]" />
                ) : (
                  <BellOff className="h-4 w-4 text-[#526174]" />
                )}
                <span>{t("pwa.alertsTitle")}</span>
              </div>
              <p className="text-xs leading-relaxed text-[#4A5568]">{t("pwa.alertsDesc")}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {alertsEnabled ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    void sendTestNotification(
                      t("pwa.alertWelcomeTitle"),
                      t("pwa.alertWelcomeBody")
                    )
                  }
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0B1F35] px-4 py-2 text-xs font-semibold text-[#FCF9F2] hover:bg-[#C95013] transition-colors"
                >
                  <Bell className="h-3.5 w-3.5" />
                  <span>{t("pwa.alertsTest")}</span>
                </button>
                <button
                  type="button"
                  onClick={disableAlerts}
                  className="min-h-[42px] rounded-xl border border-[#B89455]/40 px-4 py-2 text-xs font-semibold text-[#0B1F35] hover:border-[#C95013] transition-colors"
                >
                  {t("pwa.alertsDisable")}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() =>
                  void enableAlerts(
                    t("pwa.alertWelcomeTitle"),
                    t("pwa.alertWelcomeBody")
                  )
                }
                disabled={!isSupported}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#C95013] px-4 py-2 text-xs font-semibold text-white hover:bg-[#A8410E] disabled:opacity-50 transition-colors"
              >
                <Bell className="h-3.5 w-3.5" />
                <span>{t("pwa.alertsEnable")}</span>
              </button>
            )}
          </div>

          {!isSupported || alertFeedback === "unsupported" ? (
            <p className="text-xs font-medium text-[#856125]">{t("pwa.alertsUnsupported")}</p>
          ) : permission === "denied" || alertFeedback === "blocked" ? (
            <p className="text-xs font-medium text-[#B91C1C]">{t("pwa.alertsBlocked")}</p>
          ) : alertFeedback === "sent" ? (
            <p className="text-xs font-medium text-[#174C3C]">{t("pwa.alertsSent")}</p>
          ) : alertsEnabled ? (
            <p className="text-xs font-medium text-[#174C3C]">{t("pwa.alertsEnabled")}</p>
          ) : null}
        </section>

        {/* Privacy & App Info */}
        <section className="glass-card rounded-2xl p-5 space-y-3">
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
