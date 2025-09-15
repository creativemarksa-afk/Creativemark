// src/components/ServicesCards.js
"use client";

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const servicesDataRaw = [
  {
    "id": "establishing-companies",
    "titleKey": "establishing-companies-title",
    "descriptionKey": "establishing-companies-desc",
    "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/Establish_Company-min_yaotoi.png",
    "category": "01"
  },
  {
    "id": "acquiring-foreign-companies",
    "titleKey": "acquiring-foreign-companies-title",
    "descriptionKey": "acquiring-foreign-companies-desc",
    "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757950785/Acquiring_comoany-min_sakhad.png",
    "category": "02"
  },
  {
    "id": "establishing-saudi-companies",
    "titleKey": "establishing-saudi-companies-title",
    "descriptionKey": "establishing-saudi-companies-desc",
    "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/Companu_in_uae-min_vgglaa.png",
    "category": "03"
  },
  {
    "id": "taxes-and-budgets",
    "titleKey": "taxes-and-budgets-title",
    "descriptionKey": "taxes-and-budgets-desc",
    "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757950786/taxes-min_auuzxe.png",
    "category": "04"
  },
  {
    "id": "human-resources-and-auditing",
    "titleKey": "human-resources-and-auditing-title",
    "descriptionKey": "human-resources-and-auditing-desc",
    "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757950789/human_resources-min_xnwbhv.png",
    "category": "05"
  },
  {
    "id": "feasibility-studies",
    "titleKey": "feasibility-studies-title",
    "descriptionKey": "feasibility-studies-desc",
    "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757761969/Feasibility_Studies-min_uarpf9.png",
    "category": "06"
  },
  {
    "id": "market-research",
    "titleKey": "market-research-title",
    "descriptionKey": "market-research-desc",
    "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757951588/market-min_h9ts8x.png",
    "category": "07"
  },
  {
    "id": "organizing-investment-tours",
    "titleKey": "organizing-investment-tours-title",
    "descriptionKey": "organizing-investment-tours-desc",
    "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/invester-min_lyv0ok.png",
    "category": "08"
  },
  {
    "id": "quality-certificates",
    "titleKey": "quality-certificates-title",
    "descriptionKey": "quality-certificates-desc",
    "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757951527/certificates-min_jzglwz.png",
    "category": "09"
  },
  {
    "id": "providing-suitable-headquarters",
    "titleKey": "providing-suitable-headquarters-title",
    "descriptionKey": "providing-suitable-headquarters-desc",
    "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757951527/headquarter-min_fipxyp.png",
    "category": "10"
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