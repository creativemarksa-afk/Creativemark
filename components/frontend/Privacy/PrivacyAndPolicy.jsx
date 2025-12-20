"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  Shield,
  FileText,
  Lock,
  Phone,
  Mail,
  Clock,
  Target,
  Cookie,
  Megaphone,
  UserCheck,
} from "lucide-react";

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
          "We collect personal information that you voluntarily provide to us such as your name, email address, phone number, and other submitted details.",
          "We also automatically collect certain non-personal information including IP address, browser type, device information, pages visited, and time spent on our website.",
        ],
      },
      ar: {
        title: "المعلومات التي نجمعها",
        paragraphs: [
          "نقوم بجمع المعلومات الشخصية التي تقدمها لنا طوعًا مثل الاسم، البريد الإلكتروني، رقم الهاتف، وأي تفاصيل أخرى.",
          "كما نقوم بجمع بعض المعلومات غير الشخصية تلقائيًا مثل عنوان IP، نوع المتصفح، نوع الجهاز، الصفحات التي تمت زيارتها ومدة التصفح.",
        ],
      },
    },
    {
      id: "cookies",
      icon: Cookie,
      en: {
        title: "Cookies and Tracking Technologies",
        paragraphs: [
          "We use cookies and similar tracking technologies to store user preferences and enhance browsing experience.",
          "You can choose to disable cookies through your browser settings at any time.",
        ],
      },
      ar: {
        title: "ملفات تعريف الارتباط وتقنيات التتبع",
        paragraphs: [
          "نستخدم ملفات تعريف الارتباط وتقنيات مشابهة لحفظ تفضيلات المستخدم وتحسين تجربة التصفح.",
          "يمكنك تعطيل ملفات تعريف الارتباط من خلال إعدادات المتصفح في أي وقت.",
        ],
      },
    },
    {
      id: "usage",
      icon: Lock,
      en: {
        title: "How We Use Your Information",
        paragraphs: [
          "We use collected information to operate, maintain, and improve our services.",
          "We may contact you regarding inquiries, service updates, offers, or support communications. You may opt out at any time.",
          "We analyze website usage trends to improve performance and user experience.",
        ],
      },
      ar: {
        title: "كيف نستخدم معلوماتك",
        paragraphs: [
          "نستخدم المعلومات التي نجمعها لتشغيل خدماتنا وصيانتها وتحسينها.",
          "قد نتواصل معك بخصوص الاستفسارات أو تحديثات الخدمات أو العروض، ويمكنك إلغاء الاشتراك في أي وقت.",
          "نحلل بيانات الاستخدام لتحسين الأداء وتجربة المستخدم.",
        ],
      },
    },
    {
      id: "adsense",
      icon: Megaphone,
      en: {
        title: "Google AdSense & Third-Party Advertising",
        paragraphs: [
          "We use Google AdSense, a third-party advertising service, to display advertisements on our website.",
          "Google may use cookies such as the DoubleClick cookie to serve ads based on users’ visits to this and other websites.",
          "Users may opt out of personalized advertising by visiting Google’s advertising settings.",
          "We have no control over cookies used by third-party advertisers.",
        ],
      },
      ar: {
        title: "إعلانات Google AdSense والأطراف الثالثة",
        paragraphs: [
          "نستخدم Google AdSense، وهي خدمة إعلانية تابعة لطرف ثالث، لعرض الإعلانات على موقعنا.",
          "قد تستخدم Google ملفات تعريف الارتباط مثل DoubleClick لعرض الإعلانات بناءً على زيارات المستخدم الحالية والسابقة.",
          "يمكن للمستخدمين إيقاف الإعلانات المخصصة من خلال إعدادات إعلانات Google.",
          "لا نملك أي سيطرة على ملفات تعريف الارتباط المستخدمة من قبل المعلنين الخارجيين.",
        ],
      },
    },
    {
      id: "security",
      icon: Shield,
      en: {
        title: "Data Security & Sharing",
        paragraphs: [
          "We take reasonable technical and organizational measures to protect your personal data.",
          "We do not sell, trade, or rent your personal information. Data may only be shared with trusted service providers when required to operate our services.",
        ],
      },
      ar: {
        title: "أمان البيانات ومشاركتها",
        paragraphs: [
          "نتخذ تدابير تقنية وتنظيمية معقولة لحماية بياناتك الشخصية.",
          "لا نقوم ببيع أو تأجير أو المتاجرة بمعلوماتك، وقد تتم مشاركتها فقط مع مزودي خدمات موثوقين عند الضرورة.",
        ],
      },
    },
    {
      id: "rights",
      icon: Target,
      en: {
        title: "Your Rights & Choices",
        paragraphs: [
          "You have the right to request access, correction, or deletion of your personal data.",
          "You may opt out of marketing communications and disable cookies through your browser settings.",
        ],
      },
      ar: {
        title: "حقوقك واختياراتك",
        paragraphs: [
          "يحق لك طلب الوصول إلى بياناتك الشخصية أو تصحيحها أو حذفها.",
          "يمكنك إلغاء الاشتراك في الرسائل التسويقية وتعطيل ملفات تعريف الارتباط من إعدادات المتصفح.",
        ],
      },
    },
    {
      id: "children",
      icon: UserCheck,
      en: {
        title: "Children’s Information",
        paragraphs: [
          "We do not knowingly collect any personal information from children under the age of 13.",
          "If you believe that your child has provided personal data on our website, please contact us immediately.",
        ],
      },
      ar: {
        title: "معلومات الأطفال",
        paragraphs: [
          "نحن لا نجمع عن قصد أي معلومات شخصية من الأطفال دون سن 13 عامًا.",
          "إذا كنت تعتقد أن طفلك قد قدم بيانات شخصية على موقعنا، يرجى التواصل معنا فورًا.",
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
            "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40')",
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
            {isArabic ? "سياسة الخصوصية" : "Privacy Policy"}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {isArabic
              ? "خصوصيتك تهمنا — تعرف على كيفية حماية بياناتك."
              : "Your privacy matters — learn how we protect your data."}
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

      {/* Content Sections */}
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
          {isArabic ? "هل لديك أسئلة؟" : "Questions About Privacy?"}
        </h2>
        <p className="text-gray-300 mb-10">
          {isArabic
            ? "لا تتردد في التواصل معنا لأي استفسار."
            : "We are always available to assist you."}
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
