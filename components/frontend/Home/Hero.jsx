import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';





const Hero = () => {
  const {t} = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const slides = [
  {
    image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757755082/skyscrapper_riyadh_x0uigf.png',
    title: t("businessConsultingTitle"),
    subtitle: t("businessConsultingSubtitle"),
    description: t("businessConsultingDescription")
  },
  {
    image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757755756/riyadh_2-min_slbxxs.png',
    title: t("creativeDesignTitle"),
    subtitle: t("creativeDesignSubtitle"),
    description: t("creativeDesignDescription")
  },
  {
    image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757755927/riyadh_3-min_mx99ri.png',
    title: t("feasibilityStudiesTitle"),
    subtitle: t("feasibilityStudiesSubtitle"),
    description: t("feasibilityStudiesDescription")
  },
  {
    image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757756599/riyadh_4-min_fe5bbx.png',
    title: t("digitalMarketingTitle"),
    subtitle: t("digitalMarketingSubtitle"),
    description: t("digitalMarketingDescription")
  },
  {
    image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png',
    title: t("customizedSolutionsTitle"),
    subtitle: t("customizedSolutionsSubtitle"),
    description: t("customizedSolutionsDescription")
  },
  {
    image: 'https://res.cloudinary.com/do5garmht/image/upload/v1757756597/riyadh_6-min_oprfz1.png',
    title: t("globalNetworkTitle"),
    subtitle: t("globalNetworkSubtitle"),
    description: t("globalNetworkDescription")
  }
];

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
    const interval = setInterval(nextSlide, 3000);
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
                sizes="100vw"
              />
            </div>
          ))}
        </div>

        {/* Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-20" />

        {/* Content */}
        <div className="relative z-30 mt-14 md:mt-10 flex flex-col items-center justify-center h-full text-white">
          <h1 className="sr-only">Business Services for Companies in Saudi Arabia | Creativemark</h1>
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
                <h2 className="text-3xl md:text-8xl font-bold tracking-tight uppercase leading-none">
                  {slide.title}
                  <span 
                    className="block text-xl md:text-4xl font-light mt-6 tracking-wider"
                    style={{ color: '#ffd17a' }}
                  >
                    {slide.subtitle}
                  </span>
                </h2>
                <p className="text-base md:text-xl text-gray-200 font-light tracking-wide uppercase">
                  {slide.description}
                </p>
                <div className="pt-6">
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