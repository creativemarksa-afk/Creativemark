// src/components/CTASection.js
"use client";

import Link from 'next/link';
import React from 'react';
import { useTranslation } from 'react-i18next';

const CTASection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-24 px-6">
      <div className="w-full max-w-7xl mx-auto text-center p-12 md:p-24 border border-gray-700">
        <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
          {t("cta-title")}
        </h2>
        <p className="text-base md:text-lg text-gray-400 max-w-3xl mx-auto mb-10">
          {t("cta-subtitle")}
        </p>
        <Link href='/contact' className="px-8 py-4 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-white hover:text-black">
          {t("get-in-touch-button")}
        </Link>
      </div>
    </section>
  );
};

export default CTASection;