// src/components/ReviewsPage.js
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Quote, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Swal from 'sweetalert2'; // Import SweetAlert

const ReviewsPage = () => {
  const { t } = useTranslation();
  const [reviewsData, setReviewsData] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', rating: 0, review: '' });
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});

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
    <div className="bg-[#1a1a1a] text-white">
      {/* Hero Section */}
      <section className="relative w-full py-32 md:py-48 px-6 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1633613286991-611fe299c4be?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')` }}>
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 w-full max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
            {t('customer_reviews')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {t('reviews_hero_subtitle')}
          </p>
        </div>
      </section>

      {/* Review Carousel Section */}
      <section className="relative w-full py-20 px-6 bg-[#1a1a1a] min-h-[600px] flex flex-col justify-center items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-10" style={{
          backgroundImage: `radial-gradient(#ffffff33 1px, transparent 1px), radial-gradient(#ffffff33 1px, transparent 1px)`,
          backgroundSize: `40px 40px`,
          backgroundPosition: `0 0, 20px 20px`
        }} />

        <div className="relative z-10 w-full max-w-7xl mx-auto text-white">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-16" style={{ color: '#ffd17a' }}>
            {t('what_our_clients_say')}
          </h2>
          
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
          <div className="relative w-full">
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
                {[...reviewsData, ...reviewsData].map((review, index) => (
                  <div
                    key={`${review.id}-${index}`}
                    className="relative flex-shrink-0 w-full md:w-[calc(50%-16px)] lg:w-[calc(33.33%-21.33px)] flex flex-col items-start p-8 bg-[#2b2b2b] border border-gray-700
                           transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:bg-[#3d3d3d] cursor-grab review-card"
                  >
                    <Quote size={48} className="text-[#ffd17a] mb-4 opacity-70" />
                    <div className="flex items-center gap-1 text-[#ffd17a] mb-4">
                      {[...Array(review.rating)].map((_, i) => (<Star key={i} size={18} fill="currentColor" />))}
                      {[...Array(5 - review.rating)].map((_, i) => (<Star key={i} size={18} />))}
                    </div>
                    <p className="text-lg leading-relaxed text-gray-300 mb-6 flex-grow">
                      &ldquo;{review.review}&rdquo;
                    </p>
                    <div className="flex items-center mt-auto w-full">
                      <div>
                        <h3 className="text-xl font-semibold text-[#ffd17a]">{review.name}</h3>
                        <p className="text-sm text-gray-400">{review.designation}</p>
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
                            ${(activeIndex % totalCards) === index ? 'bg-[#ffd17a] w-5' : 'bg-gray-500'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Submit Review */}
      <section className="py-24 px-6">
        <div className="w-full max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-[#ffd17a] mb-8">{t('submit_your_review')}</h2>
          <form onSubmit={handleSubmit} id='leave_review' className="p-8 bg-[#2a2a2a] border border-gray-700 space-y-6">
            <div>
              <label className="block text-gray-400 text-sm mb-2">{t('your_name')}</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                placeholder='Enter Your Name' 
                className={`w-full px-4 py-3 bg-[#1a1a1a] border ${formErrors.name ? 'border-red-500' : 'border-gray-600'} text-white focus:border-[#ffd17a]`} 
              />
              {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">{t('your_email')}</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                placeholder='Enter Email' 
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-gray-600 text-white focus:border-[#ffd17a]" 
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">{t('your_rating')}</label>
              <div className={`flex gap-1 text-[#ffd17a] ${formErrors.rating ? 'border border-red-500 p-2' : ''}`}>
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={24} 
                    className={`cursor-pointer ${i < formData.rating ? 'fill-current' : 'text-gray-600'}`} 
                    onClick={() => handleRatingChange(i + 1)} 
                  />
                ))}
              </div>
              {formErrors.rating && <p className="text-red-500 text-sm mt-1">{formErrors.rating}</p>}
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">{t('your_review')}</label>
              <textarea 
                name="review" 
                value={formData.review} 
                onChange={handleChange} 
                placeholder='Enter Your Review' 
                rows="5" 
                className={`w-full px-4 py-3 bg-[#1a1a1a] border ${formErrors.review ? 'border-red-500' : 'border-gray-600'} text-white focus:border-[#ffd17a]`} 
              />
              {formErrors.review && <p className="text-red-500 text-sm mt-1">{formErrors.review}</p>}
            </div>
            <div className="text-right">
              <button 
                type="submit" 
                disabled={loading} 
                className="px-8 py-4 bg-[#ffd17a] text-black font-semibold uppercase hover:scale-105 transition-transform"
              >
                {loading ? 'Submitting...' : t('submit_review')}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ReviewsPage;