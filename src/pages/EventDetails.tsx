import {ArrowLeft, Calendar, MapPin} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {Link, useParams} from "react-router-dom";
import {CinematicImage} from "../components/shared/CinematicImage";
import type {LanguageCode} from "../data/biography";
import {eventsData} from "../data/events";

export const EventDetails: React.FC = () => {
  const {id} = useParams<{id: string}>();
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "en";

  const event = eventsData.find((e) => e.id === id);

  if (!event) {
    return (
      <main className="relative z-10 min-h-screen glass-page-veil pt-28 pb-24 px-6 text-center">
        <h1 className="font-display-en text-3xl font-bold text-[#10243B]">
          {t("sections.events.title")}
        </h1>
        <p className="mt-3 text-sm text-[#4A5568]">Archive entry not found.</p>
        <Link
          to="/events"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#10243B] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("sections.events.viewAll")}</span>
        </Link>
      </main>
    );
  }

  return (
    <main className="relative z-10 min-h-screen glass-page-veil pt-6 lg:pt-24 pb-20">
      <article className="mx-auto max-w-4xl px-4 sm:px-8 space-y-6">
        <Link
          to="/updates"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10243B] hover:text-[#F47B20]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("sections.events.viewAll")}</span>
        </Link>

        <header className="space-y-3">
          <p className="type-label text-[#F47B20]">{t(`categories.${event.category}`)}</p>
          <h1 className="type-section-heading text-[#10243B]">{event.title[lang]}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#4A5568]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#B89455]" />
              {event.dateLabel[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#F47B20]" />
              {event.location[lang]}
            </span>
          </div>
        </header>

        {event.id === "district-karyakarini-address" ? (
          <div className="overflow-hidden rounded-2xl border border-[#B89455]/35 bg-[#10243B]">
            <video
              src="/media/public_address.mp4"
              poster={event.image}
              controls
              playsInline
              className="w-full max-h-[65dvh] object-cover"
            />
          </div>
        ) : (
          <CinematicImage
            src={event.image}
            alt={event.title[lang]}
            aspectRatio="16 / 10"
            focalPoint="50% 25%"
            loadingPriority="eager"
          />
        )}

        <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 text-base leading-relaxed text-[#242424]">
          <p className="font-semibold text-[#10243B]">{event.summary[lang]}</p>
          <p className="text-[#4A5568]">{event.details[lang]}</p>
        </div>

        {event.secondaryImage && (
          <div className="pt-2">
            <CinematicImage
              src={event.secondaryImage}
              alt={`${event.title[lang]} — additional view`}
              aspectRatio="4 / 3"
              focalPoint="50% 25%"
            />
          </div>
        )}
      </article>
    </main>
  );
};

export default EventDetails;
