"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  FileWarning,
  Scale,
  Gavel,
  Clock,
  Phone,
  Mail,
} from "lucide-react";

export default function DisclaimerClient() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const sections = [
    {
      id: "general",
      icon: AlertTriangle,
      en: {
        title: "General Disclaimer",
        paragraphs: [
          "The information provided on this website is for general informational purposes only.",
          "While we strive to keep the information accurate and up to date, Creative Mark 1 makes no warranties of any kind regarding the completeness, reliability, or accuracy of the content.",
        ],
      },
      ar: {
        title: "إخلاء المسؤولية العام",
        paragraphs: [
          "جميع المعلومات الواردة في هذا الموقع مقدمة لأغراض معلوماتية عامة فقط.",
          "نحرص على تقديم معلومات دقيقة ومحدثة، إلا أن Creative Mark 1 لا تقدم أي ضمانات بشأن اكتمال أو دقة أو موثوقية المحتوى.",
        ],
      },
    },
    {
      id: "no-advice",
      icon: Scale,
      en: {
        title: "No Legal or Professional Advice",
        paragraphs: [
          "The content on this website does not constitute legal, financial, or professional advice.",
          "Any action you take upon the information on this website is strictly at your own risk. We strongly recommend consulting qualified professionals before making business or legal decisions.",
        ],
      },
      ar: {
        title: "عدم تقديم استشارات قانونية أو مهنية",
        paragraphs: [
          "المحتوى الموجود على هذا الموقع لا يُعد استشارة قانونية أو مالية أو مهنية.",
          "أي إجراء تتخذه بناءً على المعلومات المقدمة يكون على مسؤوليتك الشخصية، ونوصي بشدة باستشارة مختصين مؤهلين قبل اتخاذ أي قرارات.",
        ],
      },
    },
    {
      id: "services",
      icon: FileWarning,
      en: {
        title: "Service-Related Disclaimer",
        paragraphs: [
          "Our company formation and business services are provided based on information supplied by clients and relevant authorities.",
          "Processing times, approvals, and outcomes may vary depending on government regulations and third-party entities.",
        ],
      },
      ar: {
        title: "إخلاء مسؤولية الخدمات",
        paragraphs: [
          "يتم تقديم خدمات تأسيس الشركات والخدمات التجارية بناءً على المعلومات المقدمة من العملاء والجهات المختصة.",
          "قد تختلف مدة المعالجة ونتائج الموافقات حسب الأنظمة الحكومية والجهات الخارجية.",
        ],
      },
    },
    {
      id: "liability",
      icon: Gavel,
      en: {
        title: "Limitation of Liability",
        paragraphs: [
          "Creative Mark 1 shall not be liable for any losses or damages, including indirect or consequential losses, arising from the use of this website or our services.",
          "We are not responsible for any errors, omissions, or delays caused by third-party authorities or service providers.",
        ],
      },
      ar: {
        title: "تحديد المسؤولية",
        paragraphs: [
          "لا تتحمل Creative Mark 1 أي مسؤولية عن أي خسائر أو أضرار مباشرة أو غير مباشرة ناتجة عن استخدام الموقع أو الخدمات.",
          "كما لا نتحمل المسؤولية عن أي أخطاء أو تأخيرات ناتجة عن جهات خارجية أو سلطات حكومية.",
        ],
      },
    },
    {
      id: "external-links",
      icon: AlertTriangle,
      en: {
        title: "External Links Disclaimer",
        paragraphs: [
          "This website may contain links to external websites that are not provided or maintained by us.",
          "We do not guarantee the accuracy or reliability of information on third-party websites.",
        ],
      },
      ar: {
        title: "إخلاء مسؤولية الروابط الخارجية",
        paragraphs: [
          "قد يحتوي هذا الموقع على روابط لمواقع خارجية لا يتم تشغيلها أو إدارتها من قبلنا.",
          "لا نضمن دقة أو موثوقية المعلومات الموجودة في مواقع الجهات الخارجية.",
        ],
      },
    },
  ];

  return (
    <div className="bg-[#1a1a1a] text-white" dir={isArabic ? "rtl" : "ltr"}>
      {/* Hero */}
      <section
        className="relative py-32 md:py-48 bg-cover bg-center px-6"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523952578875-e6bb18b26645')",
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
            {isArabic ? "إخلاء المسؤولية" : "Disclaimer"}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {isArabic
              ? "يرجى قراءة هذا الإخلاء بعناية قبل استخدام الموقع."
              : "Please read this disclaimer carefully before using our website."}
          </p>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-center">
        <p className="text-md text-gray-400 flex justify-center items-center gap-2">
          <Clock size={18} />
          {isArabic ? "آخر تحديث" : "Last Updated"}:
          <span className="font-bold text-[#ffd17a]"> October 25, 2025</span>
        </p>
      </section>

      {/* Sections */}
      <section className="px-6 max-w-7xl mx-auto space-y-10 pb-20">
        {sections.map((item) => {
          const Icon = item.icon;
          const content = isArabic ? item.ar : item.en;
          return (
            <div
              key={item.id}
              className="p-10 bg-[#2a2a2a] border border-[#ffd17a]/30"
            >
              <div className="flex items-center gap-4 mb-6">
                <Icon size={36} className="text-[#ffd17a]" />
                <h2 className="text-3xl font-bold">{content.title}</h2>
              </div>
              {content.paragraphs.map((text, i) => (
                <p
                  key={i}
                  className="text-lg text-gray-300 mb-4 leading-relaxed"
                >
                  {text}
                </p>
              ))}
            </div>
          );
        })}
      </section>

      {/* Contact */}
      <section className="px-6 py-16 bg-[#242021] text-center">
        <h2 className="text-4xl font-bold text-[#ffd17a] mb-4">
          {isArabic ? "هل لديك استفسار؟" : "Have Questions?"}
        </h2>
        <p className="text-gray-300 mb-10">
          {isArabic
            ? "يمكنك التواصل معنا لأي استفسارات متعلقة بإخلاء المسؤولية."
            : "Feel free to contact us if you have questions regarding this disclaimer."}
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="tel:+966539683334"
            className="flex items-center gap-3 px-6 py-3 border border-[#ffd17a]/50 hover:bg-[#ffd17a]/10"
          >
            <Phone size={22} className="text-[#ffd17a]" />
            +966 539 683334
          </a>
          <a
            href="mailto:info@creativemark1.com"
            className="flex items-center gap-3 px-6 py-3 border border-[#ffd17a]/50 hover:bg-[#ffd17a]/10"
          >
            <Mail size={22} className="text-[#ffd17a]" />
            info@creativemark1.com
          </a>
        </div>
      </section>
    </div>
  );
}
