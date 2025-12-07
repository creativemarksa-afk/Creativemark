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

  const totalCards = reviewsData.length;
  const isRTL = isArabic;

  // Fetch Reviews
  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch("/api/reviews");
        const json = await res.json();
        if (json.data) setReviewsData(json.data);
      } catch {}
      finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  // Auto Sliding
  useEffect(() => {
    if (totalCards === 0) return;
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalCards);
    }, 6500);
    return () => clearInterval(intervalRef.current);
  }, [totalCards]);

  // Drag / Swipe
  const [dragStart, setDragStart] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const next = () => setActiveIndex((prev) => (prev + 1) % totalCards);
  const prev = () =>
    setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);

  const handleDragStart = (e) => {
    setIsDragging(true);
    setDragStart(e.touches?.[0].clientX ?? e.clientX);
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    const x = e.touches?.[0].clientX ?? e.clientX;
    setDragDelta(x - dragStart);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;

    const threshold = 60;

    if (!isRTL) {
      if (dragDelta < -threshold) next();
      if (dragDelta > threshold) prev();
    } else {
      if (dragDelta > threshold) next();
      if (dragDelta < -threshold) prev();
    }

    setDragDelta(0);
    setIsDragging(false);
  };

  const getTranslate = () => {
    if (totalCards === 0) return "translateX(0)";
    const card = carouselRef.current?.querySelector(".review-card");
    if (!card) return "translateX(0)";

    const width = card.offsetWidth + 32;
    const index = ((activeIndex % totalCards) + totalCards) % totalCards;
    const move = index * width;

    return `translateX(${isRTL ? move : -move}px)`;
  };

  if (loading) {
    return (
      <div className="py-48 text-center text-[#ffd17a] text-xl">Loading...</div>
    );
  }

  return (
    <section
      className="relative w-full py-20 px-6 bg-[#111] text-white overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Section Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#ffd17a]/10 border border-[#ffd17a]/30 rounded-full">
          <Star className="text-[#ffd17a]" fill="currentColor" size={18} />
          <span className="text-[#ffd17a] text-sm font-medium">
            {isRTL ? "آراء العملاء" : "Client Testimonials"}
          </span>
        </div>

        <h2 className="mt-6 text-4xl md:text-5xl font-bold">
          {isRTL ? "ماذا يقول عملاؤنا؟" : "What Our Clients Say"}
        </h2>

        <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
          {isRTL
            ? "آراء واقعية من عملائنا الذين حققوا نتائج مميزة."
            : "Real feedback from real clients who experienced outstanding results."}
        </p>
      </div>

      {/* Carousel */}
      <div className="relative flex items-center justify-center">

        {/* Prev Button */}
        <button
          className="absolute left-0 md:-left-10 p-3 bg-[#222] text-[#ffd17a] rounded-full hover:bg-[#ffd17a] hover:text-black transition"
          onClick={prev}
        >
          {isRTL ? <ChevronRight /> : <ChevronLeft />}
        </button>

        {/* Track */}
        <div className="overflow-hidden w-full max-w-6xl">
          <div
            ref={carouselRef}
            className={`flex gap-8 transition-transform duration-700 ease-in-out ${
              isRTL ? "flex-row-reverse" : ""
            }`}
            style={{ transform: getTranslate() }}
            onMouseDown={handleDragStart}
            onMouseMove={handleDragMove}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={handleDragStart}
            onTouchMove={handleDragMove}
            onTouchEnd={handleDragEnd}
          >
            {reviewsData.map((review) => (
              <div
                key={review.id}
                className="review-card flex-shrink-0 w-[90%] md:w-[48%] lg:w-[32%] p-8 bg-[#1a1a1a] border border-gray-700 shadow-xl"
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
                      width={56}
                      height={56}
                      alt={review.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#ffd17a]/50"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-[#ffd17a] flex justify-center items-center text-black font-bold">
                      {review.name?.[0]}
                    </div>
                  )}

                  <div className={isRTL ? "text-right" : "text-left"}>
                    <h4 className="text-lg text-[#ffd17a] font-semibold">
                      {review.name}
                    </h4>
                    <p className="text-gray-400 text-sm">{review.designation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Button */}
        <button
          className="absolute right-0 md:-right-10 p-3 bg-[#222] text-[#ffd17a] rounded-full hover:bg-[#ffd17a] hover:text-black transition"
          onClick={next}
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
            className={`w-3 h-3 rounded-full transition-all ${
              activeIndex % totalCards === idx
                ? "bg-[#ffd17a] w-6"
                : "bg-gray-500"
            }`}
          />
        ))}
      </div>

      {/* Leave Review CTA */}
      <div className="text-center mt-12">
        <a
          href={isRTL ? "/ar/review#leave_review" : "/review#leave_review"}
          className="text-lg font-semibold text-black bg-[#ffd17a] px-12 py-4 hover:scale-105 shadow-lg transition"
        >
          {isRTL ? "أضف رأيك" : "Leave a Review"}
        </a>
      </div>
    </section>
  );
};

export default ClientReviewsSection;
