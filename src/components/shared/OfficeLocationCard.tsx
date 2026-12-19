import {Check, Copy, ExternalLink, Map, MapPin, MousePointerClick, Navigation, Share2} from "lucide-react";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {
  OFFICE_COORDS_TEXT,
  OFFICE_DIRECTIONS_URL,
  OFFICE_EMBED_URL,
  OFFICE_MAPS_URL,
} from "../../data/contact";
import {useAdaptiveQuality} from "../../hooks/useAdaptiveQuality";
import {ensureScrollEngine, gsap} from "../../utils/scrollEngine";

interface OfficeLocationCardProps {
  /** Load interactive Google Maps iframe immediately (true on /contact, deferred on homepage) */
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
  const {t} = useTranslation();
  const quality = useAdaptiveQuality();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);

  const [mapVisible, setMapVisible] = useState(loadMapInitially);
  const [mapInteractive, setMapInteractive] = useState(loadMapInitially);
  const [copied, setCopied] = useState(false);

  // Controlled 7-stage reveal when scrolling to office location card
  useEffect(() => {
    const card = cardRef.current;
    const frame = frameRef.current;
    if (!card || !frame || quality.reducedMotion || quality.level === "low") return;

    ensureScrollEngine();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        {scale: 0.96, opacity: 0.3},
        {
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            end: "top 58%",
            scrub: quality.isMobile ? 0.25 : 0.45,
          },
        }
      );

      if (pinRef.current) {
        gsap.fromTo(
          pinRef.current,
          {scale: 0.5, y: -12, opacity: 0},
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: "back.out(1.6)",
            scrollTrigger: {
              trigger: frame,
              start: "top 82%",
              end: "top 58%",
              scrub: quality.isMobile ? 0.2 : 0.4,
            },
          }
        );
      }
    }, card);

    return () => ctx.revert();
  }, [quality.isMobile, quality.level, quality.reducedMotion]);

  const handleCopy = useCallback(async () => {
    const payload = `${t("officeLocation.title")} — ${OFFICE_COORDS_TEXT}\n${OFFICE_MAPS_URL}`;
    const ok = await copyTextFallback(payload);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }, [t]);

  const handleShare = useCallback(async () => {
    const shareData = {
      title: `Pradnya Patil — ${t("officeLocation.title")}`,
      text: `${t("officeLocation.title")} (${OFFICE_COORDS_TEXT})`,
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
      ref={cardRef}
      className={`rounded-[20px] border border-[#B58A45]/35 bg-white shadow-[0_12px_32px_rgba(11,31,53,0.07)] ${
        compact ? "p-4 space-y-3" : "p-5 sm:p-6 space-y-4"
      }`}
    >
      {/* Stage 1: Heading & Exact Coordinates */}
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCF9F2] text-[#C95013] border border-[#B58A45]/30">
          <MapPin className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="type-subheading font-display-mr text-[#0B1F35] !text-xl sm:!text-2xl">
            {t("officeLocation.title")}
          </h3>
          <p className="text-xs sm:text-sm text-[#526174]">{t("officeLocation.subtitle")}</p>
          <p className="mt-1 font-mono text-[12px] font-semibold text-[#856125] tabular-nums">
            {OFFICE_COORDS_TEXT}
          </p>
        </div>
      </div>

      {/* Stage 2-6: Expanding Map Frame with Animated Saffron Location Ring & Scroll-Trap Guard */}
      <div
        ref={frameRef}
        className="relative w-full aspect-[16/9] overflow-hidden rounded-[16px] border border-[#B58A45]/30 bg-gradient-to-br from-[#FCF9F2] via-[#F5EBDC] to-[#E8DBC4]"
      >
        {mapVisible ? (
          <>
            <iframe
              title={t("officeLocation.title")}
              src={OFFICE_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={`absolute inset-0 h-full w-full border-0 ${
                mapInteractive ? "pointer-events-auto" : "pointer-events-none"
              }`}
              allowFullScreen
            />
            {!mapInteractive && (
              <button
                type="button"
                onClick={() => setMapInteractive(true)}
                className="absolute inset-0 z-10 flex items-end justify-center bg-gradient-to-t from-[#0B1F35]/45 via-transparent to-transparent p-3 text-xs font-semibold text-white"
              >
                <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0B1F35]/92 px-3.5 py-2 shadow-lg">
                  <MousePointerClick className="h-3.5 w-3.5 text-[#E2C285]" />
                  <span>{t("officeLocation.interactHint")}</span>
                </span>
              </button>
            )}
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
            {/* Subtle expanding saffron coordinate ring */}
            <div ref={pinRef} className="relative flex items-center justify-center mb-4">
              <span
                aria-hidden="true"
                className="map-pulse-ring absolute h-14 w-14 rounded-full border-2 border-[#C95013]/65"
              />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1F35] text-[#FCF9F2] shadow-lg ring-4 ring-[#FCF9F2]">
                <MapPin className="h-5 w-5 text-[#E2C285]" />
              </span>
            </div>

            <p className="max-w-sm text-xs sm:text-sm font-medium text-[#263443] leading-relaxed mb-3.5">
              {t("officeLocation.previewNote")}
            </p>
            <button
              type="button"
              onClick={() => {
                setMapVisible(true);
                setMapInteractive(false);
              }}
              className="btn-editorial-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold"
            >
              <Map className="h-4 w-4" />
              <span>{t("officeLocation.showMap")}</span>
            </button>
          </div>
        )}
      </div>

      {mapVisible && !loadMapInitially && (
        <div className="flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => {
              setMapVisible(false);
              setMapInteractive(false);
            }}
            className="font-semibold text-[#526174] hover:text-[#0B1F35]"
          >
            {t("officeLocation.hideMap")}
          </button>
          {mapInteractive && (
            <button
              type="button"
              onClick={() => setMapInteractive(false)}
              className="font-semibold text-[#856125] hover:text-[#0B1F35]"
            >
              {t("officeLocation.lockScroll")}
            </button>
          )}
        </div>
      )}

      {/* Stage 7: Verified Action Buttons (min 44px touch targets) */}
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
