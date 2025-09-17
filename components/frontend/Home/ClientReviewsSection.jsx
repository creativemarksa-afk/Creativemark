"use client";

import React, { useState, useEffect, useRef } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const ClientReviewsSection = () => {
  const { t, i18n } = useTranslation();
  const [reviewsData, setReviewsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef(null);
  const intervalRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);

  const totalCards = reviewsData.length;

  // ✅ detect RTL from i18n
  const isRTL = i18n.language === "ar";

  // Fetch reviews from your API
  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch("/api/reviews"); // Your API route
        const json = await res.json();
        if (json.data) setReviewsData(json.data);
      } catch (err) {
        console.error("Error fetching reviews:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  const getTransformValue = () => {
    if (!carouselRef.current || !reviewsData.length) return "translateX(0)";
    const cardElement = carouselRef.current.querySelector(".review-card");
    if (!cardElement) return "translateX(0)";
    const cardWidth = cardElement.offsetWidth;
    const gap = 32;
    const effectiveIndex = activeIndex % totalCards;

    // ✅ in RTL we reverse flex, so keep transform consistent
    const baseTransform = effectiveIndex * (cardWidth + gap);

    return `translateX(${-baseTransform + dragDelta}px)`;
  };

  const handleDragStart = (e) => {
    setIsDragging(true);
    setDragStartX(e.touches ? e.touches[0].clientX : e.clientX);
    if (carouselRef.current) carouselRef.current.style.transition = "none";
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
    if (dragDelta < -swipeThreshold) setActiveIndex((prev) => prev + 1);
    else if (dragDelta > swipeThreshold)
      setActiveIndex((prev) => (prev === 0 ? totalCards - 1 : prev - 1));
    setDragDelta(0);
    if (carouselRef.current)
      carouselRef.current.style.transition = "transform 700ms ease-in-out";
  };

  const handleNext = () => setActiveIndex((prev) => prev + 1);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev === 0 ? totalCards - 1 : prev - 1));

  // Auto-slide
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, [totalCards]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#1a1a1a]">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#ffd17a]/20 border-t-[#ffd17a] animate-spin"></div>
          <p className="text-xl text-[#ffd17a] font-medium">Loading reviews...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="relative w-full py-20 px-6 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] min-h-[600px] flex flex-col justify-center items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5" style={{
        backgroundImage: `radial-gradient(#ffffff33 1px, transparent 1px), radial-gradient(#ffffff33 1px, transparent 1px)`,
        backgroundSize: `40px 40px`,
        backgroundPosition: `0 0, 20px 20px`
      }} />

      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#ffd17a] blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#ffd17a] blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto text-white">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#ffd17a]/10 border border-[#ffd17a]/20 mb-8">
            <Star className="w-4 h-4 text-[#ffd17a]" fill="currentColor" />
            <span className="text-[#ffd17a] font-medium text-sm">Client Testimonials</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-[#ffd17a] bg-clip-text text-transparent">
              {t("what_our_clients_say")}
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real feedback from real clients who have experienced exceptional results.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-[#2a2a2a] border border-gray-700 flex items-center justify-center text-[#ffd17a] hover:bg-[#ffd17a] hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-[#2a2a2a] border border-gray-700 flex items-center justify-center text-[#ffd17a] hover:bg-[#ffd17a] hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <ChevronRight size={20} />
          </button>

          <div className="mx-12 overflow-hidden">
            <div
              ref={carouselRef}
              className={`flex gap-8 ${
                isDragging ? "" : "transition-transform duration-700 ease-in-out"
              } ${isRTL ? "flex-row-reverse" : ""}`} // ✅ RTL support
              style={{ transform: getTransformValue() }}
              onMouseDown={handleDragStart}
              onMouseMove={handleDragMove}
              onMouseUp={handleDragEnd}
              onMouseLeave={handleDragEnd}
              onTouchStart={handleDragStart}
              onTouchMove={handleDragMove}
              onTouchEnd={handleDragEnd}
            >
              {reviewsData.map((review, index) => (
                <div
                  key={review.id}
                  className="relative flex-shrink-0 w-full md:w-[calc(50%-16px)] lg:w-[calc(33.33%-21.33px)] review-card group cursor-grab"
                >
                  <div className="relative h-full flex flex-col items-start p-8 bg-gradient-to-br from-[#2a2a2a] to-[#1f1f1f] border border-gray-800 hover:border-[#ffd17a]/30 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-[#ffd17a]/10">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#ffd17a]/0 via-[#ffd17a]/5 to-[#ffd17a]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="relative z-10 flex flex-col h-full">
                      {/* Quote Icon */}
                      <div className="w-12 h-12 bg-[#ffd17a]/10 flex items-center justify-center mb-6 group-hover:bg-[#ffd17a]/20 transition-colors duration-300">
                        <Quote size={24} className="text-[#ffd17a] opacity-70" />
                      </div>

                      {/* Rating Display */}
                      {review.rating && (
                        <div className="flex items-center gap-1 text-[#ffd17a] mb-4">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} size={16} fill="currentColor" />
                          ))}
                          {[...Array(5 - review.rating)].map((_, i) => (
                            <Star key={i} size={16} />
                          ))}
                        </div>
                      )}

                      {/* Review Text */}
                      <p className="text-sm md:text-lg leading-relaxed text-gray-300 mb-6 flex-grow">
                        &ldquo;{review.review}&rdquo;
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center mt-auto w-full border-t border-gray-800 pt-6">
                        <div className="relative w-12 h-12 bg-gradient-to-br from-[#ffd17a] to-[#ffd17a]/70 flex items-center justify-center mr-4 border-2 border-[#ffd17a]/30">
                          {review.avatar ? (
                            <img
                              src={review.avatar}
                              alt={review.clientName || review.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-black font-bold text-lg">
                              {(review.clientName || review.name).charAt(0)}
                            </span>
                          )}
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-[#ffd17a]">
                            {review.clientName || review.name}
                          </h3>
                          <p className="text-sm text-gray-400">
                            {review.designation || review.role || ""}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center items-center mt-12 gap-3">
            {reviewsData.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`transition-all duration-300 ${
                  activeIndex % totalCards === index
                    ? "w-8 h-3 bg-[#ffd17a]"
                    : "w-3 h-3 bg-gray-600 hover:bg-gray-500"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="flex justify-center mt-16">
          <a
            href="/review#leave_review"
            className="group relative px-12 py-4 bg-gradient-to-r from-[#ffd17a] to-[#ffcd4a] text-black font-bold hover:shadow-lg hover:shadow-[#ffd17a]/25 transition-all duration-300 hover:scale-105"
          >
            <span className="flex items-center gap-3">
              {t("leave_a_review")}
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ClientReviewsSection;