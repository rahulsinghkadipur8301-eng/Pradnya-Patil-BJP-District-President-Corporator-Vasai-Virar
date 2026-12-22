import {Check, Copy, ExternalLink, MapPin, Navigation, Satellite, Share2} from "lucide-react";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import type {LanguageCode} from "../../data/biography";
import {
  getOfficeEmbedUrl,
  OFFICE_DIRECTIONS_URL,
  OFFICE_MAPS_URL,
} from "../../data/contact";

interface OfficeLocationCardProps {
  /** Kept for compatibility; map now auto-loads when approaching viewport */
  loadMapInitially?: boolean;
  compact?: boolean;
}

async function copyTextFallback(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fall through
    }
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export const OfficeLocationCard: React.FC<OfficeLocationCardProps> = ({
  loadMapInitially = false,
  compact = false,
}) => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const frameRef = useRef<HTMLDivElement | null>(null);

  const [shouldLoadMap, setShouldLoadMap] = useState(loadMapInitially);
  const [mapInteractive, setMapInteractive] = useState(loadMapInitially);
  const [mapFailed, setMapFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const embedUrl = getOfficeEmbedUrl(lang);

  // Auto-load real Google Satellite map before entering viewport — no click-to-load button required
  useEffect(() => {
    if (shouldLoadMap) return;
    const el = frameRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoadMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      {rootMargin: "350px 0px"}
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  const handleCopy = useCallback(async () => {
    const payload = `${t("officeLocation.title")} — ${t("officeLocation.addressTitle")}\n${OFFICE_MAPS_URL}`;
    const ok = await copyTextFallback(payload);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }, [t]);

  const handleShare = useCallback(async () => {
    const shareData = {
      title: `प्रज्ञा पाटील — ${t("officeLocation.title")}`,
      text: `${t("officeLocation.title")} — ${t("officeLocation.addressTitle")}`,
      url: OFFICE_MAPS_URL,
    };
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // user canceled or unsupported, fall through to copy
      }
    }
    await handleCopy();
  }, [t, handleCopy]);

  return (
    <div
      className={`rounded-[22px] border border-[#B58A45]/35 bg-white shadow-[0_12px_32px_rgba(11,31,53,0.08)] ${
        compact ? "p-4 space-y-3" : "p-4 sm:p-6 space-y-4"
      }`}
    >
      {/* Header — readable localized address, NO raw coordinates displayed publicly */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCF9F2] text-[#C95013] border border-[#B58A45]/35">
            <MapPin className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h3 className="type-subheading font-display-mr text-[#0B1F35] !text-xl sm:!text-2xl">
              {t("officeLocation.title")}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#263443] mt-0.5">
              {t("officeLocation.addressTitle")}
            </p>
            <p className="text-xs text-[#526174] mt-0.5">{t("officeLocation.subtitle")}</p>
          </div>
        </div>
        <span className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#B58A45]/30 bg-[#FCF9F2] px-2.5 py-1 text-[11px] font-semibold text-[#856125]">
          <Satellite className="h-3.5 w-3.5 text-[#C95013]" />
          <span>{t("officeLocation.satelliteBadge")}</span>
        </span>
      </div>

      {/* Real Auto-Loaded Google Satellite Map Frame — zero decorative overlays or opacity fades */}
      <div
        ref={frameRef}
        className="relative w-full h-[290px] sm:h-[360px] lg:h-[430px] overflow-hidden rounded-[20px] border border-[#B58A45]/35 bg-[#EDE2D1]"
      >
        {mapFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center bg-[#FCF9F2]">
            <MapPin className="h-8 w-8 text-[#C95013]" />
            <p className="font-semibold text-sm text-[#0B1F35]">{t("officeLocation.errorTitle")}</p>
            <p className="text-xs text-[#526174] max-w-sm">{t("officeLocation.errorMessage")}</p>
            <a
              href={OFFICE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{t("officeLocation.openMaps")}</span>
            </a>
          </div>
        ) : shouldLoadMap ? (
          <iframe
            title={t("officeLocation.title")}
            src={embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onError={() => setMapFailed(true)}
            className={`block h-full w-full border-0 ${
              mapInteractive ? "pointer-events-auto" : "pointer-events-none"
            }`}
            allowFullScreen
          />
        ) : (
          <div
            aria-label={t("officeLocation.title")}
            className="flex h-full w-full items-center justify-center bg-[#EDE2D1] text-xs font-semibold text-[#526174]"
          >
            {t("officeLocation.satelliteBadge")}
          </div>
        )}
      </div>

      {/* Cooperative scroll-trap guard placed cleanly OUTSIDE the map so imagery stays 100% unobstructed */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#526174]">{t("officeLocation.interactHint")}</span>
        <button
          type="button"
          onClick={() => setMapInteractive((prev) => !prev)}
          className={`inline-flex min-h-[38px] items-center rounded-lg border px-3 py-1.5 font-semibold transition-colors ${
            mapInteractive
              ? "border-[#C95013] bg-[#C95013]/10 text-[#A8410E]"
              : "border-[#B58A45]/40 bg-[#FCF9F2] text-[#0B1F35] hover:border-[#C95013]"
          }`}
        >
          {mapInteractive ? t("officeLocation.lockScroll") : t("officeLocation.enableInteraction")}
        </button>
      </div>

      {/* Verified Action Buttons (min 44px touch targets) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <a
          href={OFFICE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-editorial-primary inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
        >
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{t("officeLocation.googleMaps")}</span>
        </a>

        <a
          href={OFFICE_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#C95013] px-3 py-2 text-xs font-semibold text-white hover:bg-[#A8410E] active:scale-[0.98] transition-all"
        >
          <Navigation className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{t("officeLocation.directions")}</span>
        </a>

        <button
          type="button"
          onClick={() => void handleCopy()}
          className="btn-editorial-secondary inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0 text-[#174C3C]" />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0" />
          )}
          <span className="truncate">
            {copied ? t("officeLocation.copied") : t("officeLocation.copy")}
          </span>
        </button>

        <button
          type="button"
          onClick={() => void handleShare()}
          className="btn-editorial-secondary inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
        >
          <Share2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{t("officeLocation.share")}</span>
        </button>
      </div>
    </div>
  );
};
