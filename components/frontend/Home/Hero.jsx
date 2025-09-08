import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1542841671-04281f14849c?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1920&h=1080&fit=crop',
    title: 'Creative Solutions',
    subtitle: 'For Your Business',
    description: 'Web Development • Digital Marketing • Branding'
  },
  {
    image: 'https://images.unsplash.com/photo-1757120386310-96afbd9bab86?q=80&w=875&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: '20% Off',
    subtitle: 'Special Offer',
    description: 'Limited Time Digital Services Deal'
  },
  {
    image: 'https://images.unsplash.com/photo-1755804110868-7857b0be8113?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Innovation',
    subtitle: 'Meets Design',
    description: 'Creating Digital Experiences That Matter'
  },
  {
    image: 'https://images.unsplash.com/photo-1542744173-0570b6d2673a?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1920&h=1080&fit=crop',
    title: 'Digital Growth',
    subtitle: 'Starts Here',
    description: 'SEO • Social Media • Content Creation'
  },
  {
    image: 'https://images.unsplash.com/photo-1557804473-b31c26b7b629?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1920&h=1080&fit=crop',
    title: 'Future Ready',
    subtitle: 'Solutions',
    description: 'AI Integration • Cloud Services • IoT'
  },
  {
    image: 'https://images.unsplash.com/photo-1504384764586-bb426017cbd7?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1920&h=1080&fit=crop',
    title: 'Transform',
    subtitle: 'Your Business',
    description: 'Strategy • Innovation • Results'
  }
];

const navigationItems = [
  { name: 'Home', href: '#' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setTimeout(() => setIsAnimating(false), 1000);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setTimeout(() => setIsAnimating(false), 1000);
    }
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const difference = touchStart - touchEnd;
    const swipeThreshold = 50;

    if (difference > swipeThreshold) {
      nextSlide();
    } else if (difference < -swipeThreshold) {
      prevSlide();
    }
    setTouchStart(null);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
     

      {/* Hero Section */}
      <header
        className="relative w-full h-[70vh] md:h-screen overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Slider Images */}
        <div className="absolute top-0 left-0 w-full h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-out ${
                index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
              }`}
            >
              <img
                src={slide.image}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-20" />

        {/* Content */}
        <div className="relative z-30 flex flex-col items-center justify-center h-full text-white">
          <div className="text-center space-y-8 max-w-5xl mx-auto px-4">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`space-y-6 transition-all duration-1000 ${
                  index === currentSlide
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8 absolute'
                }`}
              >
                <h1 className="text-6xl md:text-8xl font-bold tracking-tight uppercase leading-none">
                  {slide.title}
                  <span 
                    className="block text-2xl md:text-4xl font-light mt-6 tracking-wider"
                    style={{ color: '#ffd17a' }}
                  >
                    {slide.subtitle}
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-gray-200 font-light tracking-wide uppercase">
                  {slide.description}
                </p>
                <div className="pt-6">
                  <button 
                    className="px-10 py-4 text-sm font-bold text-black uppercase tracking-widest transition-opacity duration-200 hover:opacity-90"
                    style={{ backgroundColor: '#ffd17a' }}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex gap-4">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => !isAnimating && setCurrentSlide(index)}
              className={`w-2 h-2 transition-all duration-300 ${
                index === currentSlide ? 'w-8 h-2' : 'hover:opacity-75'
              }`}
              style={{ 
                backgroundColor: index === currentSlide ? '#ffd17a' : 'rgba(255, 255, 255, 0.5)' 
              }}
            />
          ))}
        </div>

      </header>
    </>
  );
};

export default Hero;