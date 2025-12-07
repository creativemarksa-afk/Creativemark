"use client";

import React, { useState, useMemo } from 'react';
import { Briefcase, Globe, Landmark, DollarSign, Users, TrendingUp, Award, Home, ArrowRight, ArrowLeft } from 'lucide-react';
import { usePathname } from "next/navigation";

// Assign relevant images and icons based on the service category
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
    icon: Briefcase,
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
    icon: Globe,
    category: "04" 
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
    icon: Landmark,
    category: "02" 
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
    icon: DollarSign,
    category: "07" 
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
    icon: Users,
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
    icon: TrendingUp,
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
    icon: Award,
    category: "03" 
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
    icon: Home,
    category: "10" 
  }
];

// Sort the data based on the category number (01, 02, 03, 04, 05, 06...)
const servicesDataSorted = servicesDataRaw.sort((a, b) => 
  parseInt(a.category, 10) - parseInt(b.category, 10)
);


const ServicesSection = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const isRTL = isArabic;

  // State to track the active (focused) card index
  const [activeIndex, setActiveIndex] = useState(0); 

  const totalCards = servicesDataSorted.length;

  const goToNext = () => {
    setActiveIndex((prevIndex) => (prevIndex === totalCards - 1 ? 0 : prevIndex + 1));
  };

  const goToPrev = () => {
    setActiveIndex((prevIndex) => (prevIndex === 0 ? totalCards - 1 : prevIndex - 1));
  };

  // Helper to get the correct card data for display order (circular loop)
  const getCardPosition = (index) => {
    let position = index - activeIndex;

    // Handle wrap-around for the carousel effect
    if (position < -Math.floor(totalCards / 2)) {
      position += totalCards;
    } else if (position > Math.ceil(totalCards / 2)) {
      position -= totalCards;
    }
    
    return position;
  };

  // Memoize the transformed cards to apply the styles
  const transformedCards = useMemo(() => {
    return servicesDataSorted.map((service, index) => {
      const position = getCardPosition(index);
      const isFocused = position === 0;

      // Define CSS transformations based on position
      let transform, zIndex, opacity, pointerEvents;
      let blur = 'blur(0px)';

      if (isFocused) {
        // Center/Active card
        transform = 'translateX(0) scale(1.15)';
        zIndex = 20;
        opacity = 1;
        pointerEvents = 'auto';
      } else if (position === -1) {
        // Left (or Right in RTL) card
        transform = isRTL 
          ? 'translateX(280px) scale(0.9) rotateY(-15deg)' // Shift Right for RTL
          : 'translateX(-280px) scale(0.9) rotateY(15deg)'; // Shift Left for LTR
        zIndex = 10;
        opacity = 0.5;
        blur = 'blur(2px)';
        pointerEvents = 'none';
      } else if (position === 1) {
        // Right (or Left in RTL) card
        transform = isRTL 
          ? 'translateX(-280px) scale(0.9) rotateY(15deg)' // Shift Left for RTL
          : 'translateX(280px) scale(0.9) rotateY(-15deg)'; // Shift Right for LTR
        zIndex = 10;
        opacity = 0.5;
        blur = 'blur(2px)';
        pointerEvents = 'none';
      } else {
        // Off-screen cards
        transform = 'scale(0.8)';
        zIndex = 5;
        opacity = 0;
        pointerEvents = 'none';
      }
      
      // Only show the three main visible cards
      const isVisible = Math.abs(position) <= 1;

      return {
        ...service,
        isFocused,
        position,
        isVisible,
        style: {
          transform,
          zIndex,
          opacity: isVisible ? opacity : 0, // Force hide off-screen cards
          filter: blur,
          pointerEvents,
          // Use 'visibility: hidden' for truly off-screen items to prevent rendering issues, but opacity: 0 handles it fine
        }
      };
    });
  }, [activeIndex, totalCards, isRTL]);


  // Helper to render the Card component (matching the image's structure)
  const Card = ({ service, style }) => {
    const IconComponent = service.icon;
    const isFocused = service.isFocused;

    // Determine content text based on focus state (full description only on focused card)
    const title = isArabic ? service.title.ar : service.title.en;
    const description = isArabic ? service.description.ar : service.description.en;

    return (
      <div
        key={service.id}
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[450px] lg:w-[480px] h-[350px] bg-[#242021] border border-gray-800 
          rounded-md shadow-2xl transition-all duration-700 ease-in-out origin-center p-6 ${isFocused ? 'shadow-[#ffd17a]/30' : 'shadow-black/50'}`}
        style={style}
      >
        <div className="flex flex-col h-full text-white">

          {/* Top Row: Image, Category Number, Icon */}
          <div className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-start justify-between mb-4`}>
            
            {/* Image Thumbnail */}
            <div className={`relative w-24 h-24 overflow-hidden rounded-lg border-2 ${isFocused ? 'border-[#ffd17a]' : 'border-gray-700'} flex-shrink-0`}>
                <img 
                    src={service.image} 
                    alt={title} 
                    className="w-full h-full object-cover transition-transform duration-500" 
                />
            </div>

            {/* Category Number & Icon (Positioned Right/Left of Image) */}
            <div className={`flex flex-col ${isRTL ? 'items-start' : 'items-end'}`}>
                {/* Icon in Gold Box */}
                <div className="p-2 bg-[#ffd17a] rounded-lg mb-2">
                    <IconComponent size={20} className="text-black" />
                </div>
                {/* Category Number */}
                <span className={`text-3xl font-extrabold ${isFocused ? 'text-[#ffd17a]' : 'text-gray-500'} transition-colors duration-500`}>
                    {service.category}
                </span>
            </div>
          </div>
          
          {/* Content Area */}
          <h3 className={`text-lg md:text-2xl font-bold mb-3 ${isFocused ? 'text-white' : 'text-gray-300'} line-clamp-2`}>
            {title}
          </h3>
          
          {/* Description (Only show on focused card, or small preview on others if needed) */}
          <p className={`text-xs text-gray-400 leading-relaxed transition-opacity duration-300 ${isFocused ? 'block' : 'hidden'}`}>
            {description}
          </p>

        
        </div>
      </div>
    );
  };


  return (
    <section className="relative w-full pt-32 pb-48 px-6 bg-[#1a1a1a] min-h-[90vh] overflow-hidden" dir={isRTL ? "rtl" : "ltr"}>
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-[#1a1a1a] to-[#1a1a1a] z-10"></div>

      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        
        {/* Header and Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-24">
          <div className='mb-8 lg:mb-0'>
            <h2 className="text-5xl md:text-7xl font-extrabold uppercase tracking-tight">
              {isArabic ? "خدماتنا" : "Our Services"}
              <span className='text-[#ffd17a]'>.</span>
            </h2>
            <h3 className='text-3xl font-bold text-gray-400 mt-2'>
                {isArabic ? "اختيارات متعددة" : "Multiple Choices"}
            </h3>
          </div>

          {/* Navigation Controls (Arrows and Dots) */}
          <div className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
            {/* Arrows */}
            <button 
              onClick={goToPrev} 
              className="p-3 rounded-full bg-white/10 hover:bg-[#ffd17a] transition-colors duration-300 group"
              aria-label={isArabic ? "السابق" : "Previous"}
            >
              <ArrowLeft size={20} className={`text-white group-hover:text-black ${isRTL ? 'transform rotate-180' : ''}`} />
            </button>

            {/* Dots */}
            {servicesDataSorted.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  activeIndex === index ? 'bg-[#ffd17a]' : 'bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`${isArabic ? "انتقال إلى الخدمة رقم" : "Go to service"} ${index + 1}`}
              />
            ))}

            <button 
              onClick={goToNext} 
              className="p-3 rounded-full bg-white/10 hover:bg-[#ffd17a] transition-colors duration-300 group"
              aria-label={isArabic ? "التالي" : "Next"}
            >
              <ArrowRight size={20} className={`text-white group-hover:text-black ${isRTL ? 'transform rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* 3D Carousel Container */}
      <div className="relative w-full h-[400px] mt-10 z-20" style={{ perspective: '1200px' }}>
        {transformedCards.map((service) => (
          <Card key={service.id} service={service} style={service.style} />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;