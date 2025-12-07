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
      title: isArabic ? "15 يوم عمل" : "15-Day Turnaround",
      subtitle: isArabic ? "سجل تجاري فوري" : "Fast Commercial Registration",
      description: isArabic
        ? "نلتزم بالوقت. إجراءات تأسيس سريعة ودقيقة تضمن انطلاقتك في الموعد المحدد."
        : "We value time. Rapid and precise formation procedures ensuring you launch on schedule.",
    },
    {
      icon: CheckCircle,
      title: isArabic ? "امتثال 100%" : "100% Compliance",
      subtitle: isArabic ? "وزارة التجارة والزكاة" : "MOCI & ZATCA Approved",
      description: isArabic
        ? "لا مخاطرة. نضمن مطابقة شركتك لكافة اللوائح والأنظمة السعودية المستحدثة."
        : "No risks. We ensure your company strictly adheres to all updated Saudi regulations.",
    },
    {
      icon: Briefcase,
      title: isArabic ? "خبرة محلية" : "Local Expertise",
      subtitle: isArabic ? "فريق استشاري متخصص" : "Specialized Consultants",
      description: isArabic
        ? "فريقنا يعرف السوق السعودي جيدًا، مما يجنبك العوائق البيروقراطية الشائعة."
        : "Our team knows the Saudi market inside out, helping you avoid common bureaucratic hurdles.",
    },
    {
      icon: Globe,
      title: isArabic ? "مستثمر عالمي" : "Global Investors",
      subtitle: isArabic ? "نخدم 30+ دولة" : "Serving 30+ Countries",
      description: isArabic
        ? "سواء كنت في الرياض أو لندن، ندير المعاملات بالنيابة عنك وعن شركائك."
        : "Whether you are in Riyadh or London, we manage transactions on behalf of you and your partners.",
    },
    {
      icon: Landmark,
      title: isArabic ? "تواجد حقيقي" : "Physical Presence",
      subtitle: isArabic ? "مكاتبنا في الرياض" : "Riyadh HQ",
      description: isArabic
        ? "لسنا مجرد موقع إلكتروني. يمكنك زيارة مكاتبنا والحصول على استشارات وجهًا لوجه."
        : "We aren't just a website. Visit our HQ for face-to-face consultations and support.",
    },
    {
      icon: MessageSquare,
      title: isArabic ? "تواصل سلس" : "Smooth Comms",
      subtitle: isArabic ? "عربي & English" : "Arabic & English",
      description: isArabic
        ? "مدراء حسابات يتحدثون لغتك ويفهمون متطلباتك بوضوح تام على مدار الساعة."
        : "Account managers who speak your language and understand your requirements 24/7.",
    },
  ];

  return (
    <section
      className="relative w-full py-32 px-4 md:px-8 bg-[#121212] text-white overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Background Typographic Decor (Subtle Depth) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none select-none opacity-[0.03]">
        <h1 className={`text-[15vw] font-black text-white leading-none ${isRTL ? "text-right pl-10" : "text-left pr-10"}`}>
          {isArabic ? "ثقــة" : "TRUST"}
        </h1>
      </div>

      <div className="relative max-w-[1400px] mx-auto z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8 border-b border-[#333] pb-10">
          <div className="max-w-2xl">
            <span className="block text-[#ffd17a] text-xs font-bold tracking-[0.2em] uppercase mb-4">
              {isArabic ? "لماذا تختارنا؟" : "Why Choose Us?"}
            </span>
            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              {isArabic ? "شراكة تتجاوز" : "Partnership Beyond"} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#666]">
                {isArabic ? "مجرد تأسيس." : "Just Formation."}
              </span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              {isArabic
                ? "نحن لا نبيع الخدمات الورقية فقط؛ نحن نصمم البنية التحتية القانونية لنجاحك التجاري في المملكة العربية السعودية."
                : "We don't just sell paperwork; we architect the legal infrastructure for your commercial success in Saudi Arabia."}
            </p>
          </div>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((item, index) => {
            const IconComp = item.icon;
            // Pad number with zero (01, 02, etc)
            const number = (index + 1).toString().padStart(2, '0');

            return (
              <div
                key={index}
                className="group relative p-8 bg-[#171717] border border-[#262626] hover:border-[#ffd17a]/50 transition-all duration-500 ease-out hover:-translate-y-2"
              >
                {/* Hover Background Fill */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1e1e1e] to-[#171717] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content Wrapper */}
                <div className="relative z-10">
                  
                  {/* Top Row: Icon & Number */}
                  <div className="flex justify-between items-start mb-8">
                    <div className="p-3 bg-[#222] rounded-lg text-[#ffd17a] group-hover:bg-[#ffd17a] group-hover:text-black transition-colors duration-300">
                      <IconComp size={28} strokeWidth={1.5} />
                    </div>
                    <span className="text-5xl font-bold text-[#222] group-hover:text-[#2a2a2a] transition-colors duration-300 select-none">
                      {number}
                    </span>
                  </div>

                  {/* Text Content */}
                  <div className="space-y-3">
                    <h4 className="text-[#ffd17a] text-xs font-semibold tracking-wider uppercase opacity-80">
                      {item.subtitle}
                    </h4>
                    <h3 className="text-2xl font-bold text-white group-hover:text-[#ffd17a] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed border-t border-[#333] pt-4 mt-4 group-hover:border-[#444] transition-colors">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;