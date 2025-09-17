"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, Send, User, Mail, MessageSquare } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Swal from 'sweetalert2'; // Import SweetAlert

const ReviewsPage = () => {
  const { t } = useTranslation();
  const [reviewsData, setReviewsData] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', rating: 0, review: '' });
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [hoveredRating, setHoveredRating] = useState(0);

  const carouselRef = useRef(null);
  const intervalRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);

  const getCardsPerPage = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  };
  const [cardsPerPage, setCardsPerPage] = useState(getCardsPerPage());

  const totalCards = reviewsData.length;
  const [activeIndex, setActiveIndex] = useState(0);

  // Fetch reviews from API
  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      if (data?.data) {
        setReviewsData(data.data);
      }
    } catch (err) {
      console.error("Error fetching reviews:", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear the error for this field as the user types
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const handleRatingChange = (newRating) => {
    setFormData({ ...formData, rating: newRating });
    // Clear the rating error
    if (formErrors.rating) {
      setFormErrors({ ...formErrors, rating: '' });
    }
  };

  // Submit review
  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- Validation Logic ---
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = "Name is required.";
    }
    if (formData.rating === 0) {
      errors.rating = "Please select a rating.";
    }
    if (!formData.review.trim()) {
      errors.review = "Review is required.";
    }

    setFormErrors(errors);

    // If there are any errors, stop the form submission
    if (Object.keys(errors).length > 0) {
      return;
    }
    // --- End Validation Logic ---

    setLoading(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          rating: formData.rating,
          review: formData.review
        }),
      });

      const data = await res.json();
      if (data?.data) {
        // Replace the native alert with SweetAlert
        Swal.fire({
          icon: 'success',
          title: 'Review Submitted!',
          text: 'Thank you for your feedback.',
          confirmButtonColor: '#ffd17a',
          color: '#fff',
          background: '#2a2a2a',
        });
        setFormData({ name: '', email: '', rating: 0, review: '' });
        fetchReviews();
      } else {
        // Handle potential API errors with SweetAlert
        Swal.fire({
          icon: 'error',
          title: 'Submission Failed',
          text: 'Something went wrong. Please try again.',
          confirmButtonColor: '#ffd17a',
          color: '#fff',
          background: '#2a2a2a',
        });
      }
    } catch (err) {
      console.error("Error submitting review:", err);
      // Show SweetAlert on network or API errors
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Could not connect to the server. Please check your internet connection and try again.',
        confirmButtonColor: '#ffd17a',
        color: '#fff',
        background: '#2a2a2a',
      });
    } finally {
      setLoading(false);
    }
  };

  // Carousel logic
  useEffect(() => {
    const handleResize = () => {
      setCardsPerPage(getCardsPerPage());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const startAutoSlide = () => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prevIndex) => prevIndex + 1);
    }, 4000);
  };

  const stopAutoSlide = () => {
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  useEffect(() => {
    if (totalCards > 0 && activeIndex >= totalCards) {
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
    const cardElement = carouselRef.current.querySelector('.review-card');
    if (!cardElement) return 'translateX(0)';

    const cardWidth = cardElement.offsetWidth;
    const gap = 32;

    const effectiveIndex = activeIndex % totalCards;
    const baseTransform = -(effectiveIndex * (cardWidth + gap));
    const liveTransform = baseTransform + dragDelta;
    return `translateX(${liveTransform}px)`;
  };

  const handleDragStart = (e) => {
    stopAutoSlide();
    setIsDragging(true);
    setDragStartX(e.touches ? e.touches[0].clientX : e.clientX);
    if (carouselRef.current) {
      carouselRef.current.style.transition = 'none';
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
    if (dragDelta < -swipeThreshold) {
      setActiveIndex((prevIndex) => prevIndex + 1);
    } else if (dragDelta > swipeThreshold) {
      setActiveIndex((prevIndex) => (prevIndex === 0 ? totalCards - 1 : prevIndex - 1));
    }

    setDragDelta(0);
    startAutoSlide();

    if (carouselRef.current) {
      carouselRef.current.style.transition = 'transform 700ms ease-in-out';
    }
  };

  const handleTransitionEnd = () => {
    if (activeIndex >= totalCards) {
      if (carouselRef.current) {
        carouselRef.current.style.transition = 'transform 700ms ease-in-out';
      }
    }
  };

  const handleNext = () => {
    stopAutoSlide();
    setActiveIndex((prevIndex) => prevIndex + 1);
    startAutoSlide();
  };

  const handlePrev = () => {
    stopAutoSlide();
    setActiveIndex((prevIndex) => (prevIndex === 0 ? totalCards - 1 : prevIndex - 1));
    startAutoSlide();
  };
  
  // Calculate average rating
  const totalRating = reviewsData.reduce((sum, r) => sum + r.rating, 0);
  const averageRating = reviewsData.length ? (totalRating / reviewsData.length).toFixed(1) : 0;

  return (
    <div className="bg-[#1a1a1a] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-32 px-6 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a]" />
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-20 w-72 h-72 bg-[#ffd17a] rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#ffd17a] rounded-full blur-3xl animate-pulse delay-1000" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a]" />
        </div>
        
        <div className="relative z-20 w-full max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ffd17a]/10 border border-[#ffd17a]/20 mb-8">
            <Star className="w-4 h-4 text-[#ffd17a]" fill="currentColor" />
            <span className="text-[#ffd17a] font-medium text-sm">{t('customer_reviews')}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-white to-[#ffd17a] bg-clip-text text-transparent leading-tight">
            {t('customer_reviews')}
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {t('reviews_hero_subtitle')}
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center items-center gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#ffd17a]">{averageRating}</div>
              <div className="flex items-center justify-center gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-[#ffd17a]" fill={i < averageRating ? 'currentColor' : 'none'} />
                ))}
              </div>
              <div className="text-sm text-gray-500 mt-1">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-gray-700" />
            <div className="text-center">
              <div className="text-3xl font-bold text-[#ffd17a]">{reviewsData.length}+</div>
              <div className="text-sm text-gray-500 mt-1">Happy Clients</div>
            </div>
            <div className="w-px h-12 bg-gray-700" />
            <div className="text-center">
              <div className="text-3xl font-bold text-[#ffd17a]">100%</div>
              <div className="text-sm text-gray-500 mt-1">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Review Carousel Section */}
      <section className="relative w-full py-20 px-6 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] min-h-[600px] flex flex-col justify-center items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-5" style={{
          backgroundImage: `radial-gradient(#ffffff33 1px, transparent 1px), radial-gradient(#ffffff33 1px, transparent 1px)`,
          backgroundSize: `40px 40px`,
          backgroundPosition: `0 0, 20px 20px`
        }} />

        <div className="relative z-10 w-full max-w-7xl mx-auto text-white">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-[#ffd17a] bg-clip-text text-transparent">
                {t('what_our_clients_say')}
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Real feedback from real clients who have experienced exceptional results.
            </p>
          </div>
          
          <div className="flex justify-center items-center gap-2 mb-8">
            <span className="text-3xl font-bold">{averageRating}</span>
            <div className="flex items-center gap-1 text-[#ffd17a]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} fill={i < averageRating ? 'currentColor' : 'none'} />
              ))}
            </div>
            <p className="text-gray-400 text-sm">({reviewsData.length} reviews)</p>
          </div>

          {/* Carousel Container */}
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-[#2a2a2a] border border-gray-700 rounded-full flex items-center justify-center text-[#ffd17a] hover:bg-[#ffd17a] hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-[#2a2a2a] border border-gray-700 rounded-full flex items-center justify-center text-[#ffd17a] hover:bg-[#ffd17a] hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <ChevronRight size={20} />
            </button>

            <div className="mx-12 overflow-hidden">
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
                {[...reviewsData, ...reviewsData].map((review, index) => (
                  <div
                    key={`${review.id}-${index}`}
                    className="relative flex-shrink-0 w-full md:w-[calc(50%-16px)] lg:w-[calc(33.33%-21.33px)] review-card group cursor-grab"
                  >
                    <div className="relative h-full flex flex-col items-start p-8 bg-gradient-to-br from-[#2a2a2a] to-[#1f1f1f] border border-gray-800 hover:border-[#ffd17a]/30 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-[#ffd17a]/10">
                      {/* Glow effect */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#ffd17a]/0 via-[#ffd17a]/5 to-[#ffd17a]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      <div className="relative z-10 flex flex-col h-full">
                        {/* Quote Icon */}
                        <div className="w-12 h-12 bg-[#ffd17a]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#ffd17a]/20 transition-colors duration-300">
                          <Quote size={24} className="text-[#ffd17a] opacity-70" />
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-1 text-[#ffd17a] mb-4">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} size={18} fill="currentColor" />
                          ))}
                          {[...Array(5 - review.rating)].map((_, i) => (
                            <Star key={i} size={18} />
                          ))}
                        </div>

                        {/* Review Text */}
                        <p className="text-lg leading-relaxed text-gray-300 mb-6 flex-grow">
                          &ldquo;{review.review}&rdquo;
                        </p>

                        {/* Author Info */}
                        <div className="flex items-center mt-auto w-full border-t border-gray-800 pt-6">
                          <div className="w-12 h-12 bg-gradient-to-br from-[#ffd17a] to-[#ffd17a]/70 rounded-full flex items-center justify-center mr-4">
                            <span className="text-black font-bold text-lg">
                              {review.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-[#ffd17a]">{review.name}</h3>
                            <p className="text-sm text-gray-400">{review.designation}</p>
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
                  onClick={() => {
                    stopAutoSlide();
                    setActiveIndex(index);
                    startAutoSlide();
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    (activeIndex % totalCards) === index
                      ? 'w-8 h-3 bg-[#ffd17a]'
                      : 'w-3 h-3 bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Submit Review Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-[#0f0f0f] to-[#1a1a1a]">
        <div className="w-full max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ffd17a]/10 border border-[#ffd17a]/20 mb-6">
              <MessageSquare className="w-4 h-4 text-[#ffd17a]" />
              <span className="text-[#ffd17a] font-medium text-sm">Share Your Experience</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-[#ffd17a] bg-clip-text text-transparent">
                {t('submit_your_review')}
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We'd love to hear about your experience. Your feedback helps us improve and grow.
            </p>
          </div>

          <div className="relative">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#ffd17a]/5 via-transparent to-[#ffd17a]/5 rounded-3xl blur-xl" />
            
            <form onSubmit={handleSubmit} id='leave_review' className="relative bg-gradient-to-br from-[#2a2a2a] to-[#1f1f1f] border border-gray-800 p-8 md:p-12 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Name Field */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-gray-400 font-medium">
                    <User size={16} />
                    {t('your_name')} *
                  </label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    placeholder='Enter Your Name' 
                    className={`w-full px-4 py-4 bg-[#1a1a1a] border text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 ${
                      formErrors.name 
                        ? 'border-red-500 focus:ring-red-500/20' 
                        : 'border-gray-700 focus:border-[#ffd17a] focus:ring-[#ffd17a]/20'
                    }`}
                  />
                  {formErrors.name && (
                    <p className="text-red-400 text-sm flex items-center gap-1">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-gray-400 font-medium">
                    <Mail size={16} />
                    {t('your_email')}
                  </label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    placeholder='Enter Email' 
                    className="w-full px-4 py-4 bg-[#1a1a1a] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] focus:ring-2 focus:ring-[#ffd17a]/20 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Rating */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-gray-400 font-medium">
                  <Star size={16} />
                  {t('your_rating')} *
                </label>
                <div className={`flex gap-2 p-4 bg-[#1a1a1a] border transition-all duration-300 ${
                  formErrors.rating 
                    ? 'border-red-500' 
                    : 'border-gray-700'
                }`}>
                  {[...Array(5)].map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      className="transition-all duration-200 hover:scale-110"
                      onMouseEnter={() => setHoveredRating(i + 1)}
                      onMouseLeave={() => setHoveredRating(0)}
                      onClick={() => handleRatingChange(i + 1)}
                    >
                      <Star 
                        size={32} 
                        className={`transition-all duration-200 ${
                          i < (hoveredRating || formData.rating) 
                            ? 'text-[#ffd17a] fill-current' 
                            : 'text-gray-600 hover:text-[#ffd17a]/50'
                        }`} 
                      />
                    </button>
                  ))}
                </div>
                {formErrors.rating && (
                  <p className="text-red-400 text-sm">{formErrors.rating}</p>
                )}
              </div>

              {/* Review Text */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-gray-400 font-medium">
                  <MessageSquare size={16} />
                  {t('your_review')} *
                </label>
                <textarea 
                  name="review" 
                  value={formData.review} 
                  onChange={handleChange} 
                  placeholder='Enter Your Review' 
                  rows="6" 
                  className={`w-full px-4 py-4 bg-[#1a1a1a] border text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all duration-300 resize-none ${
                    formErrors.review 
                      ? 'border-red-500 focus:ring-red-500/20' 
                      : 'border-gray-700 focus:border-[#ffd17a] focus:ring-[#ffd17a]/20'
                  }`}
                />
                {formErrors.review && (
                  <p className="text-red-400 text-sm">{formErrors.review}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-4">
                <button 
                  type="submit" 
                  disabled={loading} 
                  className="group relative px-12 py-4 bg-gradient-to-r from-[#ffd17a] to-[#ffcd4a] text-black font-bold hover:shadow-lg hover:shadow-[#ffd17a]/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
                >
                  <span className="flex items-center gap-3">
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        {t('submit_review')}
                      </>
                    )}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReviewsPage;