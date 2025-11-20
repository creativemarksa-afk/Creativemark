import React, { useState } from "react";

// Inline SVG for a clean, professional Phone icon
const PhoneIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 3.08 2h3a2 2 0 0 1 2 1.72 17.5 17.5 0 0 0 .84 4.14 1 1 0 0 1-.5 1.25l-2.15 1.83a17.44 17.44 0 0 0 6 6l1.83-2.15a1 1 0 0 1 1.25-.5 17.5 17.5 0 0 0 4.14.84A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

// Inline SVG for the WhatsApp icon (using the official branding color for familiarity)
const WhatsAppIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.032 2.0019c-5.503 0-9.969 4.4791-9.969 10.0001 0 1.7779.467 3.541 1.365 5.093l-1.428 5.253 5.432-1.411c1.558.844 3.284 1.285 5.228 1.285 5.504 0 9.97-4.478 9.97-10.0001s-4.466-10.0001-9.97-10.0001zm0 18.25c-1.583 0-3.158-.415-4.482-1.22l-.321-.192-3.327.865.885-3.259-.208-.328c-.846-1.332-1.287-2.88-1.287-4.475 0-4.524 3.702-8.212 8.217-8.212 2.2 0 4.288.855 5.836 2.399 1.55 1.543 2.38 3.627 2.38 5.827 0 4.526-3.702 8.214-8.216 8.214zm4.417-5.326c-.237-.118-.847-.414-.98-.465-.132-.052-.23-.078-.328.077-.098.155-.378.465-.465.558-.09.099-.186.101-.344.05-.157-.05-1.556-.576-2.977-1.83-1.107-.976-1.859-2.153-2.086-2.54-.227-.384-.025-.59.167-.775.17-.168.378-.413.566-.62.188-.207.25-.378.376-.632.126-.256.064-.478-.033-.675-.098-.198-.88-.225-1.206-.225-.316 0-.687.042-.942.316-.255.274-.972.943-.972 2.296 0 1.352.997 2.65 1.13 2.846.132.196 1.96 2.946 4.706 4.095 2.261.944 2.76.757 3.276.707.56-.05 1.706-.697 1.943-1.372.238-.675.238-1.25.166-1.375-.072-.125-.237-.198-.492-.323z" />
  </svg>
);

// Custom Transition Classes for smooth expansion
const transitionClasses = "transform transition-all duration-300 ease-in-out";

export default function App() {
  const [open, setOpen] = useState(false);

  // --- GTM Event Handlers ---
  // Ensure window.dataLayer exists before pushing
  const handleCallClick = () => {
    if (typeof window !== "undefined" && window.dataLayer) {
      window.dataLayer.push({
        event: "contact_click",
        contact_type: "phone_call",
        button_name: "Call Us",
      });
      console.log("GTM event pushed: contact_click (phone_call)");
    }
  };

  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined" && window.dataLayer) {
      window.dataLayer.push({
        event: "contact_click",
        contact_type: "whatsapp_chat",
        button_name: "WhatsApp Chat",
      });
      console.log("GTM event pushed: contact_click (whatsapp_chat)");
    }
  };
  // --------------------------

  // Tailwind colors used:
  // Main Button: bg-blue-600 / hover:bg-blue-700
  // Call Button: bg-orange-500 / hover:bg-orange-600 (more professional than bright yellow)
  // WhatsApp Button: bg-[#25D366] / hover:bg-[#1DA851] (official WhatsApp green)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-4">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/+966539683334"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleWhatsAppClick} // GTM
        className={`
          ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
          w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-xl
          hover:bg-[#1DA851] hover:scale-105 active:scale-95
          ${transitionClasses}
        `}
        aria-label="Chat with us on WhatsApp"
        style={{ transitionDelay: open ? '100ms' : '0ms' }}
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>

      {/* Call Button */}
      <a
        href="tel:+966575270141"
        onClick={handleCallClick} // GTM
        className={`
          ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
          w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center text-white shadow-xl
          hover:bg-orange-600 hover:scale-105 active:scale-95
          ${transitionClasses}
        `}
        aria-label="Call our sales team"
        style={{ transitionDelay: open ? '50ms' : '50ms' }}
      >
        <PhoneIcon className="w-6 h-6" />
      </a>

      {/* Main Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="
          w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#242021] flex items-center justify-center text-white shadow-2xl
          hover:bg-[#242021] border border-[#ffd17a]] hover:scale-[1.02] active:scale-[0.98] focus:outline-none
          transition duration-200 ease-in-out transform relative z-10
        "
        aria-expanded={open}
        aria-controls="contact-options"
        aria-label="Toggle Contact Options"
      >
        {/* Toggle icon with smooth rotation and crossfade */}
        <div className="relative md:w-12 md:h-12">
            <span 
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl md:text-5xl font-light ${transitionClasses}`}
              style={{ opacity: open ? 0 : 1, transform: open ? 'scale(0.5)' : 'scale(1)'}}
            >
              +
            </span>
            <span 
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl md:text-5xl font-light ${transitionClasses}`}
              style={{ opacity: open ? 1 : 0, transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
            >
              +
            </span>
        </div>
      </button>
    </div>
  );
}