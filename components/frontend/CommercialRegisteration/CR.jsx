"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Phone, MessageSquare } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/+966575270141";
const PHONE_NUMBER = "+966575270141";

const CommercialRegistration = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const dir = isArabic ? "rtl" : "ltr";
  const lang = isArabic ? "ar" : "en";

  const text = {
    title: isArabic ? "السجل التجاري" : "Commercial Registration",
    subtitle: isArabic ? "إصدار وتجديد خلال 24 ساعة" : "Issue & Renew within 24 hours",
    desc: isArabic
      ? "نساعدك في استخراج أو تجديد السجل التجاري بسرعة وبدون تعقيد."
      : "We help you issue or renew your commercial registration quickly and smoothly.",
    mainCTA: isArabic ? "ابدأ الآن" : "Start Now",
    callCTA: isArabic ? "اتصل بنا" : "Call Us",
    whyUs: isArabic ? "لماذا نحن؟" : "Why Choose Us?",
    whyPoints: isArabic
      ? [
          "توفير الوقت والجهد",
          "دعم حكومي كامل طوال العملية",
          "فريق متخصص لمتابعة الطلب",
          "سرعة الإنجاز خلال 24 ساعة"
        ]
      : [
          "Save time and effort",
          "Full government support",
          "Dedicated experts",
          "Fast completion within 24 hours"
        ],
    services: isArabic ? "الخدمات المتاحة" : "Available Services",
    servicesList: isArabic
      ? [
          "إصدار سجل جديد",
          "تجديد السجل التجاري",
          "تعديلات السجل",
          "تحويل مؤسسة إلى شركة"
        ]
      : [
          "New CR issuance",
          "CR renewal",
          "CR modifications",
          "Entity conversion"
        ],
    stepsTitle: isArabic ? "كيف تعمل الخدمة؟" : "How It Works",
    steps: isArabic
      ? [
          ["الخطوة 1", "تواصل معنا عبر الواتساب"],
          ["الخطوة 2", "إرسال البيانات المطلوبة"],
          ["الخطوة 3", "تنفيذ الطلب خلال ساعات"],
          ["الخطوة 4", "استلام السجل إلكترونياً"]
        ]
      : [
          ["Step 1", "Contact us via WhatsApp"],
          ["Step 2", "Provide required data"],
          ["Step 3", "We process your request"],
          ["Step 4", "Receive CR digitally"]
        ],
    faqTitle: isArabic ? "أسئلة متكررة" : "FAQ",
    faqList: isArabic
      ? [
          ["مدة التنفيذ؟", "عادة خلال 24 ساعة."],
          ["هل تساعدوني في اختيار النشاط؟", "نعم، نوصي بالأنسب."]
        ]
      : [
          ["How long does it take?", "Usually within 24 hours."],
          ["Help choosing business activity?", "Yes, we recommend best options."]
        ],
    finalTitle: isArabic ? "جاهز للبدء؟" : "Ready to begin?",
    finalDesc: isArabic
      ? "أرسل تفاصيل مشروعك وسنبدأ فوراً!"
      : "Send your business info and we’ll start immediately!"
  };

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white" dir={dir} lang={lang}>

      {/* Hero */}
      <section className="relative bg-cover bg-center h-[60vh] flex items-center justify-center"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600')` }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-7xl font-bold uppercase">{text.title}</h1>
          <p className="mt-4 text-[#ffd17a] text-xl font-medium">{text.subtitle}</p>
          <p className="text-gray-300 mt-4 max-w-xl mx-auto">{text.desc}</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto py-12 px-6 space-y-10">

        {/* CTA */}
        <section className="bg-[#242021] border border-gray-700 p-6 space-y-4">
          <div className="flex gap-4 flex-wrap">
            <a href={WHATSAPP_LINK} target="_blank"
              className="flex items-center gap-2 bg-[#ffd17a] px-6 py-3 text-black font-semibold hover:opacity-80 transition">
              <MessageSquare size={18} /> {text.mainCTA}
            </a>
            <a href={`tel:${PHONE_NUMBER}`}
              className="flex items-center gap-2 border border-[#ffd17a] px-6 py-3 text-[#ffd17a] font-semibold hover:bg-[#ffd17a]/10 transition">
              <Phone size={18} /> {text.callCTA}
            </a>
          </div>
        </section>

        {/* Why Us */}
        <section className="bg-[#242021] border border-gray-700 p-6 space-y-4">
          <h2 className="text-xl font-bold text-[#ffd17a]">{text.whyUs}</h2>
          <ul className="space-y-2 text-sm">
            {text.whyPoints.map((point, i) => <li key={i}>• {point}</li>)}
          </ul>
        </section>

        {/* Services */}
        <section className="bg-[#242021] border border-gray-700 p-6 space-y-4">
          <h2 className="text-xl font-bold text-[#ffd17a]">{text.services}</h2>
          <ul className="space-y-2 text-gray-300 text-sm">
            {text.servicesList.map((srv, i) => <li key={i}>• {srv}</li>)}
          </ul>
        </section>

        {/* Steps */}
        <section className="bg-[#242021] border border-gray-700 p-6">
          <h2 className="text-xl font-bold text-[#ffd17a] mb-4">{text.stepsTitle}</h2>
          <div className="grid md:grid-cols-4 gap-4 text-sm">
            {text.steps.map(([title, desc], i) => (
              <div key={i} className="border border-gray-700 p-4">
                <p className="text-[#ffd17a] text-xs font-bold">{title}</p>
                <p className="mt-2 text-white font-medium">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#242021] border border-gray-700 p-6 space-y-4">
          <h2 className="text-xl font-bold text-[#ffd17a]">{text.faqTitle}</h2>
          {text.faqList.map(([q, a], i) => (
            <div key={i} className="border border-gray-700 p-4">
              <p className="font-semibold">{q}</p>
              <p className="text-gray-300 text-xs">{a}</p>
            </div>
          ))}
        </section>

        {/* Final CTA */}
        <section className="bg-gradient-to-r from-[#ffd17a] to-[#e7c363] text-black p-6 md:p-10">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold">{text.finalTitle}</h2>
              <p className="text-sm mt-1 text-black/70">{text.finalDesc}</p>
            </div>
            <a href={WHATSAPP_LINK} target="_blank"
              className="bg-black text-[#ffd17a] px-8 py-3 font-semibold hover:bg-black/80">
              {text.mainCTA}
            </a>
          </div>
        </section>

      </div>
    </main>
  );
};

export default CommercialRegistration;
