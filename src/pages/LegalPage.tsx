import {ArrowLeft} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";

export const LegalPage: React.FC<{mode: "privacy" | "terms"}> = ({mode}) => {
  const {t} = useTranslation();
  const isPrivacy = mode === "privacy";

  return (
    <main className="relative z-10 min-h-screen glass-page-veil pt-6 lg:pt-28 pb-24">
      <article className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6 glass-card rounded-3xl p-6 sm:p-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10243B] hover:text-[#F47B20]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("nav.home")}</span>
        </Link>

        <h1 className="type-section-heading text-[#10243B]">
          {isPrivacy ? t("footer.privacy") : t("footer.terms")}
        </h1>

        <p className="text-xs font-bold uppercase tracking-widest text-[#F47B20]">
          {t("conceptBanner")}
        </p>

        {isPrivacy ? (
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#4A5568]">
            <p>
              This website is an unofficial digital concept created for visual review and
              verification. It stores only essential local interface preferences (selected
              language, graphics quality tier, and install prompt dismissal) in your browser&apos;s
              localStorage.
            </p>
            <p>
              No personal messages from the contact form are transmitted to a remote server until
              official office backend credentials and privacy approval are finalized.
            </p>
            <p>
              Submitted photographs have been reviewed for minor and document identification privacy
              prior to display, without altering Pradnya Patil&apos;s likeness.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#4A5568]">
            <p>
              All biography dates, draft designations, office contact details, and regional notes on
              this concept application remain subject to formal approval prior to official public
              launch.
            </p>
            <p>
              Verified external links currently connect exclusively to Instagram
              (@pradnyapatil4bjp) and Facebook (Pradnya K. Patil).
            </p>
          </div>
        )}
      </article>
    </main>
  );
};

export default LegalPage;
