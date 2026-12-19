import {ArrowLeft} from "lucide-react";
import React from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {ContactSection} from "../components/ContactSection";

export const Contact: React.FC = () => {
  const {t} = useTranslation();

  return (
    <main className="relative z-10 min-h-screen bg-[#FAF7F0]/95 pt-6 lg:pt-20 pb-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 pt-2 lg:pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#10243B] hover:text-[#F47B20]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("nav.home")}</span>
        </Link>
      </div>
      <ContactSection standalone />
    </main>
  );
};

export default Contact;
