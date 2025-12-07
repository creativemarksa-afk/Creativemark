"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const CTASection = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const title = isArabic ? "دعنا نساعدك في تأسيس شركتك" : "Let’s Help You Build Your Business";
  const subtitle = isArabic
    ? "نحن هنا لندعمك في تأسيس شركتك وإطلاق مشروعك بثقة واحترافية، من تسجيل الشركة إلى تطوير علامتك التجارية."
    : "We support you in forming your company and launching your business professionally — from registration to brand development.";

  return (
    <section className="py-24 px-6">
      <div
        className="w-full max-w-7xl mx-auto text-center p-12 md:p-24 border border-gray-700"
        dir={isArabic ? "rtl" : "ltr"}
      >
        <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
          {title}
        </h2>

        <p className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto mb-10">
          {subtitle}
        </p>

        <Link
          href={isArabic ? "/ar/contact" : "/en/contact"}
          className="px-8 py-4 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-white hover:text-black"
        >
          {isArabic ? "تواصل معنا" : "Contact Us"}
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
