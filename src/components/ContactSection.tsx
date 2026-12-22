import {AlertCircle, Clock, Mail, MapPin, Phone} from "lucide-react";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import type {LanguageCode} from "../data/biography";
import {contactInfo} from "../data/contact";
import {images} from "../data/images";
import {useNetworkStatus} from "../hooks/useNetworkStatus";
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormInput,
} from "../utils/sceneMath";
import {RegionalMap} from "./RegionalMap";
import {CinematicImage} from "./shared/CinematicImage";
import {FullScreenSection} from "./shared/FullScreenSection";
import {SectionHeading} from "./shared/SectionHeading";

const DRAFT_KEY = "pp_contact_draft";

const getDefaultLocality = (lang: LanguageCode) => (lang === "en" ? "Vasai" : "वसई");

function loadDraft(lang: LanguageCode): ContactFormInput {
  const base: ContactFormInput = {
    fullName: "",
    contactInfo: "",
    locality: getDefaultLocality(lang),
    subject: "",
    message: "",
    consent: false,
  };
  if (typeof window === "undefined") return base;
  try {
    const raw = window.sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<ContactFormInput>;
    return {...base, ...parsed, locality: parsed.locality || base.locality};
  } catch {
    return base;
  }
}

export const ContactSection: React.FC<{standalone?: boolean}> = ({standalone = false}) => {
  const {t, i18n} = useTranslation();
  const lang = (i18n.language as LanguageCode) || "mr";
  const isOnline = useNetworkStatus();

  const [form, setForm] = useState<ContactFormInput>(() => loadDraft(lang));
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  useEffect(() => {
    setForm((prev) => {
      if (prev.locality === "Vasai" && lang !== "en") return {...prev, locality: "वसई"};
      if (prev.locality === "वसई" && lang === "en") return {...prev, locality: "Vasai"};
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    } catch {
      // ignore storage quota
    }
  }, [form]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactForm(form, lang);
    setErrors(res.errors);
    if (res.valid) {
      setAttemptedSubmit(true);
    } else {
      setAttemptedSubmit(false);
    }
  };

  return (
    <FullScreenSection
      sectionId="contact"
      sectionNumber="12"
      theme="sunset"
      desktopLayout="split"
      animationType="editorial"
      className={standalone ? "!min-h-0 !pt-4 !pb-12" : ""}
    >
      <div className="space-y-8">
        <SectionHeading
          number={t("sections.contact.num")}
          category={t("sections.contact.category")}
          title={t("sections.contact.title")}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-7 lg:gap-10">
          {/* Left: Portrait + Verified Regional Context & Honest Placeholder Notice */}
          <div className="lg:col-span-5 space-y-5">
            <CinematicImage
              src={images.smilingPortrait}
              alt={lang === "en" ? "Portrait of Pradnya Patil" : "प्रज्ञा पाटील"}
              aspectRatio="4 / 5"
              focalPoint="50% 20%"
              revealDirection="left"
            />

            <div className="glass-card-strong rounded-[20px] p-5 space-y-3 text-sm text-[#0B1F35]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C95013] mt-0.5" />
                <div>
                  <p className="font-bold">{contactInfo.regionLabel[lang]}</p>
                  <p className="text-xs sm:text-sm text-[#526174] mt-0.5">{contactInfo.officeAddress[lang]}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C95013] mt-0.5" />
                <span className="text-xs sm:text-sm text-[#526174]">{contactInfo.officePhone[lang]}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C95013] mt-0.5" />
                <span className="text-xs sm:text-sm text-[#526174]">{contactInfo.officeEmail[lang]}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#C95013] mt-0.5" />
                <span className="text-xs sm:text-sm text-[#526174]">{contactInfo.officeTimings[lang]}</span>
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form + Vasai-Virar Interactive Regional Map */}
          <div className="lg:col-span-7 space-y-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card-strong rounded-[22px] p-5 sm:p-7 space-y-4"
            >
              <h3 className="type-subheading font-display-mr text-[#0B1F35] !text-2xl">
                {t("contact.form.heading")}
              </h3>

              {!isOnline && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-[#F47B20] bg-[#10243B] p-3.5 text-xs text-[#FAF7F0]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#F47B20]" />
                  <span>{t("pwa.offlineMessage")}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-fullname"
                    className="block text-xs font-bold text-[#0B1F35] mb-1.5"
                  >
                    {t("contact.form.fullName")}
                  </label>
                  <input
                    id="contact-fullname"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({...f, fullName: e.target.value}))}
                    className="glass-input w-full min-h-[44px] rounded-xl px-3.5 py-2 text-sm text-[#10243B]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-xs font-bold text-[#0B1F35] mb-1.5"
                  >
                    {t("contact.form.contactInfo")}
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={form.contactInfo}
                    onChange={(e) => setForm((f) => ({...f, contactInfo: e.target.value}))}
                    className="glass-input w-full min-h-[44px] rounded-xl px-3.5 py-2 text-sm text-[#10243B]"
                  />
                  {errors.contactInfo && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.contactInfo}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-locality"
                    className="block text-xs font-bold text-[#0B1F35] mb-1.5"
                  >
                    {t("contact.form.locality")}
                  </label>
                  <input
                    id="contact-locality"
                    type="text"
                    value={form.locality}
                    onChange={(e) => setForm((f) => ({...f, locality: e.target.value}))}
                    className="glass-input w-full min-h-[44px] rounded-xl px-3.5 py-2 text-sm text-[#10243B]"
                  />
                  {errors.locality && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.locality}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-bold text-[#0B1F35] mb-1.5"
                  >
                    {t("contact.form.subject")}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((f) => ({...f, subject: e.target.value}))}
                    className="glass-input w-full min-h-[44px] rounded-xl px-3.5 py-2 text-sm text-[#10243B]"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-[#0B1F35] mb-1.5"
                >
                  {t("contact.form.message")}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({...f, message: e.target.value}))}
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm text-[#10243B]"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.message}</p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-2.5 text-xs text-[#4A5568] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm((f) => ({...f, consent: e.target.checked}))}
                    className="mt-0.5 h-4 w-4 rounded border-[#B89455] text-[#F47B20]"
                  />
                  <span>{t("contact.form.consent")}</span>
                </label>
                {errors.consent && (
                  <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.consent}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={!isOnline}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#10243B] px-6 py-3 text-sm font-semibold text-[#FAF7F0] hover:bg-[#F47B20] disabled:opacity-50 transition-colors"
              >
                {t("contact.form.submit")}
              </button>

              {attemptedSubmit && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#B89455] bg-[#EFE8DC] p-3.5 text-xs leading-relaxed text-[#10243B]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#F47B20] mt-0.5" />
                  <span>{t("contact.form.unavailableBanner")}</span>
                </div>
              )}
            </form>

            <RegionalMap
              loadMapInitially={standalone}
              onSelectLocalityName={(name) => setForm((f) => ({...f, locality: name}))}
            />
          </div>
        </div>
      </div>
    </FullScreenSection>
  );
};
