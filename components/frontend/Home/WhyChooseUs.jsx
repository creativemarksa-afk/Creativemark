"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  Clock,
  CheckCircle,
  Briefcase,
  Globe,
  Landmark,
  MessageSquare,
} from "lucide-react";

const WhyChooseUsSection = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const isRTL = isArabic;

  const benefits = [
    {
      icon: Clock,
      title: isArabic ? "سجل تجاري خلال 15 يوم" : "Commercial Registration in 15 Days",
      description: isArabic
        ? "إتمام إجراءات تأسيس الشركات بسرعة وكفاءة."
        : "We complete formation procedures with speed and efficiency.",
    },
    {
      icon: CheckCircle,
      title: isArabic
        ? "التوافق القانوني الرسمي"
        : "Full Legal Compliance (MOCI & ZATCA)",
      description: isArabic
        ? "ضمان امتثال شركتك لجميع المتطلبات القانونية السعودية."
        : "Ensuring your business meets all Saudi legal requirements.",
    },
    {
      icon: Briefcase,
      title: isArabic ? "خبراء قطاع الأعمال" : "Business Sector Experts",
      description: isArabic
        ? "فريق متخصص يمتلك خبرة طويلة في بيئة الأعمال السعودية."
        : "Professional consultants with deep regional market expertise.",
    },
    {
      icon: Globe,
      title: isArabic ? "دعم دولي للمستثمرين" : "Global Investor Support",
      description: isArabic
        ? "مساعدة كاملة للمستثمرين من جميع أنحاء العالم."
        : "Full support for investors from anywhere in the world.",
    },
    {
      icon: Landmark,
      title: isArabic ? "مقرات رسمية بالرياض" : "Official Offices in Riyadh",
      description: isArabic
        ? "نوفر لكم حضورًا فاعلًا ودعمًا مستمرًا داخل المملكة."
        : "Providing true presence and continuous local support.",
    },
    {
      icon: MessageSquare,
      title: isArabic ? "دعم عربي / إنجليزي" : "Arabic & English Support",
      description: isArabic
        ? "سهولة تواصل تامة لجميع الجنسيات."
        : "Smooth communication for all nationalities.",
    },
  ];

  return (
    <section
      className="relative w-full py-28 px-6 bg-[#121212] text-white"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <div className={`mb-20 text-center`}>
          <span className="text-[#ffd17a] text-sm font-light tracking-wide">
            {isArabic ? "لماذا نحن؟" : "WHY CHOOSE US"}
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold mt-3">
            {isArabic ? "ثقة تضمن نجاحك" : "Confidence That Drives Success"}
            <span className="text-[#ffd17a]">.</span>
          </h2>
          <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
            {isArabic
              ? "خدمات احترافية تجعل تأسيس أعمالك أسهل وأسرع."
              : "Professional services that make establishing your business easier and faster."}
          </p>
        </div>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {benefits.map((item, index) => {
            const IconComp = item.icon;

            return (
              <div
                key={index}
                className="group relative p-7 bg-[#171717] border border-gray-800 
                transition-all duration-500 hover:shadow-2xl hover:shadow-black/40 hover:border-[#ffd17a]"
              >
                {/* Gold Glow Line on Top */}
                <div
                  className={`absolute top-0 h-1 bg-[#ffd17a] w-0 group-hover:w-full 
                  transition-all duration-500 ease-out ${
                    isRTL ? "right-0" : "left-0"
                  }`}
                />

                {/* Icon */}
                <div className="flex justify-center md:justify-start">
                  <div className="p-3 bg-[#222] rounded-xl border border-gray-700 group-hover:border-[#ffd17a] transition">
                    <IconComp size={34} className="text-[#ffd17a]" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="mt-6 text-xl font-bold group-hover:text-[#ffd17a] transition">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
