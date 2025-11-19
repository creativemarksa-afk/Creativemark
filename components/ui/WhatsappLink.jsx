"use client";

import React from "react";
import { useTranslation } from "react-i18next";

export default function WhatsAppButton() {
  const { i18n } = useTranslation();

  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "whatsapp_click",
        button_name: "WhatsApp Chat",
      });
      console.log("GTM event pushed: whatsapp_click"); // for debugging
    }
  };

  return (
    <a
      href="https://wa.me/+966539683334"
      className="fixed bottom-5 right-5 z-50 p-4 bg-[#25D366]/80 backdrop-blur-sm text-white rounded-full shadow-lg hover:bg-[#25D366] transition-all duration-300"
      aria-label={
        i18n.language === "ar"
          ? "تواصل معنا عبر واتساب"
          : "Contact us on WhatsApp"
      }
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick} // GTM event
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp Logo"
        className="w-8 h-8 md:w-10 md:h-10"
      />
    </a>
  );
}
