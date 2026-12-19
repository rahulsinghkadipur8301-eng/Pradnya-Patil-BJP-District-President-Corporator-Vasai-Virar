import {ArrowLeft, ArrowRight, MapPin, Search} from "lucide-react";
import React, {useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import {Link, useSearchParams} from "react-router-dom";
import {CinematicImage} from "../components/shared/CinematicImage";
import type {LanguageCode} from "../data/biography";
import {eventsData, type EventCategory} from "../data/events";

const CATEGORIES: Array<{id: EventCategory; labelKey: string}> = [
  {id: "all", labelKey: "categories.all"},
  {id: "community", labelKey: "categories.community"},
  {id: "meetings", labelKey: "categories.meetings"},
  {id: "culture", labelKey: "categories.culture"},
  {id: "organisational", labelKey: "categories.organisational"},
  {id: "addresses", labelKey: "categories.addresses"},
];

export const Events: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "en";
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get("category") as EventCategory) || "all";
  const [category, setCategory] = useState<EventCategory>(initialCat);
  const [query, setQuery] = useState("");

  const visibleEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return eventsData.filter((e) => {
      const catMatch = category === "all" || e.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        e.title[lang].toLowerCase().includes(q) ||
        e.summary[lang].toLowerCase().includes(q) ||
        e.location[lang].toLowerCase().includes(q)
      );
    });
  }, [category, query, lang]);

  const selectCategory = (cat: EventCategory) => {
    setCategory(cat);
    if (cat === "all") {
      setSearchParams({});
    } else {
      setSearchParams({category: cat});
    }
  };

  return (
    <main className="relative z-10 min-h-screen bg-[#FAF7F0]/95 pt-6 lg:pt-24 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10243B] hover:text-[#F47B20]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("nav.home")}</span>
        </Link>

        <header className="space-y-2 border-b border-[#B89455]/30 pb-5">
          <p className="type-label text-[#B89455]">{t("sections.events.category")}</p>
          <h1 className="type-section-heading text-[#10243B]">{t("sections.events.title")}</h1>
          <p className="font-display-mr text-lg font-semibold text-[#F47B20]">
            {t("sections.events.subtitle")}
          </p>
        </header>

        {/* Search Input */}
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B89455]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("mobileApp.searchPlaceholder")}
            aria-label={t("mobileApp.searchPlaceholder")}
            className="w-full min-h-[44px] rounded-xl border border-[#B89455]/35 bg-white pl-10 pr-4 py-2 text-sm text-[#10243B]"
          />
        </div>

        <div role="tablist" className="flex flex-wrap gap-2">
          {CATEGORIES.filter(
            (cat) => cat.id === "all" || eventsData.some((e) => e.category === cat.id)
          ).map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(cat.id)}
                className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "border-[#10243B] bg-[#10243B] text-[#FAF7F0]"
                    : "border-[#B89455]/35 bg-white text-[#10243B] hover:border-[#F47B20]"
                }`}
              >
                {t(cat.labelKey)}
              </button>
            );
          })}
        </div>

        {visibleEvents.length === 0 ? (
          <p className="rounded-2xl border border-[#B89455]/25 bg-white p-6 text-sm text-[#4A5568]">
            {t("mobileApp.noResults")}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleEvents.map((ev) => (
              <article
                key={ev.id}
                className="flex flex-col justify-between rounded-2xl border border-[#B89455]/30 bg-white p-5 shadow-sm"
              >
                <div className="space-y-4">
                  <CinematicImage
                    src={ev.image}
                    alt={ev.title[lang]}
                    aspectRatio="4 / 3"
                    focalPoint="50% 25%"
                  />
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#B89455]">
                    <span>{t(`categories.${ev.category}`)}</span>
                    <span className="inline-flex items-center gap-1 text-[#4A5568]">
                      <MapPin className="h-3 w-3 text-[#F47B20]" />
                      {ev.location[lang]}
                    </span>
                  </div>
                  <h2 className="font-display-en text-xl font-bold text-[#10243B]">
                    {ev.title[lang]}
                  </h2>
                  <p className="text-sm text-[#4A5568] leading-relaxed">{ev.summary[lang]}</p>
                </div>
                <div className="mt-5 border-t border-[#B89455]/20 pt-3">
                  <Link
                    to={`/updates/${ev.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F47B20] hover:text-[#10243B]"
                  >
                    <span>{t("sections.meetings.readMore")}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Events;
