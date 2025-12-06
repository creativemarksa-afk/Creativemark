"use client";

import React, { useState } from 'react';
import { TrendingUp, Users, Target } from 'lucide-react';
import { usePathname } from 'next/navigation';

const VisionSection = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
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
          <h2 className="text-5xl md:text-8xl md:font-bold mb-6 bg-[#ffd17a] bg-clip-text text-transparent">
            {isArabic ? "من نحن" : "About Us"}
          </h2>
          <div className="w-24 h-1 bg-[#ffd17a] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {visionData.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                className={`group relative p-8 lg:p-10 flex flex-col justify-between min-h-[400px]
                  border border-white/20 transition-all duration-500 ease-out cursor-pointer
                  ${activeCardId === card.id
                    ? 'bg-[#242021]/10 scale-105 border-white/40 shadow-2xl shadow-white/20'
                    : 'bg-[#242021]/5 hover:bg-white/8 hover:scale-102 hover:border-white/30'
                  }`}
                onMouseEnter={() => handleMouseEnter(card.bgImage, card.id)}
                onMouseLeave={handleMouseLeave}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative z-10">
                  <div className={`mb-6 transition-all duration-300 ${activeCardId === card.id ? 'scale-110' : ''}`}>
                    <IconComponent size={48} className={card.iconColor} />
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-bold mb-6">
                    {card.title}
                  </h3>
                  <p className="text-base leading-relaxed text-gray-200">
                    {card.description}
                  </p>
                </div>

                <div className="absolute top-6 right-6 w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>

                <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${card.iconColor.replace('text-', 'from-')} to-transparent
                  transition-all duration-500 ${activeCardId === card.id ? 'w-full' : 'w-0'}`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
