"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import { usePathname } from "next/navigation";

const servicesDataRaw = [
  {
    id: "establishing-companies",
    title: {
      ar: "تأسيس الشركات للمواطنين والخليجيين والمستثمرين الأجانب",
      en: "Establishing Companies for Citizens, GCC Nationals & Foreign Investors"
    },
    description: {
      ar: "خدمات شاملة لتأسيس الشركات في المملكة العربية السعودية للمواطنين والخليجيين والمستثمرين الأجانب.",
      en: "Comprehensive services for establishing companies in Saudi Arabia for citizens, GCC nationals, and foreign investors."
    },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/Establish_Company-min_yaotoi.png",
    category: "01"
  },
  {
    id: "acquiring-foreign-companies",
    title: {
      ar: "الاستحواذ على الشركات الأجنبية",
      en: "Acquiring Foreign Companies"
    },
    description: {
      ar: "مساعدتك في الاستحواذ على شركات أجنبية في 10 دول مختلفة.",
      en: "Assisting you with acquiring foreign companies in 10 different countries."
    },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950785/Acquiring_comoany-min_sakhad.png",
    category: "02"
  },
  {
    id: "establishing-saudi-companies",
    title: {
      ar: "تأسيس الشركات السعودية في الإمارات",
      en: "Establishing Saudi Companies in the UAE"
    },
    description: {
      ar: "تسهيل تأسيس الشركات السعودية في دولة الإمارات العربية المتحدة.",
      en: "Facilitating the establishment of Saudi companies in the United Arab Emirates."
    },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/Companu_in_uae-min_vgglaa.png",
    category: "03"
  },
  {
    id: "taxes-and-budgets",
    title: { 
      ar: "الضرائب والميزانيات",
      en: "Taxes and Budgets"
    },
    description: { 
      ar: "كل ما يتعلق بالضرائب والميزانيات.",
      en: "Everything related to taxes and budgets."
    },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950786/taxes-min_auuzxe.png",
    category: "04"
  },
  {
    id: "human-resources-and-auditing",
    title: {
      ar: "الموارد البشرية والتدقيق",
      en: "Human Resources and Auditing"
    },
    description: {
      ar: "خدمات الموارد البشرية والتدقيق.",
      en: "Human resources and auditing services."
    },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950789/human_resources-min_xnwbhv.png",
    category: "05"
  },
  {
    id: "organizing-investment-tours",
    title: {
      ar: "تنظيم الجولات الاستثمارية",
      en: "Organizing Investment Tours"
    },
    description: {
      ar: "تنظيم جولات استثمارية للمستثمرين.",
      en: "Organizing investment tours for investors."
    },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/invester-min_lyv0ok.png",
    category: "08"
  },
  {
    id: "quality-certificates",
    title: {
      ar: "شهادات الجودة (ISO وغيرها)",
      en: "Quality Certificates (ISO and others)"
    },
    description: {
      ar: "المساعدة في الحصول على شهادات الجودة مثل ISO وغيرها.",
      en: "Assisting with obtaining quality certificates such as ISO and others."
    },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757951527/certificates-min_jzglwz.png",
    category: "09"
  },
  {
    id: "providing-suitable-headquarters",
    title: {
      ar: "توفير مقرات مناسبة",
      en: "Providing Suitable Headquarters"
    },
    description: {
      ar: "توفير مقرات مكتبية مناسبة للشركات.",
      en: "Providing suitable office headquarters for companies."
    },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757951527/headquarter-min_fipxyp.png",
    category: "10"
  }
];

const ServicesSection = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const carouselRef = useRef(null);
  const intervalRef = useRef(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);

  const totalCards = servicesDataRaw.length;
  const isRTL = isArabic;

  const startAutoSlide = () => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => prev + 1);
      }, 4000);
    }
  };

  const stopAutoSlide = () => clearInterval(intervalRef.current);

  useEffect(() => {
    stopAutoSlide();
    startAutoSlide();
    return () => stopAutoSlide();
  }, [isPlaying, isRTL]);

  useEffect(() => {
    if (activeIndex >= totalCards) {
      setTimeout(() => {
        carouselRef.current && (carouselRef.current.style.transition = 'none');
        setActiveIndex(0);
      }, 700);
    }
  }, [activeIndex]);

  const getTransformValue = () => {
    const cardElement = carouselRef.current?.querySelector('.service-card');
    if (!cardElement) return 'translateX(0)';
    
    const cardWidth = cardElement.offsetWidth;
    const gap = 32;
    const base = isRTL ? (activeIndex * (cardWidth + gap)) : -(activeIndex * (cardWidth + gap));
    
    return `translateX(${base + dragDelta}px)`;
  };

  const handleDragStart = (e) => {
    stopAutoSlide();
    setIsDragging(true);
    setDragStartX(e.touches?.[0].clientX ?? e.clientX);
    carouselRef.current && (carouselRef.current.style.transition = 'none');
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    const currentX = e.touches?.[0].clientX ?? e.clientX;
    setDragDelta(currentX - dragStartX);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    const threshold = 50;

    if ((!isRTL && dragDelta < -threshold) || (isRTL && dragDelta > threshold)) {
      setActiveIndex((prev) => prev + 1);
    } else if ((!isRTL && dragDelta > threshold) || (isRTL && dragDelta < -threshold)) {
      setActiveIndex((prev) => prev === 0 ? totalCards - 1 : prev - 1);
    }

    setDragDelta(0);
    startAutoSlide();
    carouselRef.current && (carouselRef.current.style.transition = 'transform 700ms ease-in-out');
  };

  return (
    <section className="relative w-full py-24 px-6 bg-[#1a1a1a] min-h-screen overflow-hidden" dir={isRTL ? "rtl" : "ltr"}>
      
      {/* Background image */}
      <div className="absolute inset-0 bg-cover bg-center z-0 transition-all duration-1000 ease-out"
        style={{ backgroundImage: `url(${servicesDataRaw[activeIndex % totalCards].image})` }} />
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10"></div>

      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-20">
          <h2 className="text-4xl md:text-8xl font-bold uppercase tracking-tight" style={{ color: '#ffd17a' }}>
            {isArabic ? "خدماتنا" : "Our Services"}
          </h2>
          <button onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-[#ffd17a] text-black flex items-center justify-center hover:opacity-80">
            <Play size={16} className={isPlaying ? 'animate-pulse' : ''} />
          </button>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden w-full">
          <div
            ref={carouselRef}
            className={`flex gap-8 transition-transform duration-700 ease-in-out`}
            style={{ transform: getTransformValue() }}
            onMouseDown={handleDragStart}
            onMouseMove={handleDragMove}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={handleDragStart}
            onTouchMove={handleDragMove}
            onTouchEnd={handleDragEnd}
          >
            {[...servicesDataRaw, ...servicesDataRaw].map((service, index) => (
              <div key={service.id + index}
                className="service-card flex-shrink-0 w-full md:w-[calc(50%-16px)] lg:w-[calc(25%-24px)] bg-[#242021] border border-gray-700 rounded-lg overflow-hidden cursor-pointer group">
                
                <div className="relative h-48">
                  <img src={service.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" />
                  <span className="absolute top-6 right-6 text-3xl text-[#ffd17a] font-bold opacity-80">{service.category}</span>
                </div>

                <div className="p-6">
                  <p className="text-sm font-bold text-[#ffd17a] mb-1">
                    {isArabic ? service.title.ar : service.title.en}
                  </p>
                  <p className="text-sm text-gray-300 line-clamp-3">
                    {isArabic ? service.description.ar : service.description.en}
                  </p>

                  <div className="mt-4 border-t border-gray-600 pt-4">
                    <button className="text-[#ffd17a] text-xs uppercase tracking-wider hover:opacity-80">
                      {isArabic ? "عرض المزيد" : "Learn More →"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-10 gap-3">
          {servicesDataRaw.map((_, i) => (
            <button key={i}
              className={`rounded-full transition-all duration-300 ${activeIndex % totalCards === i ? "w-10 h-2 bg-[#ffd17a]" : "w-2 h-2 bg-gray-500"}`}
              onClick={() => setActiveIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
