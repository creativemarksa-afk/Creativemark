"use client";

import React, { useState, useCallback } from 'react';
import { Briefcase, Globe, Landmark, DollarSign, Users, TrendingUp, Award, Home, ArrowRight, ArrowLeft } from 'lucide-react';
import { usePathname } from "next/navigation";

// Data
const servicesDataRaw = [
  {
    id: "establishing-companies",
    title: { ar: "تأسيس الشركات", en: "Company Formation" },
    subtitle: { ar: "للمواطنين والمستثمرين الأجانب", en: "For Citizens & Foreign Investors" },
    description: { ar: "خدمات شاملة لتأسيس الشركات في المملكة بمهنية عالية.", en: "Comprehensive formation services in the Kingdom with high professionalism." },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/Establish_Company-min_yaotoi.png",
    icon: Briefcase,
    category: "01"
  },
  {
    id: "establishing-saudi-companies",
    title: { ar: "شركات سعودية بالإمارات", en: "Saudi Companies in UAE" },
    subtitle: { ar: "توسع إقليمي", en: "Regional Expansion" },
    description: { ar: "جسر التواصل لتأسيس شركتك السعودية في الأسواق الإماراتية.", en: "Bridging the gap to establish your Saudi company in UAE markets." },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/Companu_in_uae-min_vgglaa.png",
    icon: Landmark,
    category: "02" 
  },
  {
    id: "quality-certificates",
    title: { ar: "شهادات الجودة", en: "Quality Certificates" },
    subtitle: { ar: "ISO واعتمادات", en: "ISO & Accreditations" },
    description: { ar: "نؤهلك للحصول على أعلى معايير الجودة العالمية.", en: "Qualifying you to obtain the highest international quality standards." },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757951527/certificates-min_jzglwz.png",
    icon: Award,
    category: "03" 
  },
  {
    id: "acquiring-foreign-companies",
    title: { ar: "الاستحواذ الدولي", en: "Intl. Acquisition" },
    subtitle: { ar: "في 10 دول", en: "In 10 Countries" },
    description: { ar: "حلول ذكية للاستحواذ على كيانات تجارية حول العالم.", en: "Smart solutions for acquiring business entities around the world." },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950785/Acquiring_comoany-min_sakhad.png",
    icon: Globe,
    category: "04" 
  },
  {
    id: "human-resources-and-auditing",
    title: { ar: "الموارد البشرية", en: "HR & Auditing" },
    subtitle: { ar: "تنظيم وهيكلة", en: "Structure & Audit" },
    description: { ar: "ضبط وتدقيق العمليات الداخلية لضمان الكفاءة.", en: "Auditing internal operations to ensure maximum efficiency." },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950789/human_resources-min_xnwbhv.png",
    icon: Users,
    category: "05" 
  },
  {
    id: "taxes-and-budgets",
    title: { ar: "الضرائب والميزانيات", en: "Tax & Budgeting" },
    subtitle: { ar: "امتثال مالي", en: "Financial Compliance" },
    description: { ar: "إدارة الملفات الضريبية والميزانيات بدقة متناهية.", en: "Managing tax files and budgets with extreme precision." },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950786/taxes-min_auuzxe.png",
    icon: DollarSign,
    category: "07" 
  },
  {
    id: "organizing-investment-tours",
    title: { ar: "الجولات الاستثمارية", en: "Investment Tours" },
    subtitle: { ar: "استكشاف الفرص", en: "Opportunity Scouting" },
    description: { ar: "جولات ميدانية لاكتشاف الفرص الواعدة في السوق.", en: "Field tours to discover promising market opportunities." },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/invester-min_lyv0ok.png",
    icon: TrendingUp,
    category: "08" 
  },
  {
    id: "providing-suitable-headquarters",
    title: { ar: "توفير المقرات", en: "Office Solutions" },
    subtitle: { ar: "مساحات عمل", en: "Workspaces" },
    description: { ar: "نبحث لك عن الموقع الأمثل الذي يعكس هوية شركتك.", en: "Finding the optimal location that reflects your company identity." },
    image: "https://res.cloudinary.com/do5garmht/image/upload/v1757951527/headquarter-min_fipxyp.png",
    icon: Home,
    category: "10" 
  }
];

// Sort
const servicesDataSorted = servicesDataRaw.sort((a, b) => 
  parseInt(a.category, 10) - parseInt(b.category, 10)
);

export default function ServicesSection() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const isRTL = isArabic;
  
  const [activeIndex, setActiveIndex] = useState(0);
  const count = servicesDataSorted.length;

  // Handle Rotation Logic
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  // Determine styles dynamically without heavy recalculations
  const getCardStyle = (index) => {
    // Calculate circular distance
    let offset = (index - activeIndex) % count;
    if (offset < 0) offset += count;
    if (offset > count / 2) offset -= count;

    const isActive = offset === 0;
    const isNext = offset === 1;
    const isPrev = offset === -1;
    const isVisible = Math.abs(offset) <= 1;

    // Base Transformations
    let xTrans = '0%';
    let scale = 0.8;
    let opacity = 0;
    let zIndex = 0;

    if (isActive) {
      xTrans = '0%';
      scale = 1;
      opacity = 1;
      zIndex = 20;
    } else if (isNext) {
      xTrans = isRTL ? '-105%' : '105%'; // Tight grouping
      scale = 0.85;
      opacity = 0.4; // Fade out non-active
      zIndex = 10;
    } else if (isPrev) {
      xTrans = isRTL ? '105%' : '-105%';
      scale = 0.85;
      opacity = 0.4;
      zIndex = 10;
    }

    return {
      transform: `translateX(${xTrans}) scale(${scale})`,
      opacity: isVisible ? opacity : 0,
      zIndex,
      pointerEvents: isActive ? 'auto' : 'none',
    };
  };

  return (
    <section className="relative w-full py-24 bg-[#121212] overflow-hidden" dir={isRTL ? "rtl" : "ltr"}>
      
      {/* Background Ambience (No Blur, just Gradient) */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-black via-[#171717] to-[#121212] z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
            {isArabic ? "خدماتنا" : "Our Services"}
            <span className="text-[#ffd17a]">.</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-lg font-light text-sm md:text-base">
            {isArabic 
              ? "مجموعة متكاملة من الحلول المصممة خصيصاً لنمو أعمالك." 
              : "A comprehensive suite of solutions tailored for your business growth."}
          </p>
        </div>

        {/* Navigation Arrows */}
        <div className="flex items-center gap-3">
           <button 
             onClick={handlePrev}
             className="w-12 h-12 rounded-full border border-[#333] flex items-center justify-center text-white hover:bg-[#ffd17a] hover:text-black hover:border-[#ffd17a] transition-all duration-300"
             aria-label="Previous"
           >
             <ArrowLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
           </button>
           <button 
             onClick={handleNext}
             className="w-12 h-12 rounded-full border border-[#333] flex items-center justify-center text-white hover:bg-[#ffd17a] hover:text-black hover:border-[#ffd17a] transition-all duration-300"
             aria-label="Next"
           >
             <ArrowRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
           </button>
        </div>
      </div>

      {/* The Carousel Area */}
      <div className="relative w-full h-[450px] md:h-[500px] flex items-center justify-center perspective-1000">
        
        {servicesDataSorted.map((service, index) => {
          const style = getCardStyle(index);
          const isActive = index === activeIndex;
          const Icon = service.icon;

          return (
            <div
              key={service.id}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] md:w-[400px] aspect-[4/5] bg-[#1a1a1a] rounded-xl border border-[#333] will-change-transform"
              style={{
                ...style,
                transition: "all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)", // Premium 'Ease-Out' feel
              }}
            >
               {/* Card Content */}
               <div className="relative w-full h-full p-6 flex flex-col justify-between overflow-hidden">
                 
                 {/* Decorative Big Number */}
                 <span className={`absolute top-0 ${isRTL ? 'left-4' : 'right-4'} text-[8rem] font-bold leading-none opacity-[0.03] select-none pointer-events-none`}>
                   {service.category}
                 </span>

                 {/* Top: Icon & Status */}
                 <div className="relative z-10 flex justify-between items-start">
                   <div className={`p-3 rounded-lg ${isActive ? 'bg-[#ffd17a] text-black' : 'bg-[#252525] text-gray-500'} transition-colors duration-500`}>
                     <Icon size={24} />
                   </div>
                   {isActive && (
                     <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10">
                       <span className="text-[10px] uppercase tracking-wider text-[#ffd17a]">
                         {isArabic ? "مختار" : "Selected"}
                       </span>
                     </div>
                   )}
                 </div>

                 {/* Middle: Image (Circle Crop) */}
                 <div className="relative z-10 self-center my-4">
                    <div className={`w-32 h-32 rounded-full p-1 border border-dashed ${isActive ? 'border-[#ffd17a]' : 'border-gray-700'} transition-colors duration-500`}>
                      <div className="w-full h-full rounded-full overflow-hidden bg-black">
                        <img 
                          src={service.image} 
                          alt="Service" 
                          className={`w-full h-full object-cover transition-transform duration-700 ${isActive ? 'scale-110' : 'scale-100 grayscale'}`} 
                        />
                      </div>
                    </div>
                 </div>

                 {/* Bottom: Texts */}
                 <div className="relative z-10 text-center">
                   <h4 className="text-[#ffd17a] text-xs font-bold uppercase tracking-widest mb-2 opacity-80">
                      {isArabic ? service.subtitle.ar : service.subtitle.en}
                   </h4>
                   <h3 className={`text-xl md:text-2xl font-bold text-white mb-3 transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-500'}`}>
                     {isArabic ? service.title.ar : service.title.en}
                   </h3>
                   <p className={`text-sm text-gray-400 leading-relaxed line-clamp-2 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                     {isArabic ? service.description.ar : service.description.en}
                   </p>
                 </div>

                 {/* Active Border Glow */}
                 {isActive && (
                    <div className="absolute inset-0 rounded-xl border-2 border-[#ffd17a]/20 pointer-events-none" />
                 )}
               </div>
            </div>
          );
        })}
      </div>

      {/* Progress Bar (Dots) */}
      <div className="flex justify-center gap-2 mt-4">
        {servicesDataSorted.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIndex ? 'w-8 bg-[#ffd17a]' : 'w-2 bg-[#333] hover:bg-[#555]'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}