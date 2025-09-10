// src/components/ServicePage.js
"use client";

import React from 'react';
import { useTranslation } from 'react-i18next';
 import HeroSection from '../../../components/frontend/Service/HeroSection';
 import ServicesCarousel from '../../../components/frontend/Service/ServicesCarousel';
import CTASection from '../../../components/ui/CTASection';


const ServicePage = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-[#1a1a1a] text-white">
      <HeroSection />
      <ServicesCarousel />
<CTASection/>
  
    </div>
  );
};

export default ServicePage;