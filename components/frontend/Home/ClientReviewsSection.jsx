"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import Link from "next/link";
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
    <section className="relative w-full py-20 px-6 bg-[#1a1a1a] min-h-[600px] flex flex-col justify-center items-center overflow-hidden">
      <div className="relative z-10 w-full max-w-7xl mx-auto text-white">
        <h2
          className="text-5xl md:text-6xl font-bold text-center mb-16"
          style={{ color: "#ffd17a" }}
        >
          {t("what_our_clients_say")}
        </h2>

        <div className="relative w-full">
          <div className="w-full overflow-hidden">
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
                  className="relative flex-shrink-0 w-full md:w-[calc(50%-16px)] lg:w-[calc(33.33%-21.33px)] flex flex-col items-start p-8 bg-[#2b2b2b] border border-gray-700 transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:bg-[#3d3d3d] cursor-grab review-card"
                >
                  <Quote size={48} className="text-[#ffd17a] mb-4 opacity-70" />
                  <p className="text-lg leading-relaxed text-gray-300 mb-6 flex-grow">
                    &ldquo;{review.review}&rdquo;
                  </p>
                  <div className="flex items-center mt-auto w-full">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4 border-2 border-[#ffd17a]">
                      {review.avatar && (
                        <Image
                          src={review.avatar}
                          alt={review.clientName}
                          fill
                          style={{ objectFit: "cover" }}
                        />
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
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center items-center mt-12 space-x-2">
          {reviewsData.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300
                ${activeIndex % totalCards === index ? "bg-[#ffd17a] w-5" : "bg-gray-500"}`}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-center mt-12">
        <Link
          href="/review#leave_review"
          className="px-6 py-3 bg-[#ffd17a] text-black font-semibold hover:bg-[#e6bf5c] transition"
        >
          {t("leave_a_review")}
        </Link>
      </div>
    </section>
  );
};

export default ClientReviewsSection;
