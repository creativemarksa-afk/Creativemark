// src/components/HeroSection.js
"use client";

import React from 'react';
import { useTranslation } from 'react-i18next';

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative w-full py-24 md:py-48 px-6 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')` }}>
      <div className="absolute inset-0 bg-black/70 z-10" />
      <div className="relative z-20 w-full max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
          {t('hero-title')}
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10">
          {t('hero-subtitle')}
        </p>
       
      </div>
    </section>
  );
};

export default HeroSection;