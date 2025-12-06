"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Phone, MessageSquare } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/+966575270141";
const PHONE_NUMBER = "+966575270141";

const CompanyFormationSaudiPage = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const dir = isArabic ? "rtl" : "ltr";
  const lang = isArabic ? "ar" : "en";

  const text = {
    title: isArabic ? "تأسيس شركات في السعودية" : "Company Formation in Saudi Arabia",
    subtitle: isArabic ? "بكل سهولة وسرعة" : "Fast & Hassle-Free",
    heroDesc: isArabic
      ? "ننجز لك جميع إجراءات تأسيس الشركة من السجل التجاري وحتى التراخيص الحكومية."
      : "We handle your company formation from commercial registration to full licensing.",
    mainCTA: isArabic ? "ابدأ شركتك الآن" : "Start Your Company",
    callCTA: isArabic ? "اتصل بنا" : "Call Us",
    whyUs: isArabic ? "لماذا تختارنا؟" : "Why Choose Us?",
    whyList: isArabic
      ? [
          "خبرة في السوق السعودي",
          "إنهاء الإجراءات بسرعة",
          "استشارات مجانية قبل البدء",
          "متابعة بعد التأسيس لضمان الامتثال",
          "دعم كامل عبر الواتساب"
        ]
      : [
          "Saudi market expertise",
          "Fast processing & delivery",
          "Free pre-launch consultation",
          "Post-formation compliance support",
          "Full support via WhatsApp"
        ],
    servicesTitle: isArabic
      ? "الخدمات التي نوفرها لتأسيس الشركة"
      : "Company Formation Services",
    servicesList: isArabic
      ? [
          "إصدار السجل التجاري",
          "صياغة عقد التأسيس",
          "فتح ملف الزكاة والضريبة",
          "التسجيل في التأمينات",
          "استخراج التراخيص البلدية",
          "فتح الحساب البنكي التجاري"
        ]
      : [
          "Commercial registration issuance",
          "Articles of association drafting",
          "Zakat & VAT registration",
          "Social insurance registration",
          "Municipal licensing & permits",
          "Corporate bank account setup"
        ],
    stepsTitle: isArabic ? "خطوات تأسيس شركتك" : "How It Works",
    steps: isArabic
      ? [
          ["الخطوة 1", "تواصل معنا وشاركنا فكرتك"],
          ["الخطوة 2", "تجهيز المتطلبات اللازمة"],
          ["الخطوة 3", "إتمام الإجراءات الحكومية"],
          ["الخطوة 4", "استلام السجل والترخيص"]
        ]
      : [
          ["Step 1", "Contact us & share your idea"],
          ["Step 2", "Prepare required documents"],
          ["Step 3", "Government process handling"],
          ["Step 4", "Receive CR & license"]
        ],
    whoTitle: isArabic ? "لمن تناسب الخدمة؟" : "Who Is This For?",
    whoList: isArabic
      ? [
          ["رواد الأعمال", "بداية مشروع بشكل قانوني ومنظم"],
          ["المستثمرون", "دخول السوق السعودي بكل ثقة"],
          ["الشركات القائمة", "التوسع أو فتح فروع داخل المملكة"]
        ]
      : [
          ["Entrepreneurs", "Launch your business legally"],
          ["Investors", "Confident entry into Saudi market"],
          ["Existing companies", "Expansion or new branches"]
        ],
    finalTitle: isArabic
      ? "جاهز لتأسيس شركتك؟"
      : "Ready to Launch in Saudi Arabia?",
    finalDesc: isArabic
      ? "أرسل لنا التفاصيل وسنبدأ فوراً!"
      : "Send us your details and we’ll get started!"
  };

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white" dir={dir} lang={lang}>
      {/* Hero */}
      <section
        className="relative h-[60vh] md:h-[80vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600')"
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-7xl font-bold uppercase">{text.title}</h1>
          <p className="mt-3 text-[#ffd17a] text-2xl font-medium">{text.subtitle}</p>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">{text.heroDesc}</p>
        </div>
      </section>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-10">
        {/* CTA Section */}
        <section className="bg-[#242021] border border-gray-700 p-6 space-y-4">
          <div className="flex flex-wrap gap-4">
            <a
              href={WHATSAPP_LINK}
              className="flex items-center gap-2 bg-[#ffd17a] px-6 py-3 text-black font-semibold hover:opacity-80 transition"
              target="_blank"
            >
              <MessageSquare size={18} /> {text.mainCTA}
            </a>
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex items-center gap-2 border border-[#ffd17a] px-6 py-3 text-[#ffd17a] font-semibold hover:bg-[#ffd17a]/10"
            >
              <Phone size={18} /> {text.callCTA}
            </a>
          </div>
        </section>

        {/* Why us */}
        <section className="bg-[#242021] border border-gray-700 p-6 space-y-4">
          <h2 className="text-xl font-bold text-[#ffd17a]">{text.whyUs}</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            {text.whyList.map((item, i) => (
              <li key={i}>• {item}</li>
            ))}
          </ul>
        </section>

        {/* Services */}
        <section className="bg-[#242021] border border-gray-700 p-6 space-y-4">
          <h2 className="text-xl font-bold text-[#ffd17a]">{text.servicesTitle}</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            {text.servicesList.map((item, i) => (
              <li key={i}>• {item}</li>
            ))}
          </ul>
        </section>

        {/* Steps */}
        <section className="bg-[#242021] border border-gray-700 p-6 space-y-4">
          <h2 className="text-xl font-bold text-[#ffd17a]">{text.stepsTitle}</h2>
          <div className="grid md:grid-cols-4 gap-4 text-sm">
            {text.steps.map(([title, desc], i) => (
              <div key={i} className="border border-gray-700 p-4">
                <p className="text-[#ffd17a] text-xs font-semibold">{title}</p>
                <p className="mt-2 font-medium text-white">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Who it's for */}
        <section className="bg-[#242021] border border-gray-700 p-6 space-y-4">
          <h2 className="text-xl font-bold text-[#ffd17a]">{text.whoTitle}</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {text.whoList.map(([title, desc], i) => (
              <div key={i} className="border border-gray-700 p-4 text-sm text-gray-300">
                <p className="font-semibold text-white">{title}</p>
                <p className="text-xs mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-gradient-to-r from-[#ffd17a] to-[#e7c363] p-6 md:p-10 text-black">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold">{text.finalTitle}</h2>
              <p className="text-sm mt-1 text-black/70">{text.finalDesc}</p>
            </div>
            <a
              href={WHATSAPP_LINK}
              className="bg-black text-[#ffd17a] px-8 py-3 font-semibold hover:bg-black/75 transition"
              target="_blank"
            >
              {text.mainCTA}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
};

export default CompanyFormationSaudiPage;
