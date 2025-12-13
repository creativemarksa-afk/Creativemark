"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

/* ================= CONTENT DATA ================= */

const content = {
  en: {
    badge: "Common Queries",
    titleStart: "Frequently Asked",
    titleEnd: "Questions.",
    faqs: [
      {
        question: "Can foreigners own 100% of a company in Saudi Arabia?",
        answer: "Yes. Foreign investors can own 100% of a company in Saudi Arabia by obtaining an investment license from MISA, subject to approved business activities."
      },
      {
        question: "Do I need a Saudi partner to start a company?",
        answer: "No. A Saudi partner is not required for most business activities if you have a valid MISA investment license."
      },
      {
        question: "How long does company formation take?",
        answer: "Company formation typically takes between 7 to 15 working days, depending on the business activity and document readiness."
      },
      {
        question: "What documents are required for formation?",
        answer: "Required documents usually include passport copies of shareholders, company profile or business plan, power of attorney, and shareholder details."
      },
      {
        question: "Can you help with investor or general manager visas?",
        answer: "Yes. We assist with investor visas, general manager visas, Iqama processing, and family visa support."
      },
      {
        question: "Is a physical office required to register a company?",
        answer: "Yes. A registered business address is required. Virtual office solutions may be accepted depending on the activity."
      }
    ]
  },
  ar: {
    badge: "استفسارات عامة",
    titleStart: "الأسئلة",
    titleEnd: "الشائعة.",
    faqs: [
      {
        question: "هل يمكن للأجانب تملك الشركات بنسبة 100% في السعودية؟",
        answer: "نعم، يمكن للمستثمرين الأجانب تملك الشركات بنسبة 100% في المملكة العربية السعودية من خلال الحصول على ترخيص استثمار من وزارة الاستثمار (MISA)، وذلك للأنشطة التجارية المعتمدة."
      },
      {
        question: "هل أحتاج إلى شريك سعودي لتأسيس شركة؟",
        answer: "لا، الشريك السعودي غير مطلوب لمعظم الأنشطة التجارية إذا كان لديك ترخيص استثمار ساري المفعول من وزارة الاستثمار."
      },
      {
        question: "كم يستغرق تأسيس الشركة في السعودية؟",
        answer: "يستغرق تأسيس الشركة عادةً ما بين 7 إلى 15 يوم عمل، ويعتمد ذلك على نوع النشاط التجاري وجاهزية المستندات."
      },
      {
        question: "ما هي المستندات المطلوبة لتأسيس الشركة؟",
        answer: "تشمل المستندات المطلوبة عادةً صور جوازات السفر للمساهمين، الملف التعريفي للشركة أو خطة العمل، الوكالة الشرعية، وتفاصيل المساهمين."
      },
      {
        question: "هل تساعدون في تأشيرات المستثمر أو المدير العام؟",
        answer: "نعم، نحن نساعد في استخراج تأشيرات المستثمرين، وتأشيرات المدير العام، وإصدار الإقامات، ودعم تأشيرات العائلة."
      },
      {
        question: "هل المكتب الفعلي مطلوب لتسجيل الشركة؟",
        answer: "نعم، عنوان العمل المسجل مطلوب. قد يتم قبول حلول المكاتب الافتراضية اعتمادًا على نوع النشاط."
      }
    ]
  }
};

/* ================= COMPONENT ================= */

export default function CreativeFAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const pathname = usePathname();
  
  // Logic to detect Arabic
  const isArabic = pathname?.startsWith("/ar");
  const t = isArabic ? content.ar : content.en;
  const dir = isArabic ? "rtl" : "ltr";

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      className="w-full min-h-screen bg-[#0d0d0d] py-16 md:py-24 px-4 md:px-6 font-sans flex items-center justify-center overflow-hidden"
      dir={dir}
    >
      <div className="w-full max-w-5xl mx-auto z-10">
        
        {/* HEADER */}
        <div className={`mb-16 md:mb-24 ${isArabic ? "text-right" : "text-left"} md:text-start`}>
            <span className="text-[#ffd17a] text-xs md:text-sm uppercase tracking-[0.2em] mb-4 block font-medium opacity-90">
                {t.badge}
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-light text-white tracking-tight leading-[1.1]">
                {t.titleStart} <br className="hidden md:block" />
                <span className="text-white/30">{t.titleEnd}</span>
            </h2>
        </div>

        {/* LIST */}
        <div className="flex flex-col">
          {t.faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            // Pad number with zero (01, 02, etc.)
            const number = (index + 1).toString().padStart(2, "0");

            return (
              <div
                key={index}
                className="group relative"
              >
                {/* DYNAMIC BORDER TOP */}
                <span 
                    className={`absolute top-0 left-0 right-0 h-[1px] w-full transition-colors duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] ${
                        isOpen ? "bg-[#ffd17a]" : "bg-white/10 group-hover:bg-white/30"
                    }`} 
                />

                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex items-start py-8 md:py-10 focus:outline-none gap-5 md:gap-8 group-hover:cursor-pointer text-start"
                  aria-expanded={isOpen}
                >
                  
                  {/* NUMBER & QUESTION WRAPPER */}
                  <div className="flex-1 flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12">
                    {/* NUMBER */}
                    <span 
                        className={`text-xs md:text-base font-mono tracking-widest transition-colors duration-500 pt-1 md:pt-0 ${
                            isOpen ? "text-[#ffd17a]" : "text-white/30"
                        }`}
                    >
                        /{number}
                    </span>
                    
                    {/* QUESTION */}
                    <span 
                      className={`text-lg md:text-2xl lg:text-3xl font-light tracking-wide transition-colors duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                        isOpen ? "text-white" : "text-white/70 group-hover:text-white"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  {/* ICON: Custom Animated Plus/X */}
                  <div className="relative flex items-center justify-center w-6 h-6 md:w-8 md:h-8 shrink-0 mt-1 md:mt-0">
                    {/* Horizontal Line */}
                    <span className={`absolute h-[1px] w-full bg-[#ffd17a] transition-transform duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] ${isOpen ? "rotate-45" : "rotate-0"}`} />
                    {/* Vertical Line */}
                    <span className={`absolute h-full w-[1px] bg-[#ffd17a] transition-transform duration-500 ease-[cubic-bezier(0.87,0,0.13,1)] ${isOpen ? "rotate-45" : "rotate-0"}`} />
                  </div>
                </button>

                {/* ANIMATED CONTENT */}
                <div
                  className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    {/* Adjusted padding for RTL/LTR. 
                       In RTL, we pad Right. In LTR, we pad Left.
                    */}
                    <div className={`pb-10 pr-4 ${isArabic ? "md:pr-[6rem] pl-4" : "md:pl-[6rem] pr-4"}`}>
                      <p className="text-base md:text-xl text-white/60 leading-relaxed font-light max-w-3xl">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* Bottom Border for last item */}
          <div className="h-[1px] w-full bg-white/10" />
        </div>
      </div>
    </section>
  );
}