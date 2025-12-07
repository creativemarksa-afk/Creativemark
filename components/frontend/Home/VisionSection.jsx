"use client";

import React, { useState } from 'react';
import { TrendingUp, Users, Target } from 'lucide-react';
import { usePathname } from 'next/navigation';

const VisionSection = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const isRTL = isArabic;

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

  const visionData = [
    {
      id: 'Vision',
      title: isArabic ? "رؤيتنا" : "Our Vision",
      subtitle: isArabic ? "صياغة المستقبل" : "Architecting the Future",
      description: isArabic
        ? "نؤمن بأن ريادة الأعمال قوة قادرة على إحداث التغيير. مهمتنا هي مساعدة عملائنا على تحقيق النجاح طويل الأمد بالأدوات والموارد والدعم المناسبين."
        : "We believe entrepreneurship is a powerful force for change. We are committed to helping our clients achieve long-term success with the right tools, resources, and expert support.",
      icon: TrendingUp,
      bgImage: 'https://res.cloudinary.com/do5garmht/image/upload/v1757755927/riyadh_3-min_mx99ri.png',
      iconColor: 'text-[#ffd17a]'
    },
    {
      id: 'Mission',
      title: isArabic ? "مهمتنا" : "Our Mission",
      subtitle: isArabic ? "دعم النمو" : "Empowering Growth",
      description: isArabic
        ? "في كرييتف مارك، ندعم رواد الأعمال من خلال فهم أهدافهم وتحدياتهم. نقدم استراتيجيات عملية وإبداعية للنجاح طويل الأمد في السوق السعودي والعالمي."
        : "We support entrepreneurs by understanding their goals and challenges. We provide creative, practical strategies for long-term success in the dynamic Saudi and global markets.",
      icon: Users,
      bgImage: 'https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png',
      iconColor: 'text-[#ffd17a]'
    },
    {
      id: 'promise',
      title: isArabic ? "وعدنا" : "Our Promise",
      subtitle: isArabic ? "حلول موجهة للنتائج" : "Results-Driven Solutions",
      description: isArabic
        ? "نقدم حلولًا عملية مصممة خصيصًا لمساعدة عملائنا على تحويل الأفكار إلى مشاريع ناجحة، مع ضمان أن كل استراتيجية تركز على النتائج."
        : "We provide tailored, practical solutions that help our clients turn ideas into thriving businesses, ensuring every strategy is actionable and purely results-driven.",
      icon: Target,
      bgImage: 'https://res.cloudinary.com/do5garmht/image/upload/v1757755082/skyscrapper_riyadh_x0uigf.png',
      iconColor: 'text-[#ffd17a]'
    }
  ];

  return (
    <section 
      className="relative w-full min-h-screen flex items-center py-32 px-4 md:px-8 overflow-hidden bg-[#171717]" 
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Dynamic Background Layer (Smooth Transition) */}
      <div className="absolute inset-0 z-0">
        <div
          className={`absolute inset-0 bg-cover bg-center transition-all duration-[1200ms] ease-in-out will-change-transform
            ${activeBg ? 'scale-105 opacity-100' : 'scale-100 opacity-0'}`}
          style={{ backgroundImage: activeBg ? `url(${activeBg})` : 'none' }}
        />
        {/* Dark Overlay for Readability (Stronger Flat look) */}
        <div className={`absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/90 to-black/80 z-10 
          transition-opacity duration-1000 ease-in-out opacity-100`} 
        />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto">
        
        {/* Header section */}
        <div className="text-center mb-24">
          <span className="block text-[#ffd17a] text-sm font-bold tracking-widest uppercase mb-2">
            {isArabic ? "قيمنا الجوهرية" : "Our Core Values"}
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight uppercase">
            {isArabic ? "قصتنا" : "Our Story"}
            <span className="text-[#ffd17a]">.</span>
          </h2>
          {/* Sleek Underline */}
          <div className="w-16 h-1 bg-[#ffd17a] mx-auto mt-4 rounded-full" />
        </div>

        {/* Vision Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {visionData.map((card, index) => {
            const IconComponent = card.icon;
            const isActive = activeCardId === card.id;

            return (
              <div
                key={card.id}
                className="group relative flex flex-col justify-start cursor-pointer transition-all duration-500 ease-out p-8 border border-transparent hover:border-[#333]"
                onMouseEnter={() => handleMouseEnter(card.bgImage, card.id)}
                onMouseLeave={handleMouseLeave}
              >
                {/* Active Card Inner Border Glow */}
                <div className={`absolute inset-0  transition-all duration-500 pointer-events-none 
                    ${isActive 
                      ? 'border-2 border-[#ffd17a]/50 bg-white/5' 
                      : 'border-2 border-transparent group-hover:border-white/5'
                    }`}
                />

                {/* Geometric Corner Accents */}
                <div className={`absolute w-3 h-3 border-2 transition-all duration-700 ease-in-out pointer-events-none ${isRTL ? 'border-l-0 border-t-0 right-0 top-0' : 'border-r-0 border-t-0 left-0 top-0'} ${isActive ? 'border-[#ffd17a] scale-100' : 'border-[#333] scale-0'}`} />
                <div className={`absolute w-3 h-3 border-2 transition-all duration-700 ease-in-out pointer-events-none ${isRTL ? 'border-r-0 border-b-0 left-0 bottom-0' : 'border-l-0 border-b-0 right-0 bottom-0'} ${isActive ? 'border-[#ffd17a] scale-100' : 'border-[#333] scale-0'}`} />
                
                {/* Content Container - Subtle lift on active */}
                <div className={`relative z-10 h-full flex flex-col transition-transform duration-500 ease-out
                  ${isActive ? 'translate-y-[-5px]' : ''}
                `}>
                  
                  {/* Icon & Subtitle */}
                  <div className="mb-4">
                    <span className="block text-[#ffd17a] text-sm font-light tracking-wider uppercase mb-2">
                      {isArabic ? card.subtitle.ar : card.subtitle.en}
                    </span>
                    <IconComponent 
                        size={48} 
                        strokeWidth={1.5}
                        className={`${card.iconColor} transition-all duration-500 
                        ${isActive ? 'scale-[1.02] opacity-100' : 'opacity-80'}`} 
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl font-extrabold text-white uppercase tracking-wide mb-4 transition-colors duration-500">
                    {card.title}
                  </h3>
                  
                  {/* Description */}
                  <p className={`text-base leading-relaxed font-light flex-grow transition-colors duration-500
                    ${isActive ? 'text-white' : 'text-gray-400'}`}
                  >
                    {card.description}
                  </p>
                  
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VisionSection;