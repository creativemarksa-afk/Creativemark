"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const buttonDir = isArabic ? "rtl" : "ltr";

  // Reload page when language changes
  useEffect(() => {
    const handleLanguageChange = () => {
      window.location.reload();
    };

    i18n.on("languageChanged", handleLanguageChange);

    return () => {
      i18n.off("languageChanged", handleLanguageChange);
    };
  }, [i18n]);

  return (
    <div className="fixed bottom-25 md:bottom-30 right-5 z-50">
      <button
        onClick={() => i18n.changeLanguage(isArabic ? "en" : "ar")}
        className="
          inline-block
          px-6 py-2 
          bg-white/10 
          backdrop-blur-sm 
          text-[#ffd17a] 
          text-sm font-bold 
          mt-2
          shadow-lg 
          hover:bg-[#ffd17a] 
          hover:text-white
          transition-all 
          duration-300
        "
        dir={buttonDir}
      >
        {isArabic ? "English" : "العربية"}
      </button>
    </div>
  );
}
