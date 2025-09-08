"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Play } from 'lucide-react'; // Only Play icon is needed

const servicesData = [
  {
    id: 'web-design',
    title: 'تصميم وتطوير المواقع',
    englishTitle: 'Web Design & Development',
    description: 'موقعك الرقمي جاهز يصنع الانطباع الأول.',
    englishDescription: 'Your digital presence ready to make the first impression.',
    image: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: '01'
  },
  {
    id: 'voice-over',
    title: 'التعليق الصوتي',
    englishTitle: 'Voice Over Services',
    description: 'صوت يميز عملك ويوصل رسالتك بوضوح.',
    englishDescription: 'A voice that distinguishes your work and delivers your message clearly.',
    image: 'https://images.unsplash.com/photo-1557804506-66bb30ff1c7a?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: '02'
  },
  {
    id: 'photography',
    title: 'خدمات التصوير الاحترافي',
    englishTitle: 'Professional Photography',
    description: 'دع صورك تتكلم عن جودة عملك.',
    englishDescription: 'Let your images speak about the quality of your work.',
    image: 'https://images.unsplash.com/photo-1510414842594-a6157d22c53d?q=80&w=1951&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: '03'
  },
  {
    id: 'marketing',
    title: 'علاقات ممولة على جميع',
    englishTitle: 'Digital Marketing',
    description: 'لكل حملة إعلان توصلك لعمل',
    englishDescription: 'Every advertising campaign connects you to work.',
    image: 'https://images.unsplash.com/photo-1563986768603-fd2bb0ff7194?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: '04'
  },
];

const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const totalCards = servicesData.length;
  const carouselRef = useRef(null);
  const intervalRef = useRef(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);

  const startAutoSlide = () => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prevIndex) => prevIndex + 1);
      }, 3000); // 3-second slide interval
    }
  };

  const stopAutoSlide = () => {
    clearInterval(intervalRef.current);
  };

  // Auto-sliding interval and infinite loop logic
  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, [isPlaying]);

  useEffect(() => {
    if (activeIndex >= totalCards) {
      setTimeout(() => {
        if (carouselRef.current) {
          carouselRef.current.style.transition = 'none';
          setActiveIndex(0);
        }
      }, 700); // Wait for the transition to finish before snapping back
    }
  }, [activeIndex, totalCards]);

  const getTransformValue = () => {
    if (!carouselRef.current) return 'translateX(0)';
    const cardElement = carouselRef.current.querySelector('.service-card');
    if (!cardElement) return 'translateX(0)';

    const cardWidth = cardElement.offsetWidth;
    const gap = 32; // Tailwind's gap-8 is 32px

    const baseTransform = -activeIndex * (cardWidth + gap);
    const liveTransform = baseTransform + dragDelta;
    return `translateX(${liveTransform}px)`;
  };
  
  const handleDragStart = (e) => {
    stopAutoSlide();
    setIsDragging(true);
    setDragStartX(e.touches ? e.touches[0].clientX : e.clientX);
    if (carouselRef.current) {
        carouselRef.current.style.transition = 'none'; // Disable transition for smooth dragging
    }
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    const currentX = e.touches ? e.touches[0].clientX : e.clientX;
    const delta = currentX - dragStartX;
    setDragDelta(delta);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    
    const swipeThreshold = 50; // Minimum distance for a swipe to register
    if (dragDelta < -swipeThreshold) {
      setActiveIndex((prevIndex) => prevIndex + 1);
    } else if (dragDelta > swipeThreshold) {
      setActiveIndex((prevIndex) => (prevIndex === 0 ? totalCards - 1 : prevIndex - 1));
    }
    
    setDragDelta(0);
    startAutoSlide(); // Restart auto-slide after drag
    
    if (carouselRef.current) {
      carouselRef.current.style.transition = 'transform 700ms ease-in-out'; // Re-enable transition
    }
  };

  const handleTransitionEnd = () => {
    if (activeIndex >= totalCards) {
      // After snapping back to 0, ensure transition is re-enabled for next auto-slide
      if (carouselRef.current) {
        carouselRef.current.style.transition = 'transform 700ms ease-in-out';
      }
    }
  };
  
  const handleDotClick = (index) => {
    stopAutoSlide();
    setActiveIndex(index);
    startAutoSlide();
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const currentVisibleIndex = activeIndex % totalCards;
  const activeService = servicesData[currentVisibleIndex];

  return (
    <section className="relative w-full py-24 px-6 bg-[#1a1a1a] min-h-screen overflow-hidden">
      {/* Dynamic Background Image */}
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out z-0
           scale-110 opacity-100`}
        style={{ 
          backgroundImage: activeService ? `url(${activeService.image})` : 'none'
        }}
      />
      
      {/* Background Overlay with Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10 
        transition-opacity duration-1000 opacity-100`} />

      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="grid grid-cols-12 h-full">
          {Array.from({ length: 120 }, (_, i) => (
            <div
              key={i}
              className="border-r border-b border-white/10"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
        
        {/* Animated Lines */}
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#ffd17a] to-transparent opacity-30" />
        <div className="absolute bottom-1/4 right-0 w-full h-px bg-gradient-to-l from-transparent via-[#ffd17a] to-transparent opacity-30" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        {/* Header */}
        <div className="flex items-center justify-between mb-20">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-1 bg-[#ffd17a]" />
              <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">Our Services</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-bold uppercase tracking-tight" style={{ color: '#ffd17a' }}>
              Services
            </h2>
          </div>
          
          {/* Play/Pause Control */}
          <div className="flex items-center gap-4">
            <button
              onClick={togglePlayPause}
              className="w-12 h-12 bg-[#ffd17a] text-black flex items-center justify-center transition-opacity hover:opacity-80"
            >
              <Play size={16} className={isPlaying ? 'animate-pulse' : ''} />
            </button>
          </div>
        </div>

        {/* Services Carousel */}
        <div className="w-full overflow-hidden">
            <div
                ref={carouselRef}
                className={`flex gap-8 ${isDragging ? '' : 'transition-transform duration-700 ease-in-out'}`}
                style={{ transform: getTransformValue() }}
                onTransitionEnd={handleTransitionEnd}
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
                        className={`relative group cursor-pointer flex-shrink-0 w-full md:w-[calc(50%-16px)] lg:w-[calc(25%-24px)] vision-card`}
                    >
                        <div className={`relative bg-[#242021] border border-gray-700 overflow-hidden transition-all duration-500
                            ${(activeIndex % totalCards) === (index % totalCards) ? 'bg-[#2a2a2a] border-[#ffd17a]' : 'hover:bg-[#2a2a2a]'
                            }`}
                        >
                            {/* Image Section */}
                            <div className={`relative overflow-hidden transition-all duration-500 ${
                                (activeIndex % totalCards) === (index % totalCards) ? 'h-80' : 'h-48'
                            }`}>
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                                />
                                {/* Overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-t from-[#242021] to-transparent transition-opacity duration-300 ${
                                    (activeIndex % totalCards) === (index % totalCards) ? 'opacity-60' : 'opacity-80'
                                }`} />
                                {/* Category Number */}
                                <div className="absolute top-6 right-6 text-4xl font-bold text-[#ffd17a] opacity-70">
                                    {service.category}
                                </div>
                                {/* Progress Bar */}
                                {(activeIndex % totalCards) === (index % totalCards) && isPlaying && (
                                    <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
                                        <div
                                            className="h-full bg-[#ffd17a] animate-progress"
                                            style={{ animation: 'progress 3s linear infinite' }}
                                        />
                                    </div>
                                )}
                            </div>
                            {/* Content Section */}
                            <div className={`p-6 transition-all duration-300 ${
                                (activeIndex % totalCards) === (index % totalCards) ? 'pb-8' : ''
                            }`}>
                                {/* English Title (Small) */}
                                <div className="text-xs text-gray-400 uppercase tracking-widest mb-2">
                                    {service.englishTitle}
                                </div>
                                {/* Arabic Title */}
                                <h3 className={`font-bold mb-4 transition-all duration-300 ${
                                    (activeIndex % totalCards) === (index % totalCards) ? 'text-3xl text-[#ffd17a]' : 'text-xl text-white'
                                }`} dir="rtl">
                                    {service.title}
                                </h3>
                                {/* Descriptions */}
                                <div className="space-y-3">
                                    <p className={`text-gray-300 leading-relaxed transition-all duration-300 ${
                                        (activeIndex % totalCards) === (index % totalCards) ? 'text-base' : 'text-sm'
                                    }`} dir="rtl">
                                        {service.description}
                                    </p>
                                    {(activeIndex % totalCards) === (index % totalCards) && (
                                        <p className="text-sm text-gray-400 leading-relaxed">
                                            {service.englishDescription}
                                        </p>
                                    )}
                                </div>
                                {/* CTA for Active Card */}
                                {(activeIndex % totalCards) === (index % totalCards) && (
                                    <div className="mt-6 pt-6 border-t border-gray-600">
                                        <button className="text-[#ffd17a] text-sm font-medium uppercase tracking-wider hover:opacity-80 transition-opacity">
                                            Learn More →
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center items-center mt-12 space-x-3">
          {servicesData.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`transition-all duration-300 ${
                (activeIndex % totalCards) === index 
                  ? 'w-12 h-2 bg-[#ffd17a]' 
                  : 'w-2 h-2 rounded-full bg-gray-500 hover:bg-gray-400'
              }`}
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