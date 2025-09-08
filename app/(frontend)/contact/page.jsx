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

// Contact Hero Section - WHITE
const ContactHeroSection = () => {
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
          <span className="group-hover:text-green-700 transition-colors duration-300">Let's start the conversation</span>
        </div>

        {/* Massive typography */}
        <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black mb-8 leading-tight tracking-tight">
          <span className="block text-gray-900 hover:text-green-600 transition-colors duration-700 cursor-pointer">
            Hello,
          </span>
          <span className="block bg-gradient-to-r from-green-400 via-green-600 to-green-800 bg-clip-text text-transparent">
            Let's Talk
          </span>
        </h1>

        <p className="text-xl sm:text-2xl lg:text-3xl text-gray-600 mb-16 max-w-4xl mx-auto leading-tight font-light">
          We are ready to assist you. Tell us about your project or just say hi.
        </p>
      </div>
    </section>
  );
};

// Contact Form Section - SUBTLE GREEN GRADIENT
const ContactFormSection = () => {
  const { ref, isVisible } = useScrollAnimation();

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
              Get in Touch with Our Team
            </h2>
            <p className="text-xl text-gray-700 mb-12 leading-relaxed">
              We're a team of passionate creators and innovators, and we'd love to partner with you. Reach out via the form, or find us through the details below.
            </p>

            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <svg className="w-8 h-8 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">Our Location</h4>
                  <p className="text-gray-600">123 Green Valley Rd, Suite 456, Design City, DC 78901</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <svg className="w-8 h-8 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">Email Us</h4>
                  <p className="text-gray-600">contact@creativeexcellence.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <svg className="w-8 h-8 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <div>
                  <h4 className="text-lg font-bold text-gray-900">Call Us</h4>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right form section */}
          <div
            className={`transform transition-all duration-1500 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="p-8 sm:p-12 bg-white rounded-3xl shadow-2xl border border-green-100/50">
              <form className="space-y-8">
                <div>
                  <label htmlFor="name" className="sr-only">Full Name</label>
                  <input type="text" id="name" name="name" className="w-full pb-3 bg-transparent border-b-2 border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-all duration-300" placeholder="Full Name" />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Email Address</label>
                  <input type="email" id="email" name="email" className="w-full pb-3 bg-transparent border-b-2 border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-all duration-300" placeholder="Email Address" />
                </div>
                <div>
                  <label htmlFor="subject" className="sr-only">Subject</label>
                  <input type="text" id="subject" name="subject" className="w-full pb-3 bg-transparent border-b-2 border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-all duration-300" placeholder="Subject" />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">Message</label>
                  <textarea id="message" name="message" rows="5" className="w-full pb-3 bg-transparent border-b-2 border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 transition-all duration-300" placeholder="Your Message"></textarea>
                </div>
                <div>
                  <button type="submit" className="group relative w-full px-12 py-5 bg-white text-gray-900 border-2 border-gray-900 rounded-full font-bold text-lg overflow-hidden transition-all duration-700 hover:scale-[1.02]">
                    <span className="relative z-10 flex items-center justify-center">
                      Send Message
                      <svg className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                    <div className="absolute inset-0 bg-green-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main component
export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <ContactHeroSection />
      <ContactFormSection />
    </div>
  );
}