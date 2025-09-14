"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";

const flagsData = [
  { id: "saudi-arabia", name: "Saudi Arabia", flagImage: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Flag_of_Saudi_Arabia.svg" },
  { id: "united-arab-emirates", name: "United Arab Emirates", flagImage: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_the_United_Arab_Emirates.svg" },
  { id: "kuwait", name: "Kuwait", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/kw.svg" },
  { id: "qatar", name: "Qatar", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/qa.svg" },
  { id: "bahrain", name: "Bahrain", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bh.svg" },
  { id: "oman", name: "Oman", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/om.svg" },
  { id: "united-kingdom", name: "United Kingdom", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gb.svg" },
  { id: "usa", name: "USA", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/us.svg" },
  { id: "turkey", name: "Turkey", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tr.svg" },
  { id: "yemen", name: "Yemen", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ye.svg" },
  { id: "canada", name: "Canada", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ca.svg" },
  { id: "malaysia", name: "Malaysia", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/my.svg" },
  { id: "china", name: "China", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cn.svg" },
  { id: "egypt", name: "Egypt", flagImage: "https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/eg.svg" },
];

const CountryFlagsSection = () => {
  const { t, i18n } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const totalCards = flagsData.length;
  const carouselRef = useRef(null);
  const intervalRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);

  const isRTL = i18n.dir() === 'rtl';

  const startAutoSlide = () => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prevIndex) => prevIndex + 1);
    }, 3000);
  };

  const stopAutoSlide = () => {
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, [isRTL]); // Added isRTL to dependency array to reset the timer on direction change

  useEffect(() => {
    if (activeIndex >= totalCards) {
      setTimeout(() => {
        if (carouselRef.current) {
          carouselRef.current.style.transition = "none";
          setActiveIndex(0);
        }
      }, 700);
    }
  }, [activeIndex, totalCards]);

  const getTransformValue = () => {
    if (!carouselRef.current) return "translateX(0)";
    const cardElement = carouselRef.current.querySelector(".flag-card");
    if (!cardElement) return "translateX(0)";

    const cardWidth = cardElement.offsetWidth;
    const gap = 0;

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
    if (carouselRef.current) {
      carouselRef.current.style.transition = "none";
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

    const swipeThreshold = 50;
    
    // Adjust swipe logic for RTL
    if ((!isRTL && dragDelta < -swipeThreshold) || (isRTL && dragDelta > swipeThreshold)) {
      setActiveIndex((prevIndex) => prevIndex + 1);
    } else if ((!isRTL && dragDelta > swipeThreshold) || (isRTL && dragDelta < -swipeThreshold)) {
      setActiveIndex((prevIndex) => (prevIndex === 0 ? totalCards - 1 : prevIndex - 1));
    }
    
    setDragDelta(0);
    startAutoSlide();

    if (carouselRef.current) {
      carouselRef.current.style.transition = "transform 700ms ease-in-out";
    }
  };

  const handleTransitionEnd = () => {
    if (activeIndex >= totalCards) {
      if (carouselRef.current) {
        carouselRef.current.style.transition = "transform 700ms ease-in-out";
      }
    }
  };

  return (
    <section 
      className="relative w-full py-20 px-6 bg-[#1a1a1a] min-h-[600px] flex flex-col justify-center items-center overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"} // Set the direction of the section
    >
      {/* Background Dots/Grid */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(#ffffff33 1px, transparent 1px), radial-gradient(#ffffff33 1px, transparent 1px)`,
          backgroundSize: `40px 40px`,
          backgroundPosition: `0 0, 20px 20px`,
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto text-white">
        <h2
          className="text-5xl md:text-6xl font-bold text-center mb-16"
          style={{ color: "#ffd17a" }}
        >
          {t("countries")}
        </h2>

        {/* Carousel Container */}
        <div className="relative w-full">
          <div className="w-full overflow-hidden">
            <div
              ref={carouselRef}
              className={`flex ${
                isDragging ? "" : "transition-transform duration-700 ease-in-out"
              }`}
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
              {[...flagsData, ...flagsData].map((flag, index) => (
                <div
                  key={`${flag.id}-${index}`}
                  className="relative flex-shrink-0 w-[200px] h-[120px] flex flex-col items-center transition-transform duration-300 ease-in-out hover:scale-105 cursor-pointer overflow-hidden flag-card"
                >
                  <div className="relative w-full h-full overflow-hidden group flex items-center justify-center bg-white/5 ">
                    <Image
                      src={flag.flagImage}
                      alt={flag.name}
                      width={120}
                      height={100}
                      className="object-contain max-w-[180px] max-h-[100px]"
                    />
                    {/* Overlay with Text */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <h3 className="text-xl font-semibold text-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-100 scale-90">
                        {flag.name}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center items-center mt-12 space-x-2">
          {flagsData.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300
                ${
                  activeIndex % totalCards === index
                    ? "bg-[#ffd17a] w-5"
                    : "bg-gray-500"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountryFlagsSection;