"use client";

import React from "react";
import { useTranslation } from "react-i18next";

export default function CallUsButton() {
  const { i18n } = useTranslation();

  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "call_click",
        button_name: "Call Us",
      });
      console.log("GTM event pushed: call_click"); // for debugging
    }
  };

  return (
    <a
      href="tel:+923001234567" // <-- replace with your number
      className="fixed bottom-5 right-5 z-50 p-4 bg-[#ffd17a]/80 backdrop-blur-sm text-black rounded-full shadow-lg hover:bg-[#ffd17a] transition-all duration-300 flex items-center justify-center"
      aria-label={
        i18n.language === "ar" ? "اتصل بنا" : "Call Us"
      }
      onClick={handleClick} // GTM event
    >
      {/* Optional phone icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 md:h-8 md:w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 5h2l3.6 7.59-1.35 2.45a11.042 11.042 0 005.05 5.05l2.45-1.35L19 19v2a2 2 0 01-2 2h-1c-9.39 0-17-7.61-17-17V7a2 2 0 012-2h2z"
        />
      </svg>
    </a>
  );
}
