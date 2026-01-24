"use client";

import React, { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";
import { usePathname } from "next/navigation";

export default function FloatingContact() {
  const pathname = usePathname();
  const isArabic = pathname?.startsWith("/ar");

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  // GTM push
  const pushGtmEvent = (event, label) => {
    if (window?.dataLayer) {
      window.dataLayer.push({
        event,
        button_name: label,
        page_path: window.location.pathname,
      });
    }
  };

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-center gap-4">

      {/* WhatsApp */}
      <a
        href="https://wa.me/966575270141"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => pushGtmEvent("contact_whatsapp_click", "whatsapp")}
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-md hover:scale-105 transition"
      >
        <FaWhatsapp className="w-8 h-8" />
      </a>

      {/* Call */}
      <a
        href="tel:+966575270141"
        onClick={() => pushGtmEvent("contact_call_click", "call")}
        className="w-14 h-14 bg-[#ffd17a] text-white rounded-full flex items-center justify-center shadow-md hover:scale-105 transition"
      >
        <FiPhoneCall className="w-6 h-6" />
      </a>

    </div>
  );
}
