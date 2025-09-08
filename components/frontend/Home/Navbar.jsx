"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import logo from '../../../public/images/CreativeMark.png';
import LanguageSwitcher from '../../ui/LanguageSwitcher';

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
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' }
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
      {/* Navigation Header */}
      <nav className="absolute top-0 left-0 w-full z-40 py-4 bg-transparent backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Image
                src={logo} // Replace with the actual path to your logo image
                alt="Company Logo"
                width={80} // Adjust width as needed
                height={40} // Adjust height as needed
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white hover:opacity-80 px-3 py-2 text-xl font-bold transition-opacity duration-200 uppercase tracking-wider"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <LanguageSwitcher />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white hover:opacity-80 transition-opacity duration-200 ml-4"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={30} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      <div 
        className={`fixed top-0 right-0 h-full w-full z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ backgroundColor: '#242021' }}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex justify-between items-center p-6 border-b border-gray-600">
            <h2 className="text-xl font-bold" style={{ color: '#ffd17a' }}>MENU</h2>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-white hover:opacity-80 transition-opacity duration-200"
            >
              <X size={30} />
            </button>
          </div>

          {/* Mobile Menu Items */}
          <div className="flex-1 px-6 py-8">
            <nav className="space-y-6">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-white hover:opacity-80 text-lg font-medium transition-opacity duration-200 uppercase tracking-wider py-3 border-b border-gray-700"
                >
                  {item.name}
                  <ChevronRight size={20} />
                </a>
              ))}
            </nav>
          </div>

          {/* Mobile Menu Footer */}
          <div className="p-6 border-t border-gray-600">
            <button 
              className="w-full px-6 py-4 text-sm font-bold text-black uppercase tracking-wider transition-opacity duration-200 hover:opacity-90"
              style={{ backgroundColor: '#ffd17a' }}
            >
              Get Quote
            </button>
            <div className="mt-4 text-center">
              <p className="text-gray-400 text-sm">© 2024 CreativeMark</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Hero;