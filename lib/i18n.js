import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "../public/locales/en.json";
import ar from "../public/locales/ar.json";

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

// Function to update text direction safely on client
export const updateDirection = (lng) => {
  if (typeof window !== "undefined") {
    document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
  }
};

// Set initial direction
if (typeof window !== "undefined") {
  updateDirection(i18n.language);
}

// Listen for language changes
i18n.on("languageChanged", (lng) => {
  updateDirection(lng);
});

export default i18n;
