"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import logo from '../../../public/images/CreativeMarkFavicon.png';
import LanguageSwitcher from '../../ui/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);



  // Navigation items dynamically translated
  const navigationItems = [
    { name: t("home"), href: '/' },
    { name: t("services"), href: '/services' },
    { name: t("blogs"), href: '/blogs' },
    { name: t("projects"), href: '/projects' },
    { name: t("about"), href: '/about' },
    { name: t("contact"), href: '/contact' },
  ];

 






  

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ease-in-out ${scrolled ? 'py-2 bg-black/20 backdrop-blur-lg border-b border-white/10 shadow-2xl' : 'py-4 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-0">
          <div className="flex justify-between items-center h-12 md:h-16">
           <div className="flex-shrink-0 relative group">
  <Link href="/">
    <Image
      src={logo}
      alt="CreativeMark Logo"
      width={60}
      height={30}
      className="filter brightness-110 cursor-pointer"
    />
  </Link>
</div>
            {/* Desktop navigation */}
          {/* Desktop navigation */}
<div className="hidden md:flex items-center">
  <div className="flex items-center space-x-2 bg-black/20 backdrop-blur-lg px-2 py-3 border border-white/10 shadow-lg">
    {navigationItems.map((item) => (
      <a
        key={item.name}
        href={item.href}
        className="relative group px-4 py-2 text-white/90 hover:text-white text-sm font-semibold transition-all duration-300 uppercase tracking-wider hover:bg-white/10"
      >
        {item.name}
        <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-400 group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
      </a>
    ))}

    {/* Language Switcher styled like nav item */}
    <div className="relative group px-4 py-2 text-white/90 hover:text-white text-sm font-semibold transition-all duration-300 uppercase tracking-wider hover:bg-white/10 cursor-pointer">
      <LanguageSwitcher />
      <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-400 group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
    </div>

     <div>
      <a href="https://creativemark-bms.vercel.app/" className="relative group px-4 py-2 bg-white/10 text-[#ffd17a] hover:text-white text-sm font-semibold transition-all duration-300 uppercase tracking-wider hover:bg-[#ffd17a] cursor-pointer">
        {t("register")}
      </a>
    </div>
    
  </div>

    

</div>



            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              {/* Language Switcher styled like nav item */}
    <div className="md:hidden relative group px-2 py-2 text-white/90 hover:text-white text-sm font-semibold transition-all duration-300 uppercase tracking-wider hover:bg-white/10 cursor-pointer">
      <LanguageSwitcher />
      <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-400 group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
    </div>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="relative hover:border-yellow-400/50 text-white transition-all duration-300">
                {mobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed top-0 right-0 h-full w-full z-50 transform transition-all duration-500 ease-out md:hidden ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>
        <div className="relative h-full w-full ml-auto bg-[#242021] backdrop-blur-xl border-l border-white/10 shadow-2xl">
          <div className="flex justify-between items-center p-8 border-b border-white/10">
            <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200">
              <X size={24} />
            </button>
          </div>
          <div className="flex-1 px-6 py-8">
            <nav className="space-y-2">
              {navigationItems.map((item, index) => (
                <a key={item.name} href={item.href} onClick={() => setMobileMenuOpen(false)} className="group flex items-center justify-between text-white/90 hover:text-white text-lg font-medium transition-all duration-300 uppercase tracking-wider p-4 rounded-xl hover:bg-white/10 border border-transparent hover:border-white/10" style={{ animationDelay: `${index * 100}ms`, animation: mobileMenuOpen ? 'slideInRight 0.5s ease-out forwards' : 'none' }}>
                  <span className="relative">
                    {item.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-400 group-hover:w-full transition-all duration-300"></span>
                  </span>
                  <ChevronRight size={18} className="text-yellow-400" />
                </a>
              ))}
            </nav>
          </div>
          <div className="p-6 border-t border-white/10 bg-black/20">
            <div className="text-center space-y-2 mt-4">
              <p className="text-white/50 text-sm font-medium">© 2024 CreativeMark</p>
              <p className="text-white/30 text-xs">Crafting Digital Excellence</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300" onClick={() => setMobileMenuOpen(false)} />}

      <style jsx>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </>
  );
};

export default Navbar;