"use client";

import React, { useState, useEffect, useRef } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import Image from "next/image";

const ClientReviewsSection = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  
  const [reviewsData, setReviewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const carouselRef = useRef(null);
  const intervalRef = useRef(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);

  const isRTL = isArabic;
  const totalCards = reviewsData.length;

  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch("/api/reviews");
        const json = await res.json();
        if (json.data) setReviewsData(json.data);
      } catch {
        // Fail silently
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  // Auto play
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, 6500);
    return () => clearInterval(intervalRef.current);
  }, [totalCards]);

  const getTransformValue = () => {
    if (!carouselRef.current || !reviewsData.length) return "translateX(0)";
    const card = carouselRef.current.querySelector(".review-card");
    if (!card) return "translateX(0)";

    const width = card.offsetWidth + 32;
    const index = activeIndex % totalCards;
    const move = index * width * (isRTL ? 1 : -1);

    return `translateX(${move + dragDelta}px)`;
  };

  const handleDragStart = (e) => {
    setIsDragging(true);
    setDragStartX(e.touches?.[0].clientX ?? e.clientX);
    carouselRef.current.style.transition = "none";
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    const x = e.touches?.[0].clientX ?? e.clientX;
    setDragDelta(x - dragStartX);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    const threshold = 60;

    if ((!isRTL && dragDelta < -threshold) || (isRTL && dragDelta > threshold)) {
      setActiveIndex((prev) => prev + 1);
    } else if ((!isRTL && dragDelta > threshold) || (isRTL && dragDelta < -threshold)) {
      setActiveIndex((prev) => (prev === 0 ? totalCards - 1 : prev - 1));
    }

    setDragDelta(0);
    carouselRef.current.style.transition = "transform 750ms ease-in-out";
  };

  if (loading) return (
    <div className="py-48 text-center text-[#ffd17a] text-xl">Loading...</div>
  );

  return (
    <section
      className="relative w-full py-20 px-6 bg-[#111] text-white overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >

      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#ffd17a]/10 border border-[#ffd17a]/30 rounded-full">
          <Star size={18} className="text-[#ffd17a]" fill="currentColor" />
          <span className="text-[#ffd17a] text-sm font-medium">
            {isArabic ? "آراء العملاء" : "Client Testimonials"}
          </span>
        </div>

        <h2 className="mt-6 text-4xl md:text-5xl font-bold">
          {isArabic ? "ماذا يقول عملاؤنا؟" : "What Our Clients Say"}
        </h2>

        <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
          {isArabic 
            ? "آراء واقعية من عملائنا الذين حققوا نتائج مميزة."
            : "Real feedback from real clients who experienced outstanding results."
          }
        </p>
      </div>

      {/* Carousel */}
      <div className="relative flex items-center justify-center">
        
        {/* Prev Button */}
        <button
          onClick={() => setActiveIndex(p => p === 0 ? totalCards - 1 : p - 1)}
          className="absolute left-0 md:-left-10 p-3 bg-[#222] text-[#ffd17a] rounded-full hover:bg-[#ffd17a] hover:text-black transition"
        >
          {isRTL ? <ChevronRight /> : <ChevronLeft />}
        </button>

        {/* Reviews Wrapper */}
        <div className="overflow-hidden w-full max-w-6xl">
          <div
            ref={carouselRef}
            className={`flex gap-8 transition-transform duration-700 ease-in-out ${isRTL ? "flex-row-reverse" : ""}`}
            style={{ transform: getTransformValue() }}
            onMouseDown={handleDragStart}
            onMouseMove={handleDragMove}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={handleDragStart}
            onTouchMove={handleDragMove}
            onTouchEnd={handleDragEnd}
          >
            {reviewsData.map((review) => (
              <div key={review.id}
                className="review-card flex-shrink-0 w-[90%] md:w-[48%] lg:w-[32%] p-8 bg-[#1a1a1a] border border-gray-700 rounded-xl shadow-xl"
              >
                <Quote size={35} className="text-[#ffd17a] opacity-70 mb-4" />

                <p className="text-sm md:text-lg text-gray-300 leading-relaxed min-h-[100px]">
                  “{review.review}”
                </p>

                {/* Profile */}
                <div className="flex items-center gap-4 mt-6 border-t border-gray-700 pt-6">
                  {review.avatar ? (
                    <Image
                      src={review.avatar}
                      alt={`${review.clientName || review.name} avatar`}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#ffd17a]/50"
                    />
                  ) : (
                    <div className="w-14 h-14 flex justify-center items-center bg-[#ffd17a] text-black font-bold rounded-full">
                      {(review.clientName || review.name)?.[0]}
                    </div>
                  )}

                  <div className={`${isRTL ? "text-right" : "text-left"}`}>
                    <h4 className="text-lg text-[#ffd17a] font-semibold">
                      {review.clientName || review.name}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {review.designation || review.role || ""}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={() => setActiveIndex(p => p + 1)}
          className="absolute right-0 md:-right-10 p-3 bg-[#222] text-[#ffd17a] rounded-full hover:bg-[#ffd17a] hover:text-black transition"
        >
          {isRTL ? <ChevronLeft /> : <ChevronRight />}
        </button>

      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-10">
        {reviewsData.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`w-3 transition-all h-3 rounded-full ${
              activeIndex % totalCards === idx ? "bg-[#ffd17a] w-6" : "bg-gray-500"
            }`}
          />
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-12">
        <a
          href={isArabic ? "/ar/review#leave_review" : "/review#leave_review"}
          className="text-lg font-semibold text-black bg-[#ffd17a] px-12 py-4 rounded-md hover:scale-105 transition-shadow shadow-lg"
        >
          {isArabic ? "أضف رأيك" : "Leave a Review"}
        </a>
      </div>
    </section>
  );
};

export default ClientReviewsSection;
