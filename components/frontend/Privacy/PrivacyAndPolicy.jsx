"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Shield, FileText, Lock, Phone, Mail, Clock, Target, List } from "lucide-react";

export default function PrivacyPolicyClient() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const sections = [
    {
      id: "info",
      icon: FileText,
      en: {
        title: "Information We Collect",
        paragraphs: [
          "We collect information you directly provide to us such as name, email, phone number, and other submitted details.",
          "We also automatically collect certain information such as IP address, pages visited, device type, and browser.",
          "We use cookies and similar tracking technologies to improve user experience.",
        ],
      },
      ar: {
        title: "المعلومات التي نجمعها",
        paragraphs: [
          "نقوم بجمع المعلومات التي تقدمها مباشرة لنا مثل الاسم، البريد الإلكتروني، رقم الهاتف، وأي تفاصيل أخرى تقوم بتقديمها.",
          "كما نقوم بجمع بعض المعلومات تلقائيًا مثل عنوان IP، الصفحات التي قمت بزيارتها، نوع الجهاز والمتصفح.",
          "نستخدم ملفات تعريف الارتباط وتقنيات التتبع لتحسين تجربة المستخدم.",
        ],
      },
    },
    {
      id: "usage",
      icon: Lock,
      en: {
        title: "How We Use Information",
        paragraphs: [
          "We use your information to operate and improve our services.",
          "We may contact you about updates, offers, and support — you may opt-out anytime.",
          "We analyze platform usage for performance improvements.",
        ],
      },
      ar: {
        title: "كيف نستخدم المعلومات",
        paragraphs: [
          "نستخدم معلوماتك لتشغيل خدماتنا وتحسينها.",
          "قد نتواصل معك بخصوص تحديثات أو عروض — ويمكنك إلغاء الاشتراك في أي وقت.",
          "نقوم بتحليل أداء المنصة لتحسين الجودة والكفاءة.",
        ],
      },
    },
    {
      id: "security",
      icon: Shield,
      en: {
        title: "Data Security & Sharing",
        paragraphs: [
          "We take reasonable measures to protect your personal data.",
          "We do not sell or trade your information — we only share it with trusted partners when necessary.",
        ],
      },
      ar: {
        title: "أمان البيانات ومشاركتها",
        paragraphs: [
          "نتخذ التدابير اللازمة لحماية بياناتك الشخصية.",
          "لا نقوم ببيع أو مشاركة معلوماتك إلا مع جهات موثوقة وعند الضرورة.",
        ],
      },
    },
    {
      id: "rights",
      icon: Target,
      en: {
        title: "Your Rights & Choices",
        paragraphs: [
          "You may request access, update, or deletion of your personal data.",
          "You can also opt-out of marketing emails and disable cookies at any time.",
        ],
      },
      ar: {
        title: "حقوقك واختياراتك",
        paragraphs: [
          "يمكنك طلب الوصول إلى بياناتك أو تحديثها أو حذفها.",
          "يمكنك أيضًا إيقاف رسائل التسويق وتعطيل ملفات الارتباط في أي وقت.",
        ],
      },
    },
  ];

  return (
    <div className="bg-[#1a1a1a] text-white" dir={isArabic ? "rtl" : "ltr"}>

      {/* Hero */}
      <section
        className="relative py-32 md:py-48 bg-cover bg-center px-6"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40')` }}
      >
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
            {isArabic ? "سياسة الخصوصية" : "Privacy Policy"}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {isArabic
              ? "خصوصيتك هي أولويتنا — تعرف على كيفية حماية بياناتك."
              : "Your privacy matters — learn how we protect your data."}
          </p>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-center">
        <p className="text-md text-gray-400 flex justify-center items-center gap-2">
          <Clock size={18} />
          {isArabic ? "آخر تحديث" : "Last Updated"}:
          <span className="font-bold text-[#ffd17a]">
            October 25, 2025
          </span>
        </p>
      </section>

      {/* Sections */}
      <section className="px-6 max-w-7xl mx-auto space-y-10 pb-20">
        {sections.map((item) => {
          const Icon = item.icon;
          const content = isArabic ? item.ar : item.en;
          return (
            <div key={item.id} className="p-10 bg-[#2a2a2a] border border-[#ffd17a]/30">
              <div className="flex items-center gap-4 mb-6">
                <Icon size={38} className="text-[#ffd17a]" />
                <h2 className="text-3xl font-bold">{content.title}</h2>
              </div>
              {content.paragraphs.map((text, i) => (
                <p key={i} className="text-lg text-gray-300 mb-4 leading-relaxed">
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
          {isArabic ? "أسئلة حول الخصوصية؟" : "Questions About Privacy?"}
        </h2>
        <p className="text-gray-300 mb-10">
          {isArabic
            ? "يسعدنا أن نتواصل معك إذا كانت لديك أي استفسارات."
            : "We are here to help if you have any concerns."}
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <a href="tel:+966539683334" className="text-white flex gap-3 items-center px-6 py-3 border border-[#ffd17a]/50 hover:bg-[#ffd17a]/10">
            <Phone size={22} className="text-[#ffd17a]" />
            +966 539 683334
          </a>
          <a href="mailto:info@creativemark1.com" className="text-white flex gap-3 items-center px-6 py-3 border border-[#ffd17a]/50 hover:bg-[#ffd17a]/10">
            <Mail size={22} className="text-[#ffd17a]" />
            info@creativemark1.com
          </a>
        </div>
      </section>
    </div>
  );
}
