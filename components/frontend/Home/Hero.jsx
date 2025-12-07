"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, TrendingUp } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

const Hero = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith('/ar');

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setTimeout(() => setIsAnimating(false), 1000);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setTimeout(() => setIsAnimating(false), 1000);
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

  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className="relative w-full h-[70vh] md:h-screen overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="absolute top-0 left-0 w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
            }`}
          >
            <Image
              src={slide.image}
              fill
              className="object-cover"
              alt={slide.title}
            />
          </div>
        ))}
      </div>

      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-20" />

      <div className="relative z-30 mt-14 md:mt-10 flex flex-col items-center justify-center h-full text-white">
        <h1 className="sr-only">
          {isArabic
            ? "خدمات الأعمال للشركات في السعودية | كرييتيف مارك"
            : "Business Services for Companies in Saudi Arabia | Creativemark"}
        </h1>

        <div className="text-center space-y-8 max-w-5xl mx-auto px-4">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`space-y-6 transition-all duration-1000 ${
                index === currentSlide
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8 absolute'
              }`}
            >
              <h3 className="text-3xl md:text-8xl font-bold uppercase leading-none">
                {slide.title}
                <span className="block text-xl md:text-4xl font-light mt-6" style={{ color: '#ffd17a' }}>
                  {slide.subtitle}
                </span>
              </h3>

              <p className="text-base md:text-xl text-gray-200 font-light uppercase">
                {slide.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex gap-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => !isAnimating && setCurrentSlide(index)}
            className={`w-2 h-2 transition-all duration-300 ${
              index === currentSlide ? 'w-8 h-2' : 'hover:opacity-75'
            }`}
            style={{ backgroundColor: index === currentSlide ? '#ffd17a' : 'rgba(255, 255, 255, 0.5)' }}
          />
        ))}
      </div>
    </header>
  );
};

export default Hero;
