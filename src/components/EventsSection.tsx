import {ArrowRight, Bell, BellRing, MapPin} from "lucide-react";
import React, {useMemo, useState} from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import type {LanguageCode} from "../data/biography";
import {eventsData, type EventCategory} from "../data/events";
import {useEventNotifications} from "../hooks/useEventNotifications";
import {CinematicImage} from "./shared/CinematicImage";
import {FullScreenSection} from "./shared/FullScreenSection";
import {SectionHeading} from "./shared/SectionHeading";

const ALL_CATEGORIES: Array<{id: EventCategory; labelKey: string}> = [
  {id: "all", labelKey: "categories.all"},
  {id: "community", labelKey: "categories.community"},
  {id: "meetings", labelKey: "categories.meetings"},
  {id: "culture", labelKey: "categories.culture"},
  {id: "organisational", labelKey: "categories.organisational"},
  {id: "addresses", labelKey: "categories.addresses"},
];

export const EventsSection: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>("all");
  const {subscribedEventIds, toggleEventAlert} = useEventNotifications();

  // Only render filter tabs that have items
  const availableCategories = useMemo(
    () =>
      ALL_CATEGORIES.filter(
        (cat) => cat.id === "all" || eventsData.some((e) => e.category === cat.id)
      ),
    []
  );

  const visibleEvents = useMemo(() => {
    const filtered =
      selectedCategory === "all"
        ? eventsData
        : eventsData.filter((e) => e.category === selectedCategory);
    return filtered.slice(0, 3);
  }, [selectedCategory]);

  return (
    <FullScreenSection
      sectionId="events"
      sectionNumber="09"
      theme="ivory"
      desktopLayout="centered"
      animationType="stagger"
    >
      <div className="space-y-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            number={t("sections.events.num")}
            category={t("sections.events.category")}
            title={t("sections.events.title")}
          />

          <Link
            to="/events"
            className="btn-editorial-primary btn-arrow-slide inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
          >
            <span>{t("sections.events.viewAll")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive Category Tabs */}
        <div role="tablist" aria-label="Filter events" className="flex flex-wrap gap-2">
          {availableCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "border border-[#0B1F35] bg-[#0B1F35] text-[#FCF9F2]"
                    : "glass-pill text-[#0B1F35] hover:border-[#C95013] hover:text-[#B0430D]"
                }`}
              >
                {t(cat.labelKey)}
              </button>
            );
          })}
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleEvents.map((ev, idx) => (
            <article
              key={ev.id}
              className="glass-card flex flex-col justify-between rounded-[20px] p-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="space-y-4">
                <CinematicImage
                  src={ev.image}
                  alt={ev.title[lang]}
                  aspectRatio="4 / 3"
                  focalPoint="50% 25%"
                  revealDirection={idx % 2 === 0 ? "left" : "right"}
                />
                <div className="type-label flex flex-wrap items-center justify-between gap-2 !text-[12px] text-[#856125]">
                  <span>{t(`categories.${ev.category}`)}</span>
                  <span className="inline-flex items-center gap-1 text-[#526174]">
                    <MapPin className="h-3.5 w-3.5 text-[#C95013]" />
                    {ev.location[lang]}
                  </span>
                </div>
                <h3 className="font-display-mr text-xl font-bold text-[#0B1F35]">
                  {ev.title[lang]}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#526174]">{ev.summary[lang]}</p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#B58A45]/20 pt-3">
                <Link
                  to={`/events/${ev.id}`}
                  className="btn-arrow-slide inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#B0430D] hover:text-[#0B1F35] transition-colors"
                >
                  <span>{t("sections.meetings.readMore")}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {(() => {
                  const saved = subscribedEventIds.includes(ev.id);
                  return (
                    <button
                      type="button"
                      onClick={() =>
                        void toggleEventAlert(ev.id, ev.title[lang], ev.summary[lang])
                      }
                      aria-pressed={saved}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        saved
                          ? "border-[#174C3C]/35 bg-[#174C3C]/10 text-[#174C3C]"
                          : "border-[#B58A45]/35 bg-white/80 text-[#0B1F35] hover:border-[#C95013] hover:text-[#C95013]"
                      }`}
                    >
                      {saved ? (
                        <BellRing className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Bell className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>{saved ? t("pwa.eventReminded") : t("pwa.eventRemind")}</span>
                    </button>
                  );
                })()}
              </div>
            </article>
          ))}
        </div>
      </div>
    </FullScreenSection>
  );
};
