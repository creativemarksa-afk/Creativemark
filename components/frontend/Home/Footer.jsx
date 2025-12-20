"use client";

import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, MapPin } from "lucide-react";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const isRTL = isArabic;

  const text = {
    logoTagline: isArabic
      ? "تصميم تجارب رقمية مميزة تركز على الجودة ورضا المستخدم."
      : "Crafting exceptional digital experiences with a focus on design, quality, and user satisfaction.",

    quickLinks: isArabic ? "روابط سريعة" : "Quick Links",
    home: isArabic ? "الرئيسية" : "Home",
    services: isArabic ? "الخدمات" : "Services",
    projects: isArabic ? "المشاريع" : "Projects",
    about: isArabic ? "من نحن" : "About",
    blogs: isArabic ? "المدونة" : "Blogs",
    contact: isArabic ? "اتصل بنا" : "Contact",
    privacy: isArabic ? "سياسة الخصوصية" : "Privacy Policy",
    terms: isArabic ? " الشروط والأحكام" : "Terms & Conditions",
    disclaimer: isArabic ? "تنصل" : "Disclaimer",


    findUs: isArabic ? "موقعنا" : "Find Us",
    getDirection: isArabic ? "الاتجاهات" : "Get Direction",

    contactUs: isArabic ? "تواصل معنا" : "Contact Us",
    email: isArabic ? "البريد الإلكتروني" : "Email",
    phone: isArabic ? "رقم الهاتف" : "Phone",
    address: "Rifah Ibn Rafi Street, Al Olaya, Riyadh, 9386",

    copy: isArabic
      ? "جميع الحقوق محفوظة. كريتف مارك"
      : "CreativeMark. All Rights Reserved.",
  };

  return (
    <footer
      className="relative w-full py-16 px-6 bg-[#0e0e0e] text-white overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="grid grid-cols-12 h-full">
          {Array.from({ length: 120 }).map((_, i) => (
            <div key={i} className="border border-white/5" />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-700 pb-12">
          
          {/* Logo + About */}
          <div>
            <h2 className="text-3xl font-bold uppercase text-[#ffd17a]">
              CreativeMark
            </h2>
            <p className="text-gray-400 mt-4 max-w-sm">
              {text.logoTagline}
            </p>

            {/* Social Icons */}
            <div
              className={`flex ${isRTL ? "flex-row-reverse space-x-reverse" : ""} space-x-4 mt-6`}
            >
              <a href="https://www.facebook.com/share/14oeHAW3Bw/" aria-label="Facebook" className="footer-icon">
                <Facebook size={20} />
              </a>
              <a href="https://x.com/creativemark7?t=w0NYjuAB_AwR0L76LE5weA&s=08" aria-label="Twitter" className="footer-icon">
                <Twitter size={20} />
              </a>
              <a href="https://www.instagram.com/creative_mark.co/profilecard/?igsh=b255Y3FycHpxb24x" aria-label="Instagram" className="footer-icon">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/company/creativemark1/" aria-label="LinkedIn" className="footer-icon">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

        {/* Quick Links */}
<div>
  <h3 className="footer-title">{text.quickLinks}</h3>
  <ul className="footer-list">
    <li>
      <a href={isArabic ? "/ar" : "/en"}>
        {text.home}
      </a>
    </li>
    <li>
      <a href={isArabic ? "/ar/services" : "/en/services"}>
        {text.services}
      </a>
    </li>
    <li>
      <a href={isArabic ? "/ar/projects" : "/en/projects"}>
        {text.projects}
      </a>
    </li>
    <li>
      <a href={isArabic ? "/ar/about" : "/en/about"}>
        {text.about}
      </a>
    </li>
    <li>
      <a href={isArabic ? "/ar/blogs" : "/en/blogs"}>
        {text.blogs}
      </a>
    </li>
    <li>
      <a href={isArabic ? "/ar/contact" : "/en/contact"}>
        {text.contact}
      </a>
    </li>
    <li>
      <a href={isArabic ? "/ar/privacy-policy" : "/en/privacy-policy"}>
        {text.privacy}
      </a>
    </li>
     <li>
      <a href={isArabic ? "/ar/terms-conditions" : "/en/terms-conditions"}>
        {text.terms}
      </a>
    </li>
    <li>
      <a href={isArabic ? "/ar/disclaimer" : "/en/disclaimer"}>
        {text.disclaimer}
      </a>
    </li>
  </ul>
</div>


         {/* Map */}
<div>
  <h3 className="footer-title">{text.findUs}</h3>

  <div className="mt-4 border-t border-gray-700 pt-6">
    <div className="w-full h-[180px] overflow-hidden rounded-lg border border-gray-700">
      <iframe
        title="CreativeMark Office Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3625.358961531625!2d46.6970229!3d24.6801842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03982336d88d%3A0x52fe447395db3d5f!2z2LnZhNin2YXYqSDYpdio2K_Yp9i52YrYqSAtIENyZWF0aXZlbWFyaw!5e0!3m2!1sen!2ssa!4v1765101559633!5m2!1sen!2ssa"
        className="w-full h-full"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>

    <p className="flex items-center gap-2 text-gray-400 text-sm mt-4">
      <MapPin size={16} /> Riyadh, Saudi Arabia
    </p>

    <a
      href="https://maps.app.goo.gl/BNdByFF1qgbddRqU8"
      target="_blank"
      rel="noopener noreferrer"
      className="footer-link"
    >
      {text.getDirection} →
    </a>
  </div>
</div>


          {/* Contact */}
          <div>
            <h3 className="footer-title">{text.contactUs}</h3>
            <ul className="space-y-3 text-gray-400">
              <li>{text.email}: <a href="mailto:info@creativemark1">info@creativemark1</a></li>
              <li>{text.phone}: <a href="tel:+966575270141">+966 575270141</a></li>
              <li>{text.address}</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} {text.copy}
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .footer-title {
          color: #ffd17a;
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }
        .footer-list li a {
          color: #aaa;
          transition: 0.3s;
        }
        .footer-list li a:hover {
          color: #fff;
        }
        .footer-icon {
          padding: 8px;
          border: 1px solid #555;
          color: #aaa;
          border-radius: 50%;
          transition: 0.3s;
        }
        .footer-icon:hover {
          color: black;
          background: #ffd17a;
          border-color: #ffd17a;
        }
        .footer-link {
          display: inline-block;
          margin-top: 8px;
          font-weight: 600;
          text-transform: uppercase;
          color: #ffd17a;
          transition: 0.3s;
        }
        .footer-link:hover {
          color: #fff;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
