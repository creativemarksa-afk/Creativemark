"use client";
import React, { useEffect, useRef, useState } from 'react';

// Advanced scroll animation hook
const useScrollAnimation = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  return { ref, isVisible };
};

// Abstract geometric shapes for a dynamic background
const AbstractShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large, rotating triangle */}
      <div className="absolute top-[10%] left-[5%] w-40 h-40 bg-green-500/10 rounded-xl -rotate-12 animate-spin-slow origin-center" />
      {/* Fading square */}
      <div className="absolute bottom-[20%] right-[10%] w-32 h-32 bg-green-400/10 rounded-lg rotate-45 animate-pulse-slow" />
      {/* Floating lines */}
      <div className="absolute top-[40%] right-[2%] w-1 h-32 bg-green-300/20 rounded-full animate-float-slow" />
      <div className="absolute bottom-[30%] left-[8%] w-1 h-24 bg-green-200/20 rounded-full animate-float-slow" style={{ animationDelay: '1s' }} />
    </div>
  );
};

// Services Hero Section - WHITE
const ServicesHeroSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref} 
      className="relative min-h-screen flex flex-col items-center justify-center bg-white overflow-hidden py-24"
    >
      <AbstractShapes />
      
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,theme(colors.green.400)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.green.400)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Main content */}
      <div
        className={`relative z-10 max-w-5xl mx-auto text-center px-4 transform transition-all duration-2000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}
      >
        {/* Status indicator */}
        <div className="inline-flex items-center px-6 py-3 rounded-full bg-black/5 border border-black/10 text-gray-700 font-medium text-sm mb-12 backdrop-blur-sm hover:bg-black/10 transition-all duration-500 cursor-pointer group">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
          <span className="group-hover:text-green-700 transition-colors duration-300">Our core capabilities</span>
        </div>

        {/* Massive typography */}
        <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black mb-8 leading-tight tracking-tight">
          <span className="block text-gray-900 hover:text-green-600 transition-colors duration-700 cursor-pointer">
            Strategic
          </span>
          <span className="block bg-gradient-to-r from-green-400 via-green-600 to-green-800 bg-clip-text text-transparent">
            Services
          </span>
        </h1>

        <p className="text-xl sm:text-2xl lg:text-3xl text-gray-600 mb-16 max-w-4xl mx-auto leading-tight font-light">
          We offer a full suite of services designed to elevate your brand and drive meaningful results.
        </p>
      </div>
    </section>
  );
};

// Services Grid Section - SUBTLE GREEN GRADIENT (with new design)
const ServicesGridSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const services = [
    {
      title: "Business Consulting",
      description: "Comprehensive analysis of company objectives and provision of actionable solutions",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13.725M9 19l3 1m-3-1v-4m4-4h2m-4 0h2m4 0h2m-6 4h2m-4 0h2m4 0h2m-6 4h2m-4 0h2m4 0h2m-6 4h2m-4 0h2m4 0h2" />
        </svg>
      )
    },
    {
      title: "Creative design",
      description: "Develop a strong visual identity including logo, website, and marketing materials.",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.674m-2.337 2v-4m-1.745-7.51a3.5 3.5 0 013.5-3.5h0a3.5 3.5 0 013.5 3.5v7.02a3.5 3.5 0 01-3.5 3.5h-1.76a.5.5 0 00-.5.5v2a.5.5 0 01-.5.5h-1a.5.5 0 01-.5-.5v-2a.5.5 0 00-.5-.5h-1.76a3.5 3.5 0 01-3.5-3.5v-7.02z" />
        </svg>
      )
    },
    {
      title: "Feasibility studies",
      description: "Preparing accurate studies to ensure the sustainability of future projects",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: "Digital Marketing",
      description: "Innovative marketing campaigns to enhance digital presence",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Customized experience",
      description: "Solutions tailored to each client's needs",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 110 4m0-4a2 2 0 100 4m-3 8h6m-9-4h.01M18 10h.01M18 14h.01M12 20h.01M12 14h.01M9 16h.01m3-4h.01M9 12h.01m-3 4h.01M12 10h.01M12 8h.01M18 12h.01" />
        </svg>
      )
    },
    {
      title: "Global Network",
      description: "Extensive relationships with international partners and investors",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    {
      title: "Sustainability and growth",
      description: "Our commitment to helping your business thrive in a changing marketplace",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  return (
    <section 
      ref={ref} 
      className="py-24 sm:py-40 relative overflow-hidden bg-gradient-to-br from-green-50/50 via-green-50/30 to-green-100/40"
    >
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,#22c55e_1px,transparent_1px),linear-gradient(-45deg,#22c55e_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left content */}
          <div
            className={`transform transition-all duration-1500 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-8 leading-tight">
              A Partnership in <span className="text-green-600">Innovation</span>
            </h2>
            <p className="text-xl text-gray-700 mb-12 leading-relaxed">
              We work collaboratively with our clients, treating every project as a partnership. Our goal is to bring your vision to life with precision and creativity.
            </p>
            <div className="flex justify-start">
              <button className="group relative px-12 py-5 bg-gray-900 text-white rounded-full font-semibold text-lg overflow-hidden transition-all duration-700 hover:scale-[1.02]">
                <span className="relative z-10 flex items-center">
                  Get a Free Quote
                  <svg className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-green-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
              </button>
            </div>
          </div>

          {/* Right services grid */}
          <div
            className={`transform transition-all duration-1500 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <h2 className="text-3xl font-black text-gray-900 mb-8 leading-tight">
              Our Services
            </h2>
            <div className="space-y-8 md:space-y-12">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`group relative p-8 sm:p-10 bg-white rounded-3xl shadow-lg border-2 border-transparent transition-all duration-500 hover:shadow-2xl hover:border-green-600 overflow-hidden ${index % 2 === 1 ? 'md:ml-24' : ''}`}
                >
                  <div className="relative z-10 transition-all duration-500 group-hover:text-white">
                    <div className="mb-4 text-green-600 transition-all duration-500 group-hover:text-white">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 transition-colors duration-500 group-hover:text-white">{service.title}</h3>
                    <p className="text-lg text-gray-600 transition-colors duration-500 group-hover:text-gray-200">{service.description}</p>
                  </div>
                  <div className="absolute inset-0 bg-green-600 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main component
export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <ServicesHeroSection />
      <ServicesGridSection />
    </div>
  );
}