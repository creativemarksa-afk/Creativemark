// src/components/AboutUsPage.js
"use client";

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TrendingUp, Users, Target, Phone, Mail } from 'lucide-react';
import CTASection from '../../../components/ui/CTASection';






// Data for the core VMP (Vision, Mission, Promise) section
const vmpDataRaw = [
  {
    id: 'vision',
    titleKey: 'our_vision',
    descriptionKey: 'vision_description',
    icon: TrendingUp,
    bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    iconColor: 'text-[#ffd17a]'
  },
  {
    id: 'mission',
    titleKey: 'our_mission',
    descriptionKey: 'mission_description',
    icon: Users,
    bgImage: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    iconColor: 'text-[#ffd17a]'
  },
  {
    id: 'promise',
    titleKey: 'our_promise',
    descriptionKey: 'promise_description',
    icon: Target,
    bgImage: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    iconColor: 'text-[#ffd17a]'
  }
];

// Data for the Team section
const teamMembers = [
  {
    nameKey: 'team_member_1_name',
    titleKey: 'team_member_1_title',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
  {
    nameKey: 'team_member_2_name',
    titleKey: 'team_member_2_title',
    image: 'https://images.unsplash.com/photo-1507003211169-0a86884780e1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
  {
    nameKey: 'team_member_3_name',
    titleKey: 'team_member_3_title',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29329?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3',
  },
];

const AboutUsPage = () => {
  const { t } = useTranslation();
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

  const vmpData = vmpDataRaw.map(card => ({
    ...card,
    title: t(card.titleKey),
    description: t(card.descriptionKey)
  }));
  
  const translatedTeamMembers = teamMembers.map(member => ({
    ...member,
    name: t(member.nameKey),
    title: t(member.titleKey),
  }));

  return (
    <div className="bg-[#1a1a1a] text-white">

      {/* Hero Section */}
      <section className="relative w-full py-32 md:py-48 px-6 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')` }}>
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 w-full max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
            {t('about_us')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {t('about_us_hero_subtitle')}
          </p>
        </div>
      </section>

      {/* --- New "Who We Are" Section --- */}
      <section className="relative w-full py-20 px-6 bg-[#1a1a1a]">
        <div className="w-full max-w-7xl mx-auto text-white">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-[#ffd17a] bg-clip-text text-transparent">
              {t("who_we_are")}
            </h2>
            <div className="w-24 h-1 bg-[#ffd17a] mx-auto rounded-full" />
          </div>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6">
              {t("who_we_are_p1")}
            </p>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              {t("who_we_are_p2")}
            </p>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Promise Section */}
      <section className="relative w-full min-h-screen flex items-center py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#242021] z-0" />
        <div
          className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out z-0
            ${activeBg ? 'scale-110 opacity-100' : 'scale-100 opacity-0'}`}
          style={{ backgroundImage: activeBg ? `url(${activeBg})` : 'none' }}
        />
        <div className={`absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10
          transition-opacity duration-1000 ${activeBg ? 'opacity-100' : 'opacity-0'}`} />
        
        <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
          <div className="text-center mb-16">
            <div className="w-24 h-1 bg-[#ffd17a] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
            {vmpData.map((card, index) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={card.id}
                  className={`group relative p-8 lg:p-10 flex flex-col justify-between min-h-[400px]
                    border border-white/20
                    transition-all duration-500 ease-out transform cursor-pointer
                    ${activeCardId === card.id
                      ? 'bg-[#242021]/10 scale-105 border-white/40 shadow-2xl shadow-white/20'
                      : 'bg-[#242021]/5 hover:bg-white/8 hover:scale-102 hover:border-white/30'
                    }`}
                  onMouseEnter={() => handleMouseEnter(card.bgImage, card.id)}
                  onMouseLeave={handleMouseLeave}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`absolute inset-0 rounded-xl backdrop-blur-md transition-opacity duration-500
                    ${activeCardId === card.id ? 'opacity-100' : 'opacity-0'}`} />
                  
                  <div className="relative z-10">
                    <div className={`mb-6 transition-all duration-300 ${activeCardId === card.id ? 'scale-110' : ''}`}>
                      <IconComponent
                        size={48}
                        className={`${card.iconColor} transition-all duration-300`}
                      />
                    </div>
                    <h3 className={`text-3xl lg:text-4xl font-bold mb-6 transition-all duration-300
                      ${activeCardId === card.id ? 'text-white' : 'text-gray-100'}`}>
                      {card.title}
                    </h3>
                    <p className={`text-lg leading-relaxed transition-all duration-300
                      ${activeCardId === card.id ? 'text-gray-200' : 'text-gray-300'}`}>
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection/>
    </div>
  );
};

export default AboutUsPage;