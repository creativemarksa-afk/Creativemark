"use client";

import React, { useState, useEffect } from "react";
import { Share } from "lucide-react";
import { usePathname } from "next/navigation";
import {FaWhatsapp} from 'react-icons/fa';
import {FiPhoneCall} from 'react-icons/fi';

/* ================= ICONS ================= */



/* ================= COMPONENT ================= */

export default function FloatingContact() {
  const pathname = usePathname();
  const isArabic = pathname?.startsWith("/ar");

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  // ✅ UPDATED GTM PUSH (10/10)
  const pushGtmEvent = (event, label) => {
    if (window?.dataLayer) {
      window.dataLayer.push({
        event,
        button_name: label,
        page_path: window.location.pathname,
      });
      console.log(`GTM Event Pushed: ${event}, Label: ${label}`);
    }
  };

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col items-center gap-4">

      {/* ACTION BUTTONS */}
      <div
        className={`flex flex-col items-center gap-4 transition-all duration-300 ease-in-out transform ${
          open
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-12 scale-75 pointer-events-none"
        }`}
      >

        {/* WhatsApp */}
        <a
          href="https://wa.me/966575270141"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushGtmEvent("contact_whatsapp_click", "whatsapp")}
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-md hover:scale-105 transition"
          tabIndex={open ? 0 : -1}
        >
          <FaWhatsapp className="w-8 h-8" />
        </a>

        {/* Call */}
        <a
          href="tel:+966575270141"
          onClick={() => pushGtmEvent("contact_call_click", "call")}
          className="w-14 h-14 bg-[#ffd17a] text-white rounded-full flex items-center justify-center shadow-md hover:scale-105 transition"
          tabIndex={open ? 0 : -1}
        >
          <FiPhoneCall className="w-6 h-6" />
        </a>

      </div>

      {/* TOGGLE BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-[#242021] text-white border border-[#ffd17a] shadow-md hover:scale-105 transition focus:outline-none z-10"
        aria-label="Contact options"
      >
        <Share
          className={`w-5 h-5 md:w-7 md:h-7 transition-transform duration-300 ${
            open ? "rotate-90" : "rotate-0"
          }`}
        />
      </button>

    </div>
  );
}
