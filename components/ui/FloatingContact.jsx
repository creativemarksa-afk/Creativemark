"use client";
import React, { useState, useEffect } from "react";
import { Share } from "lucide-react";
import { usePathname } from "next/navigation";

// Icons
const PhoneIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor"
  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07
    19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-.07-8.63A2 2 0 0 1 3.08 2h3
    a2 2 0 0 1 2 1.72 17.5 17.5 0 0 0 .84 4.14 1 1 0 0 1-.5 1.25L6.27
    10.94a17.44 17.44 0 0 0 6 6l1.83-2.15a1 1 0 0 1 1.25-.5 17.5 17.5
    0 0 0 4.14.84A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const WhatsAppIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.032 2C6.52 2 2 6.48 2 12c0 1.78.46 3.54 1.36 5.09L2 22l4.63-1.33
    C8.19 21.5 10.03 22 12.03 22c5.5 0 9.97-4.48 9.97-10S17.53 2 12.03 2z"/>
  </svg>
);

export default function FloatingContact() {
  const pathname = usePathname();
  const isArabic = pathname?.startsWith("/ar");

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const pushGtmEvent = (eventName, label) => {
    if (typeof window !== "undefined" && window.dataLayer)
      window.dataLayer.push({ event: eventName, button_name: label });
  };

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-4 pointer-events-none">
      
      {/* WhatsApp */}
      <div
        className={`flex items-center justify-end gap-3 transition-all duration-300 ${
          open ? "opacity-100 translate-y-0 pointer-events-auto"
               : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        style={{transitionDelay: open ? "100ms" : "0ms"}}
      >
        <a
          href="https://wa.me/+966575270141"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushGtmEvent("whatsapp_click", "WhatsApp Contact")}
          className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-xl hover:scale-110 flex items-center justify-center transition"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </a>

        <span className="bg-[#ffd17a] text-gray-800 text-sm font-medium px-3 py-1.5 rounded shadow-lg whitespace-nowrap pointer-events-none">
          {isArabic ? "تحدث عبر واتساب" : "Chat on WhatsApp"}
        </span>
      </div>

      {/* Call */}
      <div
        className={`flex items-center justify-end gap-3 transition-all duration-300 ${
          open ? "opacity-100 translate-y-0 pointer-events-auto"
               : "opacity-0 translate-y-10 pointer-events-none"
        }`}
      >
        <a
          href="tel:+966575270141"
          onClick={() => pushGtmEvent("contact_click", "Call Support")}
          className="w-12 h-12 md:w-16 md:h-16 bg-orange-500 text-white rounded-full shadow-xl hover:scale-110 flex items-center justify-center transition"
        >
          <PhoneIcon className="w-4 h-4 md:w-6 md:h-6" />
        </a>

        <span className="bg-[#ffd17a] text-gray-800 text-sm font-medium px-3 py-1.5 rounded shadow-lg whitespace-nowrap pointer-events-none">
          {isArabic ? "اتصل بنا" : "Call Support"}
        </span>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="pointer-events-auto w-12 h-12 md:w-20 md:h-20 flex items-center justify-center rounded-full bg-[#242021] text-white border-2 border-[#ffd17a] shadow-xl hover:scale-105 transition"
      >
        {!open && <span className="absolute inset-0 bg-[#ffd17a] opacity-20 rounded-full animate-ping" />}
        <Share className={`w-4 h-4 md:w-8 md:h-8 transition ${open ? "rotate-[135deg]" : ""}`} />
      </button>

    </div>
  );
}
