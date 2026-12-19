import i18n from "i18next";
import {initReactI18next} from "react-i18next";
import en from "./locales/en.json";
import hi from "./locales/hi.json";
import mr from "./locales/mr.json";

const STORAGE_KEY = "pp_language";

const getInitialLanguage = (): "mr" | "en" | "hi" => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "mr" || saved === "en" || saved === "hi") {
      return saved;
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
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== "undefined") {
  document.documentElement.lang = initialLng;
}

i18n.on("languageChanged", (lng) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, lng);
  }
  if (typeof document !== "undefined") {
    document.documentElement.lang = lng;
  }
});

export default i18n;
