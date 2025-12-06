"use client";

import React from 'react';
import { useTranslation } from 'react-i18next';
import HeroSection from '../../../../components/frontend/Service/HeroSection';
import ServicesCarousel from '../../../../components/frontend/Service/ServicesCarousel';
import CTASection from '../../../../components/ui/CTASection';

const ServicesClient = () => {
  const { t } = useTranslation();

  // Structured Data for Services
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Creativemark Business Services",
    "description": "Comprehensive business services including company formation, branding, marketing strategies, and entrepreneurial consulting.",
    "provider": {
      "@type": "Organization",
      "name": "Creativemark",
      "url": "https://www.creativemaark.com"
    },
    "serviceType": [
      "Company Formation",
      "Branding Services",
      "Business Consulting",
      "Marketing Strategies",
      "Startup Support"
    ],
    "areaServed": "Worldwide",
    "url": "https://www.creativemaark.com/services"
  };

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="bg-[#1a1a1a] text-white">
        <HeroSection />
        <ServicesCarousel />
        <CTASection/>
      </div>
    </>
  );
};

export default ServicesClient;