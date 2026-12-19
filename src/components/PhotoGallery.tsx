import {ChevronLeft, ChevronRight, Grid, Layers} from "lucide-react";
import React, {useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import type {LanguageCode} from "../data/biography";
import type {EventCategory} from "../data/events";
import {galleryPhotos} from "../data/gallery";
import {useDevicePerformance} from "../hooks/useDevicePerformance";
import {useAppStore} from "../store/appStore";
import {filterGalleryPhotos} from "../utils/sceneMath";
import {CinematicImage} from "./shared/CinematicImage";
import {FullScreenSection} from "./shared/FullScreenSection";
import {SectionHeading} from "./shared/SectionHeading";

const GALLERY_CATS: Array<{id: EventCategory; key: string}> = [
  {id: "all", key: "categories.all"},
  {id: "community", key: "categories.community"},
  {id: "meetings", key: "categories.meetings"},
  {id: "culture", key: "categories.culture"},
  {id: "organisational", key: "categories.organisational"},
  {id: "addresses", key: "categories.addresses"},
];

export const PhotoGallery: React.FC<{limit?: number; standalone?: boolean}> = ({
  limit = 8,
  standalone = false,
}) => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const openLightbox = useAppStore((s) => s.openLightbox);
  const perf = useDevicePerformance();

  const [category, setCategory] = useState<EventCategory>("all");
  const [exhibitionMode, setExhibitionMode] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0);

  const availableCats = useMemo(
    () =>
      GALLERY_CATS.filter(
        (c) => c.id === "all" || galleryPhotos.some((p) => p.category === c.id)
      ),
    []
  );

  const filtered = useMemo(() => filterGalleryPhotos(galleryPhotos, category), [category]);
  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <FullScreenSection
      sectionId="gallery"
      sectionNumber="10"
      theme="champagne"
      desktopLayout="centered"
      animationType="stagger"
      className={standalone ? "!min-h-0 !pt-4 !pb-12" : ""}
    >
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            number={t("sections.gallery.num")}
            category={t("sections.gallery.category")}
            title={t("sections.gallery.title")}
          />

          {!perf.isMobile && (
            <div className="inline-flex rounded-xl border border-[#B58A45]/35 bg-[#FCF9F2] p-1">
              <button
                type="button"
                onClick={() => setExhibitionMode(false)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  !exhibitionMode ? "bg-[#0B1F35] text-[#FCF9F2]" : "text-[#0B1F35]"
                }`}
              >
                <Grid className="h-3.5 w-3.5" />
                <span>{t("sections.gallery.masonryMode")}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCarouselIdx(0);
                  setExhibitionMode(true);
                }}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  exhibitionMode ? "bg-[#0B1F35] text-[#FCF9F2]" : "text-[#0B1F35]"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{t("sections.gallery.exhibitionMode")}</span>
              </button>
            </div>
          )}
        </div>

        {/* Filter Tabs */}
        <div role="tablist" aria-label="Filter photo gallery" className="flex flex-wrap gap-2">
          {availableCats.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat.id);
                  setCarouselIdx(0);
                }}
                className={`min-h-[44px] rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "border-[#0B1F35] bg-[#0B1F35] text-[#FCF9F2]"
                    : "border-[#B58A45]/35 bg-[#FCF9F2] text-[#0B1F35] hover:border-[#C95013] hover:text-[#B0430D]"
                }`}
              >
                {t(cat.key)}
              </button>
            );
          })}
        </div>

        {exhibitionMode && !perf.isMobile ? (
          /* Interactive exhibition deck on desktop */
          <div className="relative rounded-[22px] border border-[#B58A45]/35 bg-[#0B1F35] p-8 text-[#FCF9F2] overflow-hidden">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  setCarouselIdx((prev) => (prev - 1 + filtered.length) % filtered.length)
                }
                aria-label={t("lightbox.previous")}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B58A45]/50 hover:bg-[#C95013] hover:border-[#C95013] transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 max-w-4xl mx-auto">
                <div className="md:col-span-7">
                  {filtered[carouselIdx] && (
                    <CinematicImage
                      src={filtered[carouselIdx].src}
                      alt={filtered[carouselIdx].title[lang]}
                      aspectRatio="4 / 3"
                      focalPoint="50% 25%"
                      maxNaturalWidth={filtered[carouselIdx].maxNaturalWidth}
                      enableLightbox
                      onOpenLightbox={() => openLightbox(filtered[carouselIdx].id)}
                    />
                  )}
                </div>
                <div className="md:col-span-5 space-y-3">
                  <p className="type-label text-[#E2C285] tabular-nums">
                    {carouselIdx + 1} / {filtered.length} · {filtered[carouselIdx]?.dateLabel[lang]}
                  </p>
                  <h3 className="font-display-mr text-2xl font-bold">
                    {filtered[carouselIdx]?.title[lang]}
                  </h3>
                  <p className="text-sm text-[#FCF9F2]/85 leading-relaxed">
                    {filtered[carouselIdx]?.caption[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={() => filtered[carouselIdx] && openLightbox(filtered[carouselIdx].id)}
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-[#C95013] px-5 py-2 text-xs font-bold text-white hover:bg-[#A8410E]"
                  >
                    {t("sections.gallery.openLightbox")}
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCarouselIdx((prev) => (prev + 1) % filtered.length)}
                aria-label={t("lightbox.next")}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B58A45]/50 hover:bg-[#C95013] hover:border-[#C95013] transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        ) : (
          /* Responsive 2 -> 3 -> 4 Column Grid */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {displayed.map((photo, idx) => (
              <div key={photo.id} className="space-y-2.5">
                <CinematicImage
                  src={photo.src}
                  alt={photo.title[lang]}
                  aspectRatio={idx % 3 === 0 ? "4 / 5" : "4 / 3"}
                  focalPoint="50% 25%"
                  maxNaturalWidth={photo.maxNaturalWidth}
                  revealDirection={idx % 2 === 0 ? "up" : "down"}
                  enableLightbox
                  onOpenLightbox={() => openLightbox(photo.id)}
                />
                <p className="text-xs sm:text-sm font-semibold text-[#0B1F35] line-clamp-1">
                  {photo.title[lang]}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </FullScreenSection>
  );
};
