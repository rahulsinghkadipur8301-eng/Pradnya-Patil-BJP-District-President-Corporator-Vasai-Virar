import i18n from "i18next";
import {initReactI18next} from "react-i18next";
import en from "./locales/en.json";
import hi from "./locales/hi.json";
import mr from "./locales/mr.json";

const STORAGE_KEY = "pp_language";

const normalizeLanguage = (lng?: string | null): "mr" | "en" | "hi" => {
  if (lng === "mr" || lng === "en" || lng === "hi") return lng;
  return "mr";
};

const applyDocumentLanguage = (lng: "mr" | "en" | "hi") => {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.lang = lng;
  root.setAttribute("translate", "no");
  root.classList.add("notranslate");
  if (document.body) {
    document.body.setAttribute("translate", "no");
    document.body.classList.add("notranslate");
  }
};

const getInitialLanguage = (): "mr" | "en" | "hi" => {
  if (typeof window !== "undefined") {
    try {
      return normalizeLanguage(localStorage.getItem(STORAGE_KEY));
    } catch {
      return "mr";
    }
  }
  return "mr";
};

const initialLng = getInitialLanguage();

void i18n.use(initReactI18next).init({
  resources: {
    mr: {translation: mr},
    en: {translation: en},
    hi: {translation: hi},
  },
  lng: initialLng,
  fallbackLng: "mr",
  supportedLngs: ["mr", "hi", "en"],
  load: "currentOnly",
  interpolation: {
    escapeValue: false,
  },
});

applyDocumentLanguage(initialLng);

i18n.on("languageChanged", (lng) => {
  const safeLng = normalizeLanguage(lng);
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, safeLng);
    } catch {
      // ignore storage quota
    }
  }
  applyDocumentLanguage(safeLng);
});

export default i18n;
