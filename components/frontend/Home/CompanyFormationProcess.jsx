"use client";

import { usePathname } from "next/navigation";
import {
  PhoneCall,
  FileCheck,
  Building2,
  ShieldCheck,
  FileText,
  BadgeCheck,
} from "lucide-react";

// Updated Steps with unique short descriptions
const steps = [
  {
    no: "01",
    ar: {
      title: "الاستشارة وتحديد النشاط التجاري",
      desc: "نناقش فكرتك ونساعدك في اختيار النشاط المناسب وفق الأنظمة السعودية.",
    },
    en: {
      title: "Consultation & Business Activity Selection",
      desc: "We help you select the right activity aligned with Saudi business laws.",
    },
    icon: PhoneCall,
  },
  {
    no: "02",
    ar: {
      title: "حجز الاسم التجاري",
      desc: "اختيار اسم فريد وتسجيله رسميًا لحماية هوية العلامة التجارية.",
    },
    en: {
      title: "Trade Name Reservation",
      desc: "Selecting a unique business name and securing it legally.",
    },
    icon: FileCheck,
  },
  {
    no: "03",
    ar: {
      title: "التراخيص والموافقات",
      desc: "إتمام جميع المتطلبات الحكومية حسب نوع النشاط.",
    },
    en: {
      title: "Licensing & Approvals",
      desc: "We obtain the needed approvals based on your business activity.",
    },
    icon: ShieldCheck,
  },
  {
    no: "04",
    ar: {
      title: "إصدار السجل التجاري",
      desc: "إصدار السجل التجاري رسميًا والبدء قانونيًا.",
    },
    en: {
      title: "Commercial Registration (CR)",
      desc: "We issue your CR so you can legally operate in Saudi Arabia.",
    },
    icon: FileText,
  },
  {
    no: "05",
    ar: {
      title: "المقر والحساب البنكي",
      desc: "نوفر لك عنوانًا تجاريًا رسميًا ونساعدك بفتح حساب بنكي.",
    },
    en: {
      title: "Office Address & Bank Account",
      desc: "We provide a legal business address and assist with banking setup.",
    },
    icon: Building2,
  },
  {
    no: "06",
    ar: {
      title: "تسجيل ضريبة القيمة المضافة",
      desc: "إكمال التسجيل الضريبي لضمان الامتثال للنظام المالي.",
    },
    en: {
      title: "VAT Registration",
      desc: "We complete tax registration to ensure regulatory compliance.",
    },
    icon: BadgeCheck,
  },
];

export default function CompanyFormationProcess() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  return (
    <section
      className="w-full py-32 px-6 bg-[#171717] text-white"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h2 className="text-4xl md:text-6xl font-extrabold text-center mb-20">
          {isArabic ? "خطوات تأسيس شركتك" : "Your Company Formation Journey"}
          <span className="text-[#ffd17a]">.</span>
        </h2>

        {/* Timeline */}
        <div className="relative flex flex-col md:flex-row md:justify-between gap-16 md:gap-6">

          {/* Gold Line */}
          <div className="hidden md:block absolute left-0 right-0 top-7 h-[3px] bg-[#b59752]/40" />

          {/* Steps */}
          {steps.map((step, i) => {
            const Icon = step.icon;
            const content = isArabic ? step.ar : step.en;

            return (
              <div
                key={i}
                className="relative text-center md:text-left flex flex-col items-center md:items-start transition-transform duration-300 hover:scale-105"
              >
                {/* Number Bubble */}
                <div className="w-16 h-16 rounded-full bg-[#ffd17a] text-black font-extrabold text-xl grid place-items-center z-10 mb-4 shadow-lg">
                  {step.no}
                </div>

                {/* Icon */}
                <div className="p-3 bg-[#1e1e1e] rounded-xl border border-gray-700 mb-4">
                  <Icon size={28} className="text-[#ffd17a]" />
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold mb-2 text-white">
                  {content.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-400 max-w-[230px] leading-relaxed">
                  {content.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
