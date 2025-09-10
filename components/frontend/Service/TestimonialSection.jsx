// src/components/TestimonialsSection.js
"use client";

import React from 'react';
import { useTranslation } from 'react-i18next';
import { Quote } from 'lucide-react';

const testimonialsData = [
  {
    quoteKey: 'testimonial-1-quote',
    authorKey: 'testimonial-1-author',
    companyKey: 'testimonial-1-company'
  },
  {
    quoteKey: 'testimonial-2-quote',
    authorKey: 'testimonial-2-author',
    companyKey: 'testimonial-2-company'
  },
  {
    quoteKey: 'testimonial-3-quote',
    authorKey: 'testimonial-3-author',
    companyKey: 'testimonial-3-company'
  },
];

const TestimonialsSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative w-full py-24 px-6 bg-[#1a1a1a]">
      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-1 bg-[#ffd17a]" />
            <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">{t("what_clients_say")}</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold uppercase tracking-tight text-white">
            {t("trusted_by_clients")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <div key={index} className="bg-[#2a2a2a] p-8 border border-gray-700">
              <Quote size={40} className="text-[#ffd17a] opacity-50 mb-6" />
              <p className="text-lg text-gray-300 italic mb-6">
                "{t(testimonial.quoteKey)}"
              </p>
              <div className="border-t border-gray-600 pt-4">
                <p className="text-white font-semibold">{t(testimonial.authorKey)}</p>
                <p className="text-sm text-gray-400">{t(testimonial.companyKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;