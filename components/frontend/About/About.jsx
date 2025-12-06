"use client";

import React, { useState } from "react";
import { TrendingUp, Users, Target } from "lucide-react";
import { usePathname } from "next/navigation";
import CTASection from "../../../components/ui/CTASection";

const About = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const dir = isArabic ? "rtl" : "ltr";

  const vmpData = [
    {
      id: "vision",
      title: isArabic ? "رؤيتنا" : "Our Vision",
      description: isArabic
        ? "نمت كرييتيف مارك مع السوق المتغير باستمرار، ووسعنا فريقنا من الخبراء لنقدم مجموعة كاملة من الخدمات في ريادة الأعمال وتأسيس الشركات والاستثمار الأجنبي. نحن نؤمن بأن ريادة الأعمال قوة هائلة للتغيير، وملتزمون بدعم عملائنا لتحقيق نجاح طويل المدى من خلال الأدوات والموارد والدعم الصحيح."
        : "Creative Mark has grown with the ever-changing market, expanding our team of experts to offer a full range of services in entrepreneurship, company formation, and foreign investment. We believe entrepreneurship is a powerful force for change, and we are committed to helping our clients achieve long-term success.",
      icon: TrendingUp,
    },
    {
      id: "mission",
      title: isArabic ? "مهمتنا" : "Our Mission",
      description: isArabic
        ? "في كرييتيف مارك، ندعم رواد الأعمال بفهم أهدافهم وتحدياتهم. نساعد الشركات على التأسيس والنمو والازدهار في سوق متغير باستمرار. من الفكرة إلى إطلاق العلامة التجارية، نقدم استراتيجيات إبداعية وعملية للنجاح طويل المدى."
        : "At Creative Mark, we support entrepreneurs by understanding their goals and challenges. We help businesses take shape, grow, and thrive in a changing market. From idea to brand launch, we provide creative, practical strategies for long-term success.",
      icon: Users,
    },
    {
      id: "promise",
      title: isArabic ? "وعدنا" : "Our Promise",
      description: isArabic
        ? "نقدم حلولاً مخصصة وعملية تساعد عملاءنا على تحويل الأفكار إلى شركات مزدهرة. نعمل عن قرب مع رواد الأعمال لضمان أن تكون كل استراتيجية قابلة للتنفيذ ومبنية على النتائج."
        : "We provide tailored, practical solutions that help entrepreneurs turn ideas into thriving businesses. Every strategy is backed by real execution — from concept to launch — ensuring long-term success.",
      icon: Target,
    },
  ];

  return (
    <div className="bg-[#1a1a1a] text-white" dir={dir}>
      {/* Hero Section */}
      <section
        className="relative w-full py-32 md:py-48 px-6 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
            {isArabic ? "من نحن" : "About Us"}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {isArabic
              ? "نُمكّن رواد الأعمال لتحويل الأفكار إلى واقع مزدهر."
              : "Empowering entrepreneurs to turn ideas into thriving realities."}
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="relative w-full py-20 px-6 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-10 bg-[#ffd17a] bg-clip-text text-transparent">
            {isArabic ? "من نحن" : "Who We Are"}
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6">
            {isArabic
              ? "كرييتيف مارك هي شركة بخبرة تزيد عن 7 سنوات تأسست بهدف دعم رواد الأعمال من خلال تقديم حلول متكاملة لتأسيس الشركات وتطوير العلامات التجارية ونمو الأعمال."
              : "Creative Mark is a company with over 7 years of experience, founded with one goal: to empower entrepreneurs with complete solutions for company formation, brand development, and business growth."}
          </p>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            {isArabic
              ? "ولدت فكرتنا من التحديات التي واجهها مؤسسو الشركة عند بدأ مشاريعهم الخاصة — لذلك نحن موجودون لنمنح رواد الأعمال الدعم التقني والإبداعي للتميز في سوق تنافسي."
              : "The company was founded from the real challenges the founders faced when starting their own businesses — which is why we exist to support entrepreneurs technically and creatively to stand out in a competitive market."}
          </p>
        </div>
      </section>

      {/* Vision – Mission – Promise */}
      <section className="relative w-full py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {vmpData.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative p-10 bg-[#242021] border border-white/10 rounded-xl shadow-xl hover:scale-105 transition-all duration-500"
              >
                <Icon size={50} className="text-[#ffd17a] mb-6" />
                <h3 className="text-3xl font-bold mb-4 text-[#ffd17a]">
                  {item.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <div className="my-10">
        <CTASection
          title={
            isArabic
              ? "جاهز للارتقاء بعملك؟"
              : "Ready to Elevate Your Business?"
          }
          buttonText={isArabic ? "تواصل معنا" : "Get in Touch"}
        />
      </div>
    </div>
  );
};

export default About;
