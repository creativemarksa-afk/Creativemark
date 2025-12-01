import React, { useState, useEffect } from "react";
import { Share } from "lucide-react";

// --- Icons ---

const PhoneIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 3.08 2h3a2 2 0 0 1 2 1.72 17.5 17.5 0 0 0 .84 4.14 1 1 0 0 1-.5 1.25l-2.15 1.83a17.44 17.44 0 0 0 6 6l1.83-2.15a1 1 0 0 1 1.25-.5 17.5 17.5 0 0 0 4.14.84A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const WhatsAppIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.032 2.0019c-5.503 0-9.969 4.4791-9.969 10.0001 0 1.7779.467 3.541 1.365 5.093l-1.428 5.253 5.432-1.411c1.558.844 3.284 1.285 5.228 1.285 5.504 0 9.97-4.478 9.97-10.0001s-4.466-10.0001-9.97-10.0001zm0 18.25c-1.583 0-3.158-.415-4.482-1.22l-.321-.192-3.327.865.885-3.259-.208-.328c-.846-1.332-1.287-2.88-1.287-4.475 0-4.524 3.702-8.212 8.217-8.212 2.2 0 4.288.855 5.836 2.399 1.55 1.543 2.38 3.627 2.38 5.827 0 4.526-3.702 8.214-8.216 8.214zm4.417-5.326c-.237-.118-.847-.414-.98-.465-.132-.052-.23-.078-.328.077-.098.155-.378.465-.465.558-.09.099-.186.101-.344.05-.157-.05-1.556-.576-2.977-1.83-1.107-.976-1.859-2.153-2.086-2.54-.227-.384-.025-.59.167-.775.17-.168.378-.413.566-.62.188-.207.25-.378.376-.632.126-.256.064-.478-.033-.675-.098-.198-.88-.225-1.206-.225-.316 0-.687.042-.942.316-.255.274-.972.943-.972 2.296 0 1.352.997 2.65 1.13 2.846.132.196 1.96 2.946 4.706 4.095 2.261.944 2.76.757 3.276.707.56-.05 1.706-.697 1.943-1.372.238-.675.238-1.25.166-1.375-.072-.125-.237-.198-.492-.323z" />
  </svg>
);

const PlusIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

// --- Component ---

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // GTM Handlers
  const pushGtmEvent = (contactType, label) => {
    if (typeof window !== "undefined" && window.dataLayer) {
      window.dataLayer.push({
        event: "contact_click",
        contact_type: contactType,
        button_name: label,
      });
      console.log(`GTM Pushed: ${contactType}`);
    }
  };

  if (!isMounted) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 pointer-events-none">
      
      {/* 1. WhatsApp Button & Label */}
      <div 
        className={`flex items-center gap-3 transition-all duration-300 ease-out transform ${
          open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        style={{ transitionDelay: open ? "100ms" : "0ms" }}
      >
        <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-sm font-medium px-3 py-1.5 rounded-lg shadow-lg border border-gray-100">
          Chat on WhatsApp
        </span>
        <a
          href="https://wa.me/+966575270141"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushGtmEvent("whatsapp_chat", "WhatsApp Chat")}
          className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20bd5a] hover:scale-110 flex items-center justify-center transition-all duration-300"
          aria-label="Chat with us on WhatsApp"
        >
          <WhatsAppIcon className="w-7 h-7" />
        </a>
      </div>

      {/* 2. Phone Button & Label */}
      <div 
        className={`flex items-center gap-3 transition-all duration-300 ease-out transform ${
          open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        style={{ transitionDelay: open ? "50ms" : "0ms" }}
      >
        <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-sm font-medium px-3 py-1.5 rounded-lg shadow-lg border border-gray-100">
          Call Support
        </span>
        <a
          href="tel:+966575270141"
          onClick={() => pushGtmEvent("phone_call", "Call Us")}
          className="w-14 h-14 rounded-full bg-orange-500 text-white shadow-xl hover:bg-orange-600 hover:scale-110 flex items-center justify-center transition-all duration-300"
          aria-label="Call our sales team"
        >
          <PhoneIcon className="w-6 h-6" />
        </a>
      </div>

      {/* 3. Main Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="pointer-events-auto relative group flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#242021] text-white shadow-2xl hover:scale-105 active:scale-95 border-2 border-[#ffd17a] transition-all duration-300 focus:outline-none"
        aria-expanded={open}
        aria-label="Toggle Contact Options"
      >
        {/* Subtle Pulse Animation when closed */}
        {!open && (
          <span className="absolute inset-0 rounded-full bg-[#ffd17a] opacity-20 animate-ping duration-[2000ms]"></span>
        )}

        {/* Rotating Icon */}
        <Share 
          className={`w-8 h-8 md:w-8 md:h-8 transition-transform duration-300 ease-in-out ${
            open ? "rotate-[135deg]" : "rotate-0"
          }`} 
        />
      </button>

    </div>
  );
}