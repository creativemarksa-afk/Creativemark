"use client";

import React from 'react';
import { Briefcase, Globe, Landmark, DollarSign, Users, TrendingUp, Award, Home, ArrowRight } from 'lucide-react';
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
    category: "04" // Updated category number based on image layout flow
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
    category: "02" // Updated category number based on image layout flow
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
    category: "07" // Updated category number based on image layout flow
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
    category: "05" // Updated category number based on image layout flow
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
    category: "08" // Retained category number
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
    category: "03" // New Placeholder: Used to fill the grid layout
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
    category: "10" // Retained category number
  }
];

// Sort the data based on the category number to match the image grid flow (01, 02, 03, 04, 05, 06...)
const servicesDataSorted = servicesDataRaw.sort((a, b) => 
  parseInt(a.category, 10) - parseInt(b.category, 10)
);


const ServicesSection = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const isRTL = isArabic;

  // Since there is no carousel, activeIndex is not needed, but we can simulate a 'focused' state
  // by using a hover state on the card.

  return (
    <section className="relative w-full py-32 px-6 bg-[#1a1a1a] min-h-[80vh] overflow-hidden" dir={isRTL ? "rtl" : "ltr"}>
      
      {/* Static Background Effect: Subtle internal gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-black/90 z-10"></div>

      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        
        {/* Header - Simplified for static view */}
        <div className="flex flex-col md:flex-row md:items-center justify-start mb-20">
          <h2 className="text-5xl md:text-7xl font-extrabold uppercase tracking-tight mb-4 md:mb-0">
            {isArabic ? "خدماتنا" : "Our Services"}
            <span className='text-[#ffd17a]'>.</span>
          </h2>
        </div>

        {/* Grid Layout (Replaces Carousel) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesDataSorted.map((service, index) => {
            const IconComponent = service.icon;

            return (
              <div key={service.id}
                // Removed all active/currentIndex classes and replaced them with group-hover
                className={`service-card flex-shrink-0 bg-[#242021] border border-gray-800 overflow-hidden cursor-pointer 
                  transition-all  duration-300 group hover:border-[#ffd17a] hover:shadow-xl hover:shadow-black/50`}
              >
                
                {/* Image Area - Sharp, clean look */}
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={isArabic ? service.title.ar : service.title.en} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" 
                  />
                  
                  {/* Top Right Category Number and Icon - similar to image, but cleaner */}
                  <div className={`absolute top-0 ${isRTL ? 'left-0' : 'right-0'} bg-black/50 backdrop-blur-sm px-3 py-1.5 flex items-center space-x-2 
                    ${isRTL ? 'flex-row-reverse' : 'flex-row'}`} 
                  >
                    <span className={`text-xl font-bold transition-colors duration-300 group-hover:text-[#ffd17a] text-gray-300`}>
                      {service.category}
                    </span>
                    <IconComponent size={18} className="text-[#ffd17a]" />
                  </div>
                </div>
                
                {/* Content Area */}
                <div className="relative p-6 border-b border-gray-700/50">
                  <h3 className={`text-xl font-bold mb-3 transition-colors duration-300 group-hover:text-[#ffd17a] text-gray-200 line-clamp-2`}>
                    {isArabic ? service.title.ar : service.title.en}
                  </h3>
                  <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                    {isArabic ? service.description.ar : service.description.en}
                  </p>
                </div>

                {/* Footer/CTA Area - Clean, Gold Accent */}
                <div className="p-6 pt-4 relative">
                    {/* Underline accent on hover */}
                    <div className={`absolute ${isRTL ? 'right-6' : 'left-6'} top-0 h-0.5 bg-[#ffd17a] transition-all duration-300 ease-out 
                        w-0 group-hover:w-1/4`} 
                    />
                    <button className="flex items-center text-sm uppercase tracking-wider transition-colors duration-300 text-gray-400 group-hover:text-[#ffd17a]">
                      {isArabic ? "اكتشف الخدمة" : "Explore Service"}
                      <ArrowRight size={14} className={`ml-2 transition-transform duration-300 ${isRTL ? 'transform rotate-180' : ''} group-hover:translate-x-1`} />
                    </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;