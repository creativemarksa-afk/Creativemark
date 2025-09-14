"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Raw data with translation keys
const servicesDataRaw = [
  {
    id: 'business-consulting',
    titleKey: 'business-consulting-title',
    descriptionKey: 'business-consulting-desc',
    image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757761938/Business_Consulting-min_didszs.png',
    category: '01'
  },
  {
    id: 'feasibility-studies',
    titleKey: 'feasibility-studies-title',
    descriptionKey: 'feasibility-studies-desc',
    image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757761969/Feasibility_Studies-min_uarpf9.png',
    category: '02'
  },
  {
    id: 'creative-design',
    titleKey: 'creative-design-title',
    descriptionKey: 'creative-design-desc',
    image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757761940/Creative_Design-min_a2tkr8.png',
    category: '03'
  },
  {
    id: 'digital-marketing',
    titleKey: 'digital-marketing-title',
    descriptionKey: 'digital-marketing-desc',
    image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757761939/digital_marketing-min_pxswrn.png',
    category: '04'
  },
];

const ServicesSection = () => {
  const { t, i18n } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const carouselRef = useRef(null);
  const intervalRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);

  // Use useMemo to prevent re-creation on every render
  const servicesData = useMemo(() => servicesDataRaw.map(service => ({
    ...service,
    title: t(service.titleKey),
    description: t(service.descriptionKey),
  })), [t]);

  const totalCards = servicesData.length;
  const isRTL = i18n.dir() === 'rtl';

  const startAutoSlide = () => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => prev + 1);
      }, 3000);
    }
  };

  const stopAutoSlide = () => clearInterval(intervalRef.current);

  useEffect(() => {
    stopAutoSlide(); // Clear the old interval first
    startAutoSlide(); // Start a new one with the current state
    return () => stopAutoSlide();
  }, [isPlaying, isRTL]); // Added isRTL to dependency array

  useEffect(() => {
    if (activeIndex >= totalCards) {
      setTimeout(() => {
        if (carouselRef.current) {
          carouselRef.current.style.transition = 'none';
          setActiveIndex(0);
        }
      }, 700);
    }
  }, [activeIndex, totalCards]);

  const getTransformValue = () => {
    if (!carouselRef.current) return 'translateX(0)';
    const cardElement = carouselRef.current.querySelector('.service-card');
    if (!cardElement) return 'translateX(0)';

    const cardWidth = cardElement.offsetWidth;
    const gap = 32;
    
    // Adjust transform based on direction
    let baseTransform = -activeIndex * (cardWidth + gap);
    if (isRTL) {
      baseTransform = activeIndex * (cardWidth + gap);
    }

    const liveTransform = baseTransform + dragDelta;
    return `translateX(${liveTransform}px)`;
  };

  const handleDragStart = (e) => {
    stopAutoSlide();
    setIsDragging(true);
    setDragStartX(e.touches ? e.touches[0].clientX : e.clientX);
    if (carouselRef.current) carouselRef.current.style.transition = 'none';
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    const currentX = e.touches ? e.touches[0].clientX : e.clientX;
    setDragDelta(currentX - dragStartX);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const swipeThreshold = 50;
    
    // Invert swipe logic for RTL
    if ((!isRTL && dragDelta < -swipeThreshold) || (isRTL && dragDelta > swipeThreshold)) {
      setActiveIndex((prev) => prev + 1);
    } else if ((!isRTL && dragDelta > swipeThreshold) || (isRTL && dragDelta < -swipeThreshold)) {
      setActiveIndex((prev) => (prev === 0 ? totalCards - 1 : prev - 1));
    }

    setDragDelta(0);
    startAutoSlide();
    if (carouselRef.current) carouselRef.current.style.transition = 'transform 700ms ease-in-out';
  };

  const handleDotClick = (index) => {
    stopAutoSlide();
    setActiveIndex(index);
    startAutoSlide();
  };

  const togglePlayPause = () => setIsPlaying(!isPlaying);

  const activeService = servicesData[activeIndex % totalCards];

  return (
    <section 
      className="relative w-full py-24 px-6 bg-[#1a1a1a] min-h-screen overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"} // Add this line to set the direction
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0 transition-all duration-1000 ease-out"
        style={{ backgroundImage: `url(${activeService.image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10 transition-opacity duration-1000" />

      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        {/* Header */}
        <div className="flex items-center justify-between mb-20">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-1 bg-[#ffd17a]" />
              <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">{t("our_services")}</span>
            </div>
            <h2 className="text-4xl md:text-8xl font-bold uppercase tracking-tight" style={{ color: '#ffd17a' }}>
              {t("our_services")}
            </h2>
          </div>
          <button
            onClick={togglePlayPause}
            className="w-12 h-12 bg-[#ffd17a] text-black flex items-center justify-center transition-opacity hover:opacity-80"
          >
            <Play size={16} className={isPlaying ? 'animate-pulse' : ''} />
          </button>
        </div>

        {/* Carousel */}
        <div className="w-full overflow-hidden">
          <div
            ref={carouselRef}
            className={`flex gap-8 ${isDragging ? '' : 'transition-transform duration-700 ease-in-out'}`}
            style={{ transform: getTransformValue() }}
            onMouseDown={handleDragStart}
            onMouseMove={handleDragMove}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={handleDragStart}
            onTouchMove={handleDragMove}
            onTouchEnd={handleDragEnd}
          >
            {[...servicesData, ...servicesData].map((service, index) => (
              <div
                key={`${service.id}-${index}`}
                className="relative group cursor-pointer flex-shrink-0 w-full md:w-[calc(50%-16px)] lg:w-[calc(25%-24px)] service-card min-h-[400px]"
              >
                <div className="relative bg-[#242021] border border-gray-700 h-full overflow-hidden transition-all duration-500 group-hover:bg-[#2a2a2a] group-hover:border-[#ffd17a]">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#242021] to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                    <div className="absolute top-6 right-6 text-4xl font-bold text-[#ffd17a] opacity-70">{service.category}</div>
                  </div>
                  {/* Content */}
                  <div className="p-6 flex flex-col h-full justify-between">
                    <div>
                      <div className="text-xs text-gray-400 uppercase tracking-widest mb-2">{service.title}</div>
                      <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">{service.description}</p>
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-600">
                      <button className="text-[#ffd17a] text-sm font-medium uppercase tracking-wider hover:opacity-80 transition-opacity">
                        Learn More →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center items-center mt-12 space-x-3">
          {servicesData.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`transition-all duration-300 ${activeIndex % totalCards === index ? 'w-12 h-2 bg-[#ffd17a]' : 'w-2 h-2 rounded-full bg-gray-500 hover:bg-gray-400'}`}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from { width: 0% }
          to { width: 100% }
        }
      `}</style>
    </section>
  );
};

export default ServicesSection;