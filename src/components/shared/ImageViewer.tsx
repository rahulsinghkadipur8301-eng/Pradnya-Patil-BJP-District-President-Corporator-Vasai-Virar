import {ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut} from "lucide-react";
import React, {useCallback, useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import type {LanguageCode} from "../../data/biography";
import {galleryPhotos} from "../../data/gallery";
import {useAppStore} from "../../store/appStore";

function touchDistance(t1: React.Touch, t2: React.Touch): number {
  const dx = t1.clientX - t2.clientX;
  const dy = t1.clientY - t2.clientY;
  return Math.hypot(dx, dy);
}

export const ImageViewer: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const lightboxPhotoId = useAppStore((s) => s.lightboxPhotoId);
  const openLightbox = useAppStore((s) => s.openLightbox);
  const closeLightbox = useAppStore((s) => s.closeLightbox);

  const [zoom, setZoom] = useState(1);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const pinchStartDist = useRef<number | null>(null);
  const pinchStartZoom = useRef<number>(1);
  const lastTapTime = useRef<number>(0);
  const pushedHistoryRef = useRef(false);
  const savedScrollYRef = useRef<number | null>(null);

  const currentIndex = galleryPhotos.findIndex((p) => p.id === lightboxPhotoId);
  const activePhoto = currentIndex >= 0 ? galleryPhotos[currentIndex] : null;

  useEffect(() => {
    setZoom(1);
  }, [lightboxPhotoId]);

  const handleClose = useCallback(() => {
    const restoreY = savedScrollYRef.current;
    closeLightbox();
    if (pushedHistoryRef.current) {
      pushedHistoryRef.current = false;
      if (window.history.state?.ppLightbox) {
        window.history.back();
      }
    }
    if (typeof restoreY === "number") {
      savedScrollYRef.current = null;
      window.requestAnimationFrame(() => window.scrollTo(0, restoreY));
    }
  }, [closeLightbox]);

  const goNext = useCallback(() => {
    if (currentIndex < 0) return;
    const next = galleryPhotos[(currentIndex + 1) % galleryPhotos.length];
    openLightbox(next.id);
  }, [currentIndex, openLightbox]);

  const goPrev = useCallback(() => {
    if (currentIndex < 0) return;
    const prev = galleryPhotos[(currentIndex - 1 + galleryPhotos.length) % galleryPhotos.length];
    openLightbox(prev.id);
  }, [currentIndex, openLightbox]);

  // Android back button / browser history + scroll preservation + keyboard navigation
  useEffect(() => {
    if (!activePhoto) return;

    if (savedScrollYRef.current === null) {
      savedScrollYRef.current = window.scrollY;
    }

    if (!pushedHistoryRef.current) {
      window.history.pushState({...(window.history.state || {}), ppLightbox: true}, "");
      pushedHistoryRef.current = true;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onPopState = () => {
      if (pushedHistoryRef.current) {
        pushedHistoryRef.current = false;
        const restoreY = savedScrollYRef.current;
        savedScrollYRef.current = null;
        closeLightbox();
        if (typeof restoreY === "number") {
          window.requestAnimationFrame(() => window.scrollTo(0, restoreY));
        }
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("keydown", onKey);
    };
  }, [activePhoto, closeLightbox, goNext, goPrev, handleClose]);

  if (!activePhoto) return null;

  const toggleZoom = () => setZoom((z) => (z > 1.1 ? 1 : 2.1));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title[lang]}
      translate="no"
      onTouchStart={(e) => {
        if (e.touches.length === 2) {
          pinchStartDist.current = touchDistance(e.touches[0], e.touches[1]);
          pinchStartZoom.current = zoom;
          touchStartX.current = null;
          touchStartY.current = null;
          return;
        }
        const now = Date.now();
        if (now - lastTapTime.current < 280) {
          toggleZoom();
          lastTapTime.current = 0;
        } else {
          lastTapTime.current = now;
        }
        touchStartX.current = e.touches[0]?.clientX ?? null;
        touchStartY.current = e.touches[0]?.clientY ?? null;
      }}
      onTouchMove={(e) => {
        if (e.touches.length === 2 && pinchStartDist.current) {
          const dist = touchDistance(e.touches[0], e.touches[1]);
          const nextZoom = Math.min(3, Math.max(1, pinchStartZoom.current * (dist / pinchStartDist.current)));
          setZoom(nextZoom);
        }
      }}
      onTouchEnd={(e) => {
        pinchStartDist.current = null;
        if (zoom > 1.05 || touchStartX.current === null || touchStartY.current === null) {
          touchStartX.current = null;
          touchStartY.current = null;
          return;
        }
        const endX = e.changedTouches[0]?.clientX ?? 0;
        const endY = e.changedTouches[0]?.clientY ?? 0;
        const deltaX = endX - touchStartX.current;
        const deltaY = endY - touchStartY.current;
        if (deltaY > 95 && Math.abs(deltaY) > Math.abs(deltaX)) {
          handleClose();
        } else if (deltaX > 50) {
          goPrev();
        } else if (deltaX < -50) {
          goNext();
        }
        touchStartX.current = null;
        touchStartY.current = null;
      }}
      className="notranslate fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B192B]/97 p-4 sm:p-8 text-[#FAF7F0] pt-safe pb-safe"
    >
      <div className="flex w-full max-w-5xl items-center justify-between pb-4">
        <span className="text-xs font-semibold tracking-wider text-[#E2C285] tabular-nums">
          {currentIndex + 1} / {galleryPhotos.length} · {activePhoto.dateLabel[lang]}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleZoom}
            aria-label={zoom > 1.1 ? t("lightbox.zoomOut") : t("lightbox.zoomIn")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B89455]/45 text-[#FAF7F0] hover:bg-[#C95013] hover:border-[#C95013] transition-colors"
          >
            {zoom > 1.1 ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t("lightbox.close")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B89455]/45 text-[#FAF7F0] hover:bg-[#C95013] hover:border-[#C95013] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative flex w-full max-w-5xl flex-1 items-center justify-center min-h-0">
        <button
          type="button"
          onClick={goPrev}
          aria-label={t("lightbox.previous")}
          className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B89455]/45 text-[#FAF7F0] hover:bg-[#C95013] hover:border-[#C95013] transition-colors mr-4"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          onDoubleClick={toggleZoom}
          className="relative flex max-h-[68dvh] items-center justify-center overflow-auto rounded-xl border border-[#B89455]/35 bg-[#10243B] touch-pinch-zoom"
        >
          <img
            src={activePhoto.src}
            alt={activePhoto.title[lang]}
            referrerPolicy="no-referrer"
            style={{
              maxWidth: activePhoto.maxNaturalWidth ? `${activePhoto.maxNaturalWidth}px` : undefined,
              transform: `scale(${zoom})`,
              transformOrigin: "center center",
              transition: "transform 180ms ease-out",
            }}
            className="max-h-[68dvh] w-auto object-contain select-none"
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label={t("lightbox.next")}
          className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B89455]/45 text-[#FAF7F0] hover:bg-[#C95013] hover:border-[#C95013] transition-colors ml-4"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 max-w-2xl text-center">
        <h3 className={`${lang === "en" ? "font-display-en" : "font-display-mr"} text-xl sm:text-2xl font-bold text-[#FAF7F0]`}>
          {activePhoto.title[lang]}
        </h3>
        <p className="mt-1 text-sm text-[#FAF7F0]/85">{activePhoto.caption[lang]}</p>
        <p className="mt-1 text-[11px] text-[#E2C285]">{t("mobileApp.pinchHint")}</p>
        <div className="mt-3 flex sm:hidden items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label={t("lightbox.previous")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B89455]/45"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label={t("lightbox.next")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B89455]/45"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
