"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Quote, ChevronLeft, ChevronRight, Star, ArrowRight, MessageSquarePlus } from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";

/* ================= CONFIG ================= */
const CONFIG = {
  colors: {
    gold: "#ffd17a",
    dark: "#0d0d0d",
    card: "#161616",
  },
  anim: "cubic-bezier(0.23, 1, 0.32, 1)", // "Quart" ease-out for luxury feel
};

const DEFAULT_REVIEWS = [
  { id: 1, name: "Sarah Johnson", designation: "CEO, TechFlow", review: "The attention to detail and creative solutions provided were exactly what we needed to scale our business.", avatar: "" },
  { id: 2, name: "Mohammed Al-Rashid", designation: "Founder, Vision2030", review: "Professional, timely, and incredibly skilled. They transformed our digital presence completely.", avatar: "" },
  { id: 3, name: "Emily Chen", designation: "Marketing Director", review: "Exceptional service! The team went above and beyond to ensure our requirements were met perfectly.", avatar: "" },
  { id: 4, name: "James Wilson", designation: "CTO, StartUp Inc", review: "Code quality is top-notch. Highly recommended for anyone looking for scalable web solutions.", avatar: "" },
];

export default function SmoothReviews() {
  const pathname = usePathname();
  const isArabic = pathname?.startsWith("/ar");

  // State
  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(1);
  
  // Refs for Direct DOM Manipulation (The secret to 60fps)
  const trackRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const currentTranslate = useRef(0);
  const prevTranslate = useRef(0);
  const animationID = useRef(null);

  // Fetch Data
  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch("/api/reviews");
        const json = await res.json();
        if (json.data && json.data.length > 0) setReviews(json.data);
      } catch (err) {
        console.error("Reviews load error", err);
      }
    }
    fetchReviews();
  }, []);

  // Responsive Handler
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setItemsPerView(3);
      else if (window.innerWidth >= 768) setItemsPerView(2);
      else setItemsPerView(1);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, reviews.length - itemsPerView);

  // Smooth Slide Function
  const slideTo = useCallback((index) => {
    let newIndex = index;
    if (newIndex < 0) newIndex = 0;
    if (newIndex > maxIndex) newIndex = maxIndex;

    setCurrentIndex(newIndex);
    
    // Calculate percentage to move
    const percentage = newIndex * -(100 / itemsPerView);
    prevTranslate.current = percentage;
    currentTranslate.current = percentage;

    if (trackRef.current) {
      trackRef.current.style.transition = `transform 0.8s ${CONFIG.anim}`;
      trackRef.current.style.transform = `translate3d(${percentage}%, 0, 0)`;
    }
  }, [maxIndex, itemsPerView]);

  const next = () => slideTo(currentIndex + 1);
  const prev = () => slideTo(currentIndex - 1);

  /* ================= PHYSICS ENGINE (DRAG) ================= */
  // We use refs instead of state here to prevent re-renders during drag

  const touchStart = (clientX) => {
    isDragging.current = true;
    startX.current = clientX;
    
    // Disable transition for instant follow
    if (trackRef.current) {
      trackRef.current.style.transition = "none";
    }
  };

  const touchMove = (clientX) => {
    if (!isDragging.current) return;
    
    const currentX = clientX;
    const diff = currentX - startX.current;
    
    // Convert pixels to approximate percentage for smooth tracking
    // We assume track width is roughly window width * (totalItems / itemsPerView)
    // But for a simple feel, we use a fixed sensitivity factor
    const sensitivity = itemsPerView === 1 ? 0.2 : 0.1; 
    const diffPercent = diff * sensitivity;

    currentTranslate.current = prevTranslate.current + diffPercent;

    if (trackRef.current) {
       trackRef.current.style.transform = `translate3d(${currentTranslate.current}%, 0, 0)`;
    }
  };

  const touchEnd = () => {
    isDragging.current = false;
    const moved = currentTranslate.current - prevTranslate.current;
    const threshold = 5; // Sensitivity threshold

    if (moved < -threshold) next();
    else if (moved > threshold) prev();
    else slideTo(currentIndex); // Snap back
  };

  return (
    <section 
      className="relative w-full py-28 px-4 bg-[#0d0d0d] overflow-hidden select-none"
      dir="ltr" // Force LTR container for math consistency
    >
      {/* Background Decor (Subtle Glow) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#ffd17a] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* === HEADER === */}
        <div 
          className="text-center mb-20" 
          dir={isArabic ? "rtl" : "ltr"}
        >
          <span className="text-[#ffd17a] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
            {isArabic ? "آراء العملاء" : "Testimonials"}
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-white tracking-tight leading-tight">
            {isArabic ? "ثقة" : "Trusted by"}{" "}
            <span className="text-[#ffd17a] font-serif italic">{isArabic ? "شركائنا" : "Visionaries"}</span>
            <br />
            {isArabic ? "حول العالم" : "Worldwide."}
          </h2>
        </div>

        {/* === SLIDER === */}
        <div className="relative group mb-24">
          
          {/* Navigation Buttons */}
          <div className="absolute -top-14 right-0 hidden md:flex gap-2">
            <button 
              onClick={isArabic ? next : prev}
              disabled={currentIndex === 0}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#ffd17a] hover:border-[#ffd17a] transition-all hover:scale-105 disabled:opacity-20 disabled:hover:scale-100 disabled:border-white/10 disabled:text-white/20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={isArabic ? prev : next}
              disabled={currentIndex === maxIndex}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#ffd17a] hover:border-[#ffd17a] transition-all hover:scale-105 disabled:opacity-20 disabled:hover:scale-100 disabled:border-white/10 disabled:text-white/20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Track */}
          <div 
            className="overflow-hidden w-full cursor-grab active:cursor-grabbing"
            onTouchStart={(e) => touchStart(e.touches[0].clientX)}
            onTouchMove={(e) => touchMove(e.touches[0].clientX)}
            onTouchEnd={touchEnd}
            onMouseDown={(e) => touchStart(e.clientX)}
            onMouseMove={(e) => isDragging.current && touchMove(e.clientX)}
            onMouseUp={touchEnd}
            onMouseLeave={() => isDragging.current && touchEnd()}
          >
            <div
              ref={trackRef}
              className="flex will-change-transform"
              style={{ transform: `translate3d(0, 0, 0)` }}
            >
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="flex-shrink-0 px-3 md:px-4"
                  style={{ width: `${100 / itemsPerView}%` }}
                >
                  <div 
                    className="h-full bg-[#161616] p-8 md:p-12 border border-white/5 hover:border-[#ffd17a]/30 transition-colors duration-500 relative group rounded-sm"
                    dir={isArabic ? "rtl" : "ltr"}
                  >
                    {/* Hover Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#ffd17a]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <Quote className="text-[#ffd17a] mb-8 opacity-40 group-hover:opacity-100 transition-opacity duration-500" size={28} />
                    
                    <p className="text-[#e5e5e5] text-lg md:text-xl leading-relaxed font-light mb-10 min-h-[100px]">
                      "{review.review}"
                    </p>

                    <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                        {review.avatar ? (
                            <Image 
                                src={review.avatar} 
                                alt={review.name} 
                                width={50} 
                                height={50} 
                                className="rounded-full object-cover ring-2 ring-[#ffd17a]/20"
                            />
                        ) : (
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ffd17a] to-[#b38b40] text-black flex items-center justify-center font-bold text-lg shadow-lg">
                                {review.name.charAt(0)}
                            </div>
                        )}
                        <div className="flex flex-col">
                            <span className="text-white font-medium tracking-wide">{review.name}</span>
                            <span className="text-white/40 text-sm font-light">{review.designation}</span>
                        </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* === SUBMIT REVIEW CTA === */}
        <div 
            className="w-full relative overflow-hidden bg-[#161616] border border-white/5 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 rounded-sm group"
            dir={isArabic ? "rtl" : "ltr"}
        >
            {/* Background Line Animation */}
            <div className="absolute bottom-0 left-0 h-[1px] w-full bg-[#ffd17a] scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left ease-out" />

            <div className="max-w-xl text-center md:text-start z-10">
                <h3 className="text-2xl md:text-3xl text-white font-light mb-3">
                    {isArabic ? "هل كانت تجربتك مميزة؟" : "Had a great experience?"}
                </h3>
                <p className="text-white/40 font-light">
                    {isArabic ? "شاركنا رأيك وساعد الآخرين في اتخاذ القرار." : "Share your story and help others make the right choice."}
                </p>
            </div>

            <a 
                href={isArabic ? "/ar/review" : "/en/review"}
                className="group/btn relative inline-flex items-center gap-3 px-8 py-4 bg-[#ffd17a] text-black font-medium overflow-hidden transition-transform active:scale-95"
            >
                <span className="relative z-10 flex items-center gap-2">
                   <MessageSquarePlus size={20} strokeWidth={1.5} />
                   {isArabic ? "أضف تقييمك" : "Submit Review"}
                </span>
                {/* Button Hover Overlay */}
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />
            </a>
        </div>

      </div>
    </section>
  );
}