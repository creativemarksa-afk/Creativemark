import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-localstorage-backend';

const resources = {
  en: {
    translation: {
      // Add English translations here
      "Welcome": "Welcome",
      "Home": "Home",
      "About": "About",
      "Services": "Services",
      "Contact": "Contact",
      "Login": "Login",
      "Dashboard": "Dashboard",
      "Projects": "Projects",
      "Blogs": "Blogs",
      "Settings": "Settings",
      "Logout": "Logout",
      // Add more as needed
    }
  },
  ar: {
    translation: {
      // Add Arabic translations here
      "Welcome": "مرحباً",
      "Home": "الرئيسية",
      "About": "حولنا",
      "Services": "الخدمات",
      "Contact": "اتصل بنا",
      "Login": "تسجيل الدخول",
      "Dashboard": "لوحة التحكم",
      "Projects": "المشاريع",
      "Blogs": "المدونات",
      "Settings": "الإعدادات",
      "Logout": "تسجيل الخروج",
      // Add more as needed
    }
  }
};

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,

    interpolation: {
      escapeValue: false,
    },

    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },

    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
  });

export default i18n;