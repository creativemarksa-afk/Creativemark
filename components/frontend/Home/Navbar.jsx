"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/CreativeMarkFavicon.png";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const isRTL = isArabic;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // local bilingual UI text
  const TXT = {
    home: isArabic ? "الرئيسية" : "Home",
    services: isArabic ? "الخدمات" : "Services",
    blogs: isArabic ? "المدونة" : "Blogs",
    projects: isArabic ? "المشاريع" : "Projects",
    about: isArabic ? "من نحن" : "About",
    contact: isArabic ? "اتصل بنا" : "Contact",
  };

  const navItems = [
    { label: TXT.home, href: isArabic ? "/ar" : "/en" },
    { label: TXT.services, href: isArabic ? "/ar/services" : "/en/services" },
    { label: TXT.blogs, href: isArabic ? "/ar/blogs" : "/en/blogs" },
    { label: TXT.projects, href: isArabic ? "/ar/projects" : "/en/projects" },
    { label: TXT.about, href: isArabic ? "/ar/about" : "/en/about" },
    { label: TXT.contact, href: isArabic ? "/ar/contact" : "/en/contact" },
  ];

  // Sticky navbar scroll transition
  useEffect(() => {
    const scrollHandler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 ${
          scrolled
            ? "bg-black/25 backdrop-blur-lg border-b border-white/10 py-2 shadow-lg"
            : "bg-transparent py-4"
        } transition-all duration-500`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-14 md:h-16">
            
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image src={logo} alt="CreativeMark Logo" width={60} height={60} />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1 bg-black/20 px-3 py-3 border border-white/10">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-4 py-2 text-sm font-semibold uppercase tracking-wider text-white/90 hover:text-white hover:bg-white/10 transition-all"
                >
                  {item.label}
                </Link>
              ))}

              {/* Language Switch */}
              <div className="px-4 py-2 hover:bg-white/10 transition cursor-pointer">
                <LanguageSwitcher />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-white"
            >
              <Menu size={30} />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-50 md:hidden transform transition-transform duration-500 ${
          mobileMenuOpen
            ? isRTL
              ? "translate-x-0" // Slide from left if RTL
              : "translate-x-0" // keep correct
            : isRTL
            ? "-translate-x-full"
            : "translate-x-full"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute top-0 ${
            isRTL ? "left-0" : "right-0"
          } h-full w-72 bg-[#242021] p-6 border-white/10 border`}
        >
          {/* Close Button */}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-white mb-8"
          >
            <X size={28} />
          </button>

          {/* Menu Links */}
          <nav className="flex flex-col space-y-4">
            {navItems.map((item, i) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between uppercase text-lg text-white/90 hover:text-[#ffd17a] p-3 border border-transparent hover:border-[#ffd17a]/40 transition-all"
              >
                {item.label}
                <ChevronRight
                  size={20}
                  className={`text-[#ffd17a] ${
                    isRTL ? "rotate-180" : ""
                  } transition-transform`}
                />
              </Link>
            ))}
          </nav>

          {/* Language Switcher */}
          <div className="mt-8">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
