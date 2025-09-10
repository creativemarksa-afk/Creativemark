// src/components/ServicesCards.js
"use client";

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Raw data with translation keys
const servicesDataRaw = [
  {
    id: 'business-consulting',
    titleKey: 'business-consulting-title',
    descriptionKey: 'business-consulting-desc',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: '01'
  },
  {
    id: 'feasibility-studies',
    titleKey: 'feasibility-studies-title',
    descriptionKey: 'feasibility-studies-desc',
    image: 'https://plus.unsplash.com/premium_photo-1726743809701-67e8600f7670?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: '02'
  },
  {
    id: 'creative-design',
    titleKey: 'creative-design-title',
    descriptionKey: 'creative-design-desc',
    image: 'https://plus.unsplash.com/premium_photo-1661284873147-ed893ed67d03?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: '03'
  },
  {
    id: 'digital-marketing',
    titleKey: 'digital-marketing-title',
    descriptionKey: 'digital-marketing-desc',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1115&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: '04'
  },
];
const ServicesCards = () => {
  const { t } = useTranslation();
  // State to manage the active background image and card ID
  const [activeBg, setActiveBg] = useState(null);
  const [activeCardId, setActiveCardId] = useState(null);

  const handleMouseEnter = (image, id) => {
    setActiveBg(image);
    setActiveCardId(id);
  };

  const handleMouseLeave = () => {
    setActiveBg(null);
    setActiveCardId(null);
  };

  const servicesData = servicesDataRaw.map(service => ({
    ...service,
    title: t(service.titleKey),
    description: t(service.descriptionKey),
  }));

  return (
    <section className="relative w-full min-h-screen py-24 px-6 overflow-hidden">
      {/* Dynamic Background Image Section (like VisionSection) */}
      <div className="absolute inset-0 bg-[#1a1a1a] z-0" />
      <div
        className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out z-0
                    ${activeBg ? 'scale-110 opacity-100' : 'scale-100 opacity-0'}`}
        style={{
          backgroundImage: activeBg ? `url(${activeBg})` : 'none'
        }}
      />
      <div className={`absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10
                    transition-opacity duration-1000 ${activeBg ? 'opacity-100' : 'opacity-0'}`} />

      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-1 bg-[#ffd17a]" />
              <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">{t("our_services")}</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight" style={{ color: '#ffd17a' }}>
              {t("our_services")}
            </h2>
          </div>
        </div>

        {/* Services Grid with Hover Effects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <div
              key={service.id}
              className={`group relative cursor-pointer min-h-[400px] border border-white/20
                          transition-all duration-500 hover:scale-[1.03] hover:border-white/40
                          ${activeCardId === service.id ? 'bg-[#242021]/60 backdrop-blur-md' : 'bg-transparent'}`}
              onMouseEnter={() => handleMouseEnter(service.image, service.id)}
              onMouseLeave={handleMouseLeave}
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="relative h-full overflow-hidden">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent
                                  transition-opacity duration-300 opacity-80`} />
                  <div className="absolute top-6 right-6 text-4xl font-bold text-[#ffd17a] opacity-70">{service.category}</div>
                </div>
                {/* Content */}
                <div className="p-6 flex flex-col h-full justify-between">
                  <div>
                    <h3 className="text-xl font-medium text-white mb-2">{service.title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">{service.description}</p>
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-600">
                    <button className="text-[#ffd17a] text-sm font-medium uppercase tracking-wider hover:opacity-80 transition-opacity">
                      Learn More →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCards;