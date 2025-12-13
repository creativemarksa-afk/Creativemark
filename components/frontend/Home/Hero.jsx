"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, TrendingUp, ArrowLeft, ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

const Hero = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith('/ar');
  const isRTL = isArabic;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(null);

  // Define a set of subtle gradient colors for creative background transitions
  const gradientColors = [
    'from-black/40 via-black/20 to-black/50', // Default
    'from-gray-900/40 via-gray-900/20 to-black/50',
    'from-neutral-900/40 via-black/20 to-neutral-900/50',
    'from-black/40 via-gray-900/20 to-black/40',
  ];

  const slides = [
    {
      image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757755082/skyscrapper_riyadh_x0uigf.png',
      title: isArabic ? "استشارات الأعمال" : "Business Consulting",
      subtitle: isArabic ? "نصائح استراتيجية" : "Strategic Advice",
      description: isArabic ? "استراتيجيات عملية للوصول إلى أهدافك." : "Practical strategies to reach your goals."
    },
    {
      image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757755927/riyadh_3-min_mx99ri.png',
      title: isArabic ? "دراسات الجدوى" : "Feasibility Studies",
      subtitle: isArabic ? "رؤى مبنية على البيانات" : "Data-Driven Insights",
      description: isArabic ? "رؤى دقيقة لمشاريع مستدامة." : "Accurate insights for sustainable projects."
    },
    {
      image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png',
      title: isArabic ? "حلول مخصصة" : "Customized Solutions",
      subtitle: isArabic ? "خدمات مصممة خصيصًا" : "Tailored Services",
      description: isArabic ? "خدمات مصممة لتلبية احتياجات مشروعك." : "Tailored services for your business needs."
    },
    {
      image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757756597/riyadh_6-min_oprfz1.png',
      title: isArabic ? "شبكة عالمية" : "Global Network",
      subtitle: isArabic ? "روابط دولية" : "Worldwide Connections",
      description: isArabic ? "علاقات وشراكات مع مستثمرين حول العالم." : "Connections with partners and investors worldwide."
    }
  ];

  // Set transition duration to 1200ms (1.2 seconds) for smoother feel
  const TRANSITION_DURATION = 1200; 
  const AUTO_PLAY_INTERVAL = 4000; // Auto-play every 4 seconds

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setTimeout(() => setIsAnimating(false), TRANSITION_DURATION);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setTimeout(() => setIsAnimating(false), TRANSITION_DURATION);
    }
  };

  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX);

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const difference = touchStart - e.changedTouches[0].clientX;
    const swipeThreshold = 50;

    if (difference > swipeThreshold) nextSlide();
    else if (difference < -swipeThreshold) prevSlide();

    setTouchStart(null);
  };

  // Autoplay effect
  useEffect(() => {
    const interval = setInterval(nextSlide, AUTO_PLAY_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  // Get current slide content safely
  const currentContent = slides[currentSlide];

  return (
    <header
      className="relative w-full h-[80vh] md:h-screen overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* 1. Background Images (Layer 1) */}
      <div className="absolute top-0 left-0 w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full transition-all ease-in-out ${
              // Slower image transition: 1200ms
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
            style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
          >
            <Image
              src={slide.image}
              fill
              // Ensure object-cover is used for responsiveness
              className="object-cover" 
              alt={slide.title}
              // Add priority for first image for LCP optimization
              priority={index === 0} 
            />
          </div>
        ))}
      </div>

      {/* 2. Overlay Gradient (Layer 2) - Dynamic smooth transition */}
      <div 
        className={`absolute top-0 left-0 w-full h-full bg-gradient-to-b ${gradientColors[currentSlide % gradientColors.length]} z-20 transition-colors ease-in-out`} 
        style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
      />

      {/* 3. Text Content and Navigation (Layer 3) */}
      <div className="relative z-30 flex flex-col items-center justify-center h-full text-white px-4 md:px-0">
        <h1 className="sr-only">
          {isArabic
            ? "خدمات الأعمال للشركات في السعودية | كرييتيف مارك"
            : "Business Services for Companies in Saudi Arabia | Creativemark"}
        </h1>

        <div className="text-center space-y-8 max-w-5xl mx-auto">
            {/* Title Block - Always visible container for smooth transition */}
            <div className='relative w-full h-40 md:h-64'> 
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-all ease-in-out text-white ${
                            // Use a slower duration for text transition
                            index === currentSlide
                                ? 'opacity-100 translate-y-0'
                                : 'opacity-0 translate-y-12' 
                        }`}
                        style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
                    >
                        <h3 className="text-4xl md:text-8xl font-extrabold uppercase leading-none">
                            {slide.title}
                        </h3>
                        <span className="block text-xl md:text-4xl font-light mt-4" style={{ color: '#ffd17a' }}>
                            {slide.subtitle}
                        </span>
                    </div>
                ))}
            </div>


            {/* Description and CTA */}
            <div className='max-w-3xl mx-auto'>
                <p className="text-base md:text-xl text-gray-300 font-light uppercase mb-8">
                    {currentContent.description}
                </p>

               
            </div>
        </div>
      </div>

      {/* 4. Controls/Navigation (Layer 4) */}
      <div className="absolute bottom-8 w-full z-30">
        <div className='max-w-7xl mx-auto px-4 flex justify-between items-center'>
            
            {/* Prev Button */}
            <button 
                onClick={prevSlide}
                className="p-3 bg-white/10 hover:bg-[#ffd17a] transition-colors duration-300 rounded-full"
                aria-label={isArabic ? "الشريحة السابقة" : "Previous Slide"}
            >
                <ArrowLeft size={24} className={`text-white transition-colors duration-300 hover:text-black ${isRTL ? 'transform rotate-180' : ''}`} />
            </button>
            
            {/* Indicators */}
            <div className="flex gap-3 md:gap-4">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => !isAnimating && setCurrentSlide(index)}
                        className={`transition-all duration-500 rounded-full ${
                            index === currentSlide ? 'w-8 h-2' : 'w-2 h-2 hover:opacity-75'
                        }`}
                        style={{ backgroundColor: index === currentSlide ? '#ffd17a' : 'rgba(255, 255, 255, 0.4)' }}
                        aria-label={`${isArabic ? "انتقال إلى الشريحة" : "Go to slide"} ${index + 1}`}
                    />
                ))}
            </div>

            {/* Next Button */}
            <button 
                onClick={nextSlide}
                className="p-3 bg-white/10 hover:bg-[#ffd17a] transition-colors duration-300 rounded-full"
                aria-label={isArabic ? "الشريحة التالية" : "Next Slide"}
            >
                <ArrowRight size={24} className={`text-white transition-colors duration-300 hover:text-black ${isRTL ? 'transform rotate-180' : ''}`} />
            </button>
        </div>
      </div>
    </header>
  );
};

export default Hero;