"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  FileText,
  ShieldCheck,
  Scale,
  AlertTriangle,
  Gavel,
  Clock,
  Phone,
  Mail,
} from "lucide-react";

export default function TermsAndCondition() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const sections = [
    {
      id: "acceptance",
      icon: ShieldCheck,
      en: {
        title: "Acceptance of Terms",
        paragraphs: [
          "By accessing and using this website, you accept and agree to be bound by these Terms and Conditions.",
          "If you do not agree with any part of these terms, you must not use our website or services.",
        ],
      },
      ar: {
        title: "قبول الشروط",
        paragraphs: [
          "من خلال الوصول إلى هذا الموقع واستخدامه، فإنك توافق على الالتزام بهذه الشروط والأحكام.",
          "إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام الموقع أو الخدمات.",
        ],
      },
    },
    {
      id: "services",
      icon: FileText,
      en: {
        title: "Services Information",
        paragraphs: [
          "Creative Mark 1 provides company formation and business-related informational services.",
          "All information provided on this website is for general guidance purposes only and may be subject to change.",
        ],
      },
      ar: {
        title: "معلومات الخدمات",
        paragraphs: [
          "تقدم Creative Mark 1 خدمات متعلقة بتأسيس الشركات والمعلومات التجارية.",
          "جميع المعلومات الواردة في هذا الموقع هي لأغراض إرشادية عامة فقط وقد تكون قابلة للتغيير.",
        ],
      },
    },
    {
      id: "no-advice",
      icon: AlertTriangle,
      en: {
        title: "No Legal or Professional Advice",
        paragraphs: [
          "The content on this website does not constitute legal, financial, or professional advice.",
          "You should consult qualified professionals before making any business or legal decisions.",
        ],
      },
      ar: {
        title: "عدم تقديم استشارات قانونية",
        paragraphs: [
          "المحتوى الموجود على هذا الموقع لا يُعد استشارة قانونية أو مالية أو مهنية.",
          "يجب عليك استشارة مختصين مؤهلين قبل اتخاذ أي قرارات قانونية أو تجارية.",
        ],
      },
    },
    {
      id: "user-responsibility",
      icon: Scale,
      en: {
        title: "User Responsibilities",
        paragraphs: [
          "You agree to use this website only for lawful purposes and in a manner that does not infringe on the rights of others.",
          "You must not misuse the website, attempt unauthorized access, or distribute harmful content.",
        ],
      },
      ar: {
        title: "مسؤوليات المستخدم",
        paragraphs: [
          "توافق على استخدام الموقع لأغراض قانونية فقط وبطريقة لا تنتهك حقوق الآخرين.",
          "يُحظر إساءة استخدام الموقع أو محاولة الوصول غير المصرح به أو نشر محتوى ضار.",
        ],
      },
    },
    {
      id: "liability",
      icon: Gavel,
      en: {
        title: "Limitation of Liability",
        paragraphs: [
          "Creative Mark 1 shall not be held liable for any direct, indirect, or consequential damages arising from the use of this website.",
          "We do not guarantee the accuracy, completeness, or reliability of the information provided.",
        ],
      },
      ar: {
        title: "تحديد المسؤولية",
        paragraphs: [
          "لا تتحمل Creative Mark 1 أي مسؤولية عن أي أضرار مباشرة أو غير مباشرة ناتجة عن استخدام الموقع.",
          "لا نضمن دقة أو اكتمال أو موثوقية المعلومات المقدمة.",
        ],
      },
    },
    {
      id: "changes",
      icon: Clock,
      en: {
        title: "Changes to Terms",
        paragraphs: [
          "We reserve the right to update or modify these Terms and Conditions at any time without prior notice.",
          "Continued use of the website after changes constitutes acceptance of the updated terms.",
        ],
      },
      ar: {
        title: "التعديلات على الشروط",
        paragraphs: [
          "نحتفظ بالحق في تعديل أو تحديث هذه الشروط والأحكام في أي وقت دون إشعار مسبق.",
          "يُعد استمرارك في استخدام الموقع بعد التعديلات موافقة على الشروط المحدثة.",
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
            "url('https://images.unsplash.com/photo-1521791136064-7986c2920216')",
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
            {isArabic ? "الشروط والأحكام" : "Terms & Conditions"}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {isArabic
              ? "يرجى قراءة هذه الشروط بعناية قبل استخدام الموقع."
              : "Please read these terms carefully before using our website."}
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
          {isArabic ? "هل لديك استفسار؟" : "Need Clarification?"}
        </h2>
        <p className="text-gray-300 mb-10">
          {isArabic
            ? "يسعدنا التواصل معك للإجابة على أي أسئلة."
            : "Feel free to contact us if you have any questions."}
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="tel:+966575270141"
            className="flex items-center gap-3 px-6 py-3 border border-[#ffd17a]/50 hover:bg-[#ffd17a]/10"
          >
            <Phone size={22} className="text-[#ffd17a]" />
            +966 575 270141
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
