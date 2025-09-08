"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

const reviewsData = [
  {
    id: 'review-1',
    clientName: 'Sarah Al-Hamad',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    designation: 'CEO, Tech Solutions',
    review: 'Working with this team has been an absolute pleasure. Their dedication to understanding our needs and delivering exceptional results truly stands out. Our project was handled with utmost professionalism and creativity. Highly recommended!'
  },
  {
    id: 'review-2',
    clientName: 'Ahmed Abdullah',
    avatar: 'https://images.unsplash.com/photo-1560250097-fb3274296bf0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    designation: 'Marketing Director, Global Brands',
    review: 'Their strategic insights transformed our marketing campaigns. We saw a significant increase in engagement and ROI. The team is incredibly responsive and always goes the extra mile. A true partner in growth!'
  },
  {
    id: 'review-3',
    clientName: 'Fatima Zahra',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    designation: 'Founder, Creative Agency',
    review: 'Innovative designs and flawless execution are what we experienced. They took our vision and brought it to life with stunning visuals and user-friendly interfaces. A top-tier agency with immense talent!'
  },
  {
    id: 'review-4',
    clientName: 'Khalid Rahman',
    avatar: 'https://images.unsplash.com/photo-1507003211169-e695c6bdd61e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    designation: 'Operations Manager, Logistics Co.',
    review: 'Efficiency and reliability are paramount for us, and this team delivered on all fronts. Their solutions streamlined our operations and improved our overall productivity. Exceptional service and robust solutions!'
  },
  {
    id: 'review-5',
    clientName: 'Lina Mubarak',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    designation: 'Product Lead, FinTech Startup',
    review: 'They truly understand the fast-paced nature of startups. Their agile approach and quick turnaround times were crucial for our product launch. A dedicated and highly skilled team that I wholeheartedly endorse.'
  },
];

const ClientReviewsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalCards = reviewsData.length;
  const carouselRef = useRef(null);
  const intervalRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);

  // Determine how many cards to show at once based on screen size
  const getCardsPerPage = () => {
    if (typeof window === 'undefined') return 3; // Default for SSR
    if (window.innerWidth >= 1024) return 3; // lg screens
    if (window.innerWidth >= 768) return 2;  // md screens
    return 1; // sm screens
  };

  const [cardsPerPage, setCardsPerPage] = useState(getCardsPerPage());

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
    }, 4000); // Slower auto-slide for reviews
  };

  const stopAutoSlide = () => {
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  useEffect(() => {
    // Loop back to the start if we go past the last logical card group
    if (activeIndex >= totalCards) {
      setTimeout(() => {
        if (carouselRef.current) {
          carouselRef.current.style.transition = 'none';
          setActiveIndex(0);
        }
      }, 700); // Give time for the last slide transition to finish
    }
  }, [activeIndex, totalCards]);

  const getTransformValue = () => {
    if (!carouselRef.current) return 'translateX(0)';
    const cardElement = carouselRef.current.querySelector('.review-card');
    if (!cardElement) return 'translateX(0)';

    const cardWidth = cardElement.offsetWidth;
    const gap = 32; // Defined gap between cards

    const effectiveIndex = activeIndex % totalCards; // For seamless loop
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

  return (
    <section className="relative w-full py-20 px-6 bg-[#1a1a1a] min-h-[600px] flex flex-col justify-center items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10" style={{
        backgroundImage: `radial-gradient(#ffffff33 1px, transparent 1px), radial-gradient(#ffffff33 1px, transparent 1px)`,
        backgroundSize: `40px 40px`,
        backgroundPosition: `0 0, 20px 20px`
      }} />

      <div className="relative z-10 w-full max-w-7xl mx-auto text-white">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16" style={{ color: '#ffd17a' }}>
          What Our Clients Say
        </h2>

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
                            <p className="text-lg leading-relaxed text-gray-300 mb-6 flex-grow">
                                &ldquo;{review.review}&rdquo;
                            </p>
                            <div className="flex items-center mt-auto w-full">
                                <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4 border-2 border-[#ffd17a]">
                                    <Image
                                        src={review.avatar}
                                        alt={review.clientName}
                                        layout="fill"
                                        objectFit="cover"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-[#ffd17a]">{review.clientName}</h3>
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
  );
};

export default ClientReviewsSection;