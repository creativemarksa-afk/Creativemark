"use client";

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  return (
    <div
      className={`min-h-screen ${
        isArabic ? "rtl" : "ltr"
      }`}
    >
    </div>
  );
}