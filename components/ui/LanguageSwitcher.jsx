"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const isArabic = pathname.startsWith("/ar");
  const isEnglish = pathname.startsWith("/en");

  const toggleLanguage = useCallback(() => {
    let newPath = pathname;

    // Remove the existing locale prefix before applying the new one
    if (isArabic) {
      newPath = pathname.replace(/^\/ar/, "");
      newPath = "/en" + (newPath || "/");
    } else {
      newPath = pathname.replace(/^\/en/, "");
      newPath = "/ar" + (newPath || "/");
    }

    router.push(newPath);
  }, [pathname, router, isArabic]);

  return (
    <button
      onClick={toggleLanguage}
      className="
        inline-block
        px-6 py-2
        bg-white/10
        backdrop-blur-sm
        text-[#ffd17a]
        text-sm font-bold
        shadow-lg
        hover:bg-[#ffd17a]
        hover:text-black
        transition-all
        duration-300
        z-50
      "
      dir={isArabic ? "rtl" : "ltr"}
    >
      {isArabic ? "English" : "العربية"}
    </button>
  );
}
