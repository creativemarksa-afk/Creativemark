"use client";
import React, { useEffect, useRef, useState } from 'react';

// Advanced scroll animation hook
const useScrollAnimation = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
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

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  return { ref, isVisible, scrollY };
};

// Floating geometric shapes
const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated circles */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-green-400/30 rounded-full animate-ping" style={{ animationDelay: '0s' }} />
      <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-green-500/40 rounded-full animate-ping" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-3/4 w-3 h-3 bg-green-300/20 rounded-full animate-pulse" style={{ animationDelay: '4s' }} />
      
      {/* Floating lines */}
      <div className="absolute top-20 right-20 w-20 h-0.5 bg-gradient-to-r from-transparent via-green-400/20 to-transparent animate-pulse" />
      <div className="absolute bottom-32 left-16 w-16 h-0.5 bg-gradient-to-r from-green-300/30 via-transparent to-green-300/30 animate-pulse" style={{ animationDelay: '3s' }} />
    </div>
  );
};

// Ultra-modern hero section - WHITE
const HeroSection = () => {
  const { ref, isVisible, scrollY } = useScrollAnimation();

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center bg-white overflow-hidden"
    >
      <FloatingShapes />
      
      {/* Subtle geometric patterns */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_25%_25%,#22c55e_1px,transparent_1px)] bg-[length:60px_60px]" />
      </div>

      {/* Main content */}
      <div
        className={`relative z-10 max-w-7xl mx-auto text-center px-4 transform transition-all duration-2000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}
        style={{ transform: `translateY(${scrollY * 0.15}px)` }}
      >
        {/* Status indicator */}
        <div className="inline-flex items-center px-6 py-3 rounded-full bg-black/5 border border-black/10 text-gray-700 font-medium text-sm mb-12 backdrop-blur-sm hover:bg-black/10 transition-all duration-500 cursor-pointer group">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
          <span className="group-hover:text-green-700 transition-colors duration-300">Available for new projects</span>
        </div>

        {/* Massive typography */}
        <h1 className="text-7xl sm:text-8xl lg:text-9xl font-black mb-8 leading-[0.85] tracking-tight">
          <span className="block text-gray-900 hover:text-green-600 transition-colors duration-700 cursor-pointer">
            Creative
          </span>
          <span className="block bg-gradient-to-r from-green-400 via-green-600 to-green-800 bg-clip-text text-transparent">
            Excellence
          </span>
        </h1>

        <p className="text-2xl sm:text-3xl text-gray-600 mb-16 max-w-5xl mx-auto leading-tight font-light">
          We design digital experiences that challenge conventions and 
          <br className="hidden sm:block" />
          <span className="font-medium text-gray-900"> redefine possibilities</span>
        </p>

        {/* Minimalist CTA */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="group relative px-12 py-5 bg-gray-900 text-white rounded-full font-semibold text-lg overflow-hidden transition-all duration-700 hover:scale-105 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]">
            <span className="relative z-10 flex items-center">
              View Our Work
              <div className="ml-3 w-5 h-5 border-2 border-current rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                <div className="w-2 h-2 bg-current rounded-full transform group-hover:scale-0 transition-transform duration-300"></div>
              </div>
            </span>
            <div className="absolute inset-0 bg-green-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
          </button>
          
          <button className="group px-12 py-5 border-2 border-gray-200 text-gray-700 rounded-full font-semibold text-lg hover:border-green-500 hover:text-green-600 transition-all duration-500 hover:scale-105">
            <span className="flex items-center">
              Let's Talk
              <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* Modern scroll indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center space-y-2 text-gray-400">
          <span className="text-sm font-medium tracking-wider uppercase">Scroll</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-gray-300 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

// Vision section - SUBTLE GREEN GRADIENT
const VisionSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref} 
      className="py-40 relative overflow-hidden bg-gradient-to-br from-green-50/50 via-green-50/30 to-green-100/40"
    >
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,#22c55e_1px,transparent_1px),linear-gradient(-45deg,#22c55e_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left content */}
          <div
            className={`transform transition-all duration-1500 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 font-medium text-sm mb-8">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Our Vision
            </div>
            
            <h2 className="text-6xl sm:text-7xl font-black text-gray-900 mb-10 leading-tight">
              Shaping the
              <br />
              <span className="text-green-600">Digital Future</span>
            </h2>
            
            <div className="space-y-8 text-xl text-gray-700 leading-relaxed">
              <p>
                We envision a world where technology seamlessly integrates with human creativity, 
                creating experiences that are not just functional, but truly transformative.
              </p>
              <p>
                Every pixel, every interaction, every line of code is crafted with precision 
                and purpose—driven by our commitment to excellence and innovation.
              </p>
            </div>
          </div>

          {/* Right visual element */}
          <div
            className={`transform transition-all duration-1500 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="relative">
              {/* Main card */}
              <div className="relative p-12 bg-white rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-green-100/50">
                <div className="space-y-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-lg font-semibold text-gray-900">Innovation First</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <span className="text-lg font-semibold text-gray-900">Human-Centered Design</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-4 h-4 bg-green-600 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
                    <span className="text-lg font-semibold text-gray-900">Sustainable Growth</span>
                  </div>
                </div>
              </div>
              
              {/* Floating accent */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl rotate-12 opacity-20 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Services section - WHITE
const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const services = [
    {
      number: "01",
      title: "Digital Strategy",
      description: "Comprehensive roadmaps that align technology with business objectives for measurable growth.",
      features: ["Market Analysis", "User Research", "Growth Planning"]
    },
    {
      number: "02", 
      title: "Experience Design",
      description: "Human-centered design that creates meaningful connections between brands and audiences.",
      features: ["UX/UI Design", "Prototyping", "User Testing"]
    },
    {
      number: "03",
      title: "Development",
      description: "Cutting-edge technical solutions built with performance, scalability, and security in mind.",
      features: ["Web Apps", "Mobile Apps", "APIs"]
    },
    {
      number: "04",
      title: "Growth Optimization",
      description: "Data-driven strategies that maximize engagement, conversions, and long-term success.",
      features: ["Analytics", "A/B Testing", "Performance"]
    }
  ];

  return (
    <section ref={ref} className="py-40 bg-white relative">
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-16">
        <div
          className={`text-center mb-24 transform transition-all duration-1500 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-100 text-gray-700 font-medium text-sm mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            What We Do
          </div>
          
          <h2 className="text-6xl sm:text-7xl font-black text-gray-900 mb-8 leading-tight">
            Services That
            <br />
            <span className="text-green-600">Drive Results</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative transform transition-all duration-1000 ease-out hover:scale-[1.02] ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative p-10 bg-white border-2 border-gray-100 rounded-3xl hover:border-green-200 transition-all duration-500 hover:shadow-[0_16px_32px_rgba(0,0,0,0.06)]">
                {/* Number indicator */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-green-500 text-white font-black text-lg flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  {service.number}
                </div>
                
                <div className="pt-4">
                  <h3 className="text-3xl font-black text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    {service.features.map((feature, featureIndex) => (
                      <span
                        key={featureIndex}
                        className="px-4 py-2 text-sm font-medium rounded-full bg-gray-100 text-gray-700 group-hover:bg-green-100 group-hover:text-green-800 transition-all duration-300"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Team section - SUBTLE GREEN GRADIENT
const TeamSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section 
      ref={ref} 
      className="py-40 relative overflow-hidden bg-gradient-to-br from-green-50/40 via-white to-green-50/60"
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-16 relative z-10">
        <div
          className={`text-center mb-24 transform transition-all duration-1500 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-6xl sm:text-7xl font-black text-gray-900 mb-8 leading-tight">
            Meet the
            <br />
            <span className="text-green-600">Visionaries</span>
          </h2>
          
          <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            A collective of creative minds, technical experts, and strategic thinkers 
            united by our passion for exceptional digital experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { name: "Alex Rivera", role: "Creative Director", initial: "AR" },
            { name: "Jordan Chen", role: "Lead Developer", initial: "JC" },
            { name: "Sam Taylor", role: "UX Strategist", initial: "ST" },
            { name: "Casey Morgan", role: "Brand Designer", initial: "CM" }
          ].map((member, index) => (
            <div
              key={index}
              className={`group text-center transform transition-all duration-1000 ease-out hover:scale-105 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Avatar */}
              <div className="relative inline-block mb-8">
                <div className="w-32 h-32 bg-gray-900 text-white rounded-3xl flex items-center justify-center text-3xl font-black group-hover:bg-green-600 transition-all duration-500 group-hover:rotate-6">
                  {member.initial}
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white group-hover:scale-125 transition-transform duration-300"></div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-lg text-gray-600 font-medium">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Final CTA section - WHITE
const CtaSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-40 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto text-center px-4 sm:px-8 lg:px-16 relative z-10">
        <div
          className={`transform transition-all duration-1500 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black text-gray-900 mb-8 leading-tight">
            Ready to Launch
            <br />
            <span className="text-green-600">Your Business?</span>
          </h2>
          
          <p className="text-2xl text-gray-600 mb-16 max-w-4xl mx-auto leading-relaxed">
            Let's collaborate to transform your innovative ideas into a successful, 
            registered company with a strong brand identity and growth strategy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <button className="group relative px-16 py-6 bg-gray-900 text-white rounded-full font-bold text-xl overflow-hidden transition-all duration-700 hover:scale-105 hover:shadow-[0_24px_48px_rgba(0,0,0,0.2)]">
              <span className="relative z-10 flex items-center">
                Start Your Business Today
                <svg className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-green-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
            </button>
            
            <button className="group px-16 py-6 border-2 border-gray-300 text-gray-700 rounded-full font-bold text-xl hover:border-green-500 hover:text-green-600 transition-all duration-500 hover:scale-105">
              Contact Us Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main component
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <VisionSection />
      <ServicesSection />
      <TeamSection />
      <CtaSection />
    </div>
  );
}