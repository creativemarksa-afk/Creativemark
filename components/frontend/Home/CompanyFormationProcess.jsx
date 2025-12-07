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

const steps = [
  {
    no: "01",
    ar: {
      title: "الاستشارة والتحديد",
      desc: "نناقش فكرتك ونساعدك في اختيار النشاط المناسب وفق الأنظمة.",
    },
    en: {
      title: "Consultation",
      desc: "We discuss your idea and select the right activity per Saudi laws.",
    },
    icon: PhoneCall,
  },
  {
    no: "02",
    ar: {
      title: "حجز الاسم التجاري",
      desc: "اختيار اسم فريد وتسجيله رسميًا لحماية هويتك.",
    },
    en: {
      title: "Name Reservation",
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
      title: "Approvals",
      desc: "Obtaining all necessary government approvals for your activity.",
    },
    icon: ShieldCheck,
  },
  {
    no: "04",
    ar: {
      title: "السجل التجاري",
      desc: "إصدار السجل التجاري رسميًا والبدء قانونيًا.",
    },
    en: {
      title: "CR Issuance",
      desc: "Officially issuing your Commercial Registration to operate.",
    },
    icon: FileText,
  },
  {
    no: "05",
    ar: {
      title: "المقر والبنك",
      desc: "توفير عنوان رسمي والمساعدة في فتح حساب بنكي.",
    },
    en: {
      title: "Office & Bank",
      desc: "Providing a legal address and assisting with bank account setup.",
    },
    icon: Building2,
  },
  {
    no: "06",
    ar: {
      title: "ضريبة القيمة المضافة",
      desc: "التسجيل الضريبي لضمان الامتثال المالي الكامل.",
    },
    en: {
      title: "VAT Registration",
      desc: "Completing tax registration for full financial compliance.",
    },
    icon: BadgeCheck,
  },
];

export default function CompanyFormationProcess() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  return (
    <section
      className="w-full py-24 px-4 md:px-8 bg-[#171717] text-white overflow-hidden"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-24 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            {isArabic ? "رحلة تأسيس شركتك" : "Formation Journey"}
            <span className="text-[#ffd17a]">.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base font-light">
            {isArabic
              ? "خطوات مدروسة وسلسة لضمان انطلاقة قوية لأعمالك في المملكة."
              : "A streamlined, step-by-step process to ensure a strong business launch in the Kingdom."}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-4">
          
          {/* Desktop Connecting Line (Hidden on Mobile) */}
          <div className="hidden lg:block absolute top-[2.5rem] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#ffd17a]/50 to-transparent z-0" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            const content = isArabic ? step.ar : step.en;

            return (
              <div
                key={i}
                className="group relative flex flex-col items-center text-center"
              >
                {/* Mobile Connecting Line (Vertical) */}
                {i !== steps.length - 1 && (
                  <div className="absolute top-12 bottom-[-3rem] w-[1px] bg-[#333] lg:hidden z-0" />
                )}

                {/* Number / Icon Bubble */}
                <div className="relative z-10 w-20 h-20 mb-6 flex items-center justify-center rounded-full bg-[#171717] border border-[#333] group-hover:border-[#ffd17a] transition-all duration-500 ease-out">
                  
                  {/* Inner Fill Effect */}
                  <div className="absolute inset-2 rounded-full bg-[#1e1e1e] group-hover:bg-[#ffd17a] transition-colors duration-500" />
                  
                  {/* Icon */}
                  <Icon 
                    size={28} 
                    strokeWidth={1.5}
                    className="relative z-20 text-[#ffd17a] group-hover:text-[#171717] transition-colors duration-500" 
                  />

                  {/* Tiny Step Number Badge */}
                  <div className="absolute -top-2 bg-[#171717] px-2 py-0.5 rounded border border-[#333] group-hover:border-[#ffd17a] transition-colors duration-500">
                    <span className="text-[10px] font-mono text-[#ffd17a]">{step.no}</span>
                  </div>
                </div>

                {/* Content Container */}
                <div className="px-2 transition-transform duration-500 group-hover:-translate-y-1">
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#ffd17a] transition-colors duration-300">
                    {content.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">
                    {content.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}