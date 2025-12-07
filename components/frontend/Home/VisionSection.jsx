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
      description: isArabic
        ? "لقد نمت كرييتف مارك مع السوق المتغير باستمرار، ووسعنا فريق الخبراء لدينا لنقدم مجموعة كاملة من الخدمات في ريادة الأعمال وتأسيس الشركات والاستثمار الأجنبي. نؤمن بأن ريادة الأعمال قوة قادرة على إحداث التغيير، ونحن ملتزمون بمساعدة عملائنا على تحقيق النجاح طويل الأمد بالأدوات والموارد والدعم المناسب."
        : "Creative Mark has grown with the ever-changing market, expanding our team of experts to offer a full range of services in entrepreneurship, company formation, and foreign investment. We believe entrepreneurship is a powerful force for change, and we are committed to helping our clients achieve long-term success with the right tools, resources, and support.",
      icon: TrendingUp,
      bgImage: 'https://res.cloudinary.com/do5garmht/image/upload/v1757755927/riyadh_3-min_mx99ri.png',
      iconColor: 'text-[#ffd17a]'
    },
    {
      id: 'Mission',
      title: isArabic ? "مهمتنا" : "Our Mission",
      description: isArabic
        ? "في كرييتف مارك، ندعم رواد الأعمال من خلال فهم أهدافهم وتحدياتهم. نساعد الشركات على التكوّن والنمو والازدهار في سوق متغير. من الفكرة إلى إطلاق العلامة التجارية، نقدم استراتيجيات عملية وإبداعية للنجاح طويل الأمد، مع التركيز على ريادة الأعمال وتأسيس الشركات والاستثمار العالمي."
        : "At Creative Mark, we support entrepreneurs by understanding their goals and challenges. We help businesses take shape, grow, and thrive in a changing market. From idea to brand launch, we provide creative, practical strategies for long-term success, specializing in entrepreneurship, company formation, and global investment.",
      icon: Users,
      bgImage: 'https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png',
      iconColor: 'text-[#ffd17a]'
    },
    {
      id: 'promise',
      title: isArabic ? "وعدنا" : "Our Promise",
      description: isArabic
        ? "في كرييتف مارك، نقدم حلولًا عملية مصممة خصيصًا لمساعدة عملائنا على تحويل الأفكار إلى مشاريع ناجحة. نعمل بشكل وثيق مع رواد الأعمال لفهم أهدافهم وتحدياتهم، مع ضمان أن تكون كل استراتيجية قابلة للتنفيذ وتركز على النتائج. من الفكرة إلى إطلاق العلامة التجارية، نقدم الإرشاد والدعم لتحقيق النمو والنجاح طويل الأمد."
        : "At Creative Mark, we provide tailored, practical solutions that help our clients turn ideas into thriving businesses. We work closely with entrepreneurs to understand their goals and challenges, ensuring every strategy is actionable and results-driven. From concept to brand launch, we offer guidance, resources, and support to foster growth and long-term success.",
      icon: Target,
      bgImage: 'https://res.cloudinary.com/do5garmht/image/upload/v1757755082/skyscrapper_riyadh_x0uigf.png',
      iconColor: 'text-[#ffd17a]'
    }
  ];

  return (
    <section className="relative w-full min-h-screen flex items-center py-24 px-6 overflow-hidden bg-[#242021]">
      {/* Dynamic Background Layer */}
      <div className="absolute inset-0 z-0">
        <div
          className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out
            ${activeBg ? 'scale-105 opacity-100' : 'scale-100 opacity-0'}`}
          style={{ backgroundImage: activeBg ? `url(${activeBg})` : 'none' }}
        />
        {/* Stronger gradient overlay for text readability against active images (Smooth transition) */}
        <div className={`absolute inset-0 bg-gradient-to-t from-[#242021] via-[#242021]/80 to-black/60 z-10
          transition-opacity duration-1000 ease-in-out ${activeBg ? 'opacity-100' : 'opacity-90'}`} />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto">
        {/* Header section with sharp separator */}
        <div className={`text-center mb-20 ${isArabic ? 'rtl' : 'ltr'}`}>
          <h2 className="text-6xl md:text-8xl font-extrabold mb-8 text-white tracking-tight uppercase">
            {isArabic ? "من نحن" : "About Us"}
            <span className="text-[#ffd17a]">.</span>
          </h2>
          {/* Sharp rectangular separator */}
          <div className="w-32 h-1 bg-[#ffd17a] mx-auto transition-colors duration-500" />
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 ${isArabic ? 'rtl' : 'ltr'}`}>
          {visionData.map((card, index) => {
            const IconComponent = card.icon;
            const isActive = activeCardId === card.id;

            return (
              <div
                key={card.id}
                className="group relative flex flex-col justify-start cursor-pointer transition-all duration-500 ease-out p-6 border-b border-gray-700 hover:border-[#ffd17a]"
                onMouseEnter={() => handleMouseEnter(card.bgImage, card.id)}
                onMouseLeave={handleMouseLeave}
              >
                
                {/* Sharp Vertical Accent Line (The creative focus) */}
                <div className={`absolute top-0 bottom-0 w-1 bg-[#ffd17a] transition-all duration-700 ease-in-out
                  ${isRTL ? 'right-0 origin-top' : 'left-0 origin-top'}
                  ${isActive ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-30 group-hover:scale-y-75'}`}
                />

                {/* Content Container - Subtle geometric shift on active */}
                <div className={`relative z-10 h-full flex flex-col transition-all duration-500 ease-out
                  ${isRTL ? 'pr-8' : 'pl-8'}
                  ${isActive 
                    ? (isRTL ? 'translate-x-2' : '-translate-x-2') 
                    : ''
                  }
                `}>
                  {/* Icon and Title grouped sharply */}
                  <div className="mb-6">
                    <IconComponent 
                        size={48} 
                        className={`${card.iconColor} mb-3 transition-all duration-500 
                        ${isActive ? 'opacity-100 scale-110' : 'opacity-80'}`} 
                    />
                    <h3 className="text-3xl lg:text-4xl font-extrabold text-white uppercase tracking-wider transition-colors duration-500">
                      {card.title}
                    </h3>
                  </div>

                  <p className={`text-base leading-relaxed font-light flex-grow transition-colors duration-500
                    ${isActive ? 'text-white' : 'text-gray-400'}`}
                  >
                    {card.description}
                  </p>
                  
                  {/* Subtle Footer Accent */}
                  <div className={`mt-4 h-0.5 bg-[#ffd17a] transition-all duration-700 ease-out
                    ${isRTL ? 'origin-right' : 'origin-left'}
                    ${isActive ? 'w-full' : 'w-1/4 group-hover:w-1/2'}`}
                  />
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