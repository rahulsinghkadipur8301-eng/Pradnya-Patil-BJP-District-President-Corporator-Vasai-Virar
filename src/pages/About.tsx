import {ArrowLeft, CheckCircle2} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {CinematicImage} from "../components/shared/CinematicImage";
import {biographyData, type LanguageCode} from "../data/biography";
import {images} from "../data/images";
import {profileIdentity} from "../data/social";

export const About: React.FC = () => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "en";

  return (
    <main className="relative z-10 min-h-screen bg-[#FAF7F0]/95 pt-6 lg:pt-24 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-8 space-y-8 lg:space-y-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10243B] hover:text-[#F47B20]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("nav.home")}</span>
        </Link>

        <header className="space-y-3 border-b border-[#B89455]/30 pb-6">
          <p className="type-label text-[#B89455]">{profileIdentity.location[lang]}</p>
          <h1 className="type-section-heading text-[#10243B]">{t("sections.about.title")}</h1>
          <p className="font-display-mr text-lg sm:text-xl font-semibold text-[#F47B20]">
            {profileIdentity.name.mr} · {profileIdentity.designation.role[lang]} (
            {profileIdentity.designation.party[lang]})
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-5">
            <CinematicImage
              src={images.administrativeWork}
              alt="Pradnya Patil reviewing documents at her desk"
              aspectRatio="4 / 3"
              loadingPriority="eager"
            />
            <CinematicImage
              src={images.smilingPortrait}
              alt="Portrait of Pradnya Patil"
              aspectRatio="4 / 5"
              focalPoint="50% 20%"
            />
          </div>

          <div className="md:col-span-7 space-y-8">
            <p className="type-body text-[#10243B] font-medium">{biographyData.lead[lang]}</p>

            <div className="rounded-2xl border border-[#B89455]/35 bg-white p-5 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#B89455]">
                {t("sections.leadership.title")}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#10243B]">
                {biographyData.responsibilitiesList[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F47B20] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {biographyData.sections.map((sec) => (
              <section key={sec.id} className="space-y-2 border-t border-[#B89455]/25 pt-5">
                <h2 className="font-display-en text-2xl font-bold text-[#10243B]">
                  {sec.title[lang]}
                </h2>
                <p className="type-body text-[#4A5568]">{sec.body[lang]}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default About;
