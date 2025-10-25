"use client";

import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin } from 'lucide-react'; // Added MapPin icon
import { useTranslation } from "react-i18next";


const Footer = () => {

  const { t } = useTranslation();
const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3625.34309142068!2d46.69795!3d24.680730000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDQwJzUwLjYiTiA0NsKwNDEnNTIuNiJF!5e0!3m2!1sen!2ssa!4v1757518925694!5m2!1sen!2ssa";
  return (
    <footer className="relative w-full py-16 px-6 bg-[#0e0e0e] text-white overflow-hidden">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="grid grid-cols-12 h-full">
          {Array.from({ length: 120 }, (_, i) => (
            <div
              key={i}
              className="border-r border-b border-white/10"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-700 pb-12">
          {/* Logo and About Section */}
          <div className="col-span-1">
            <h2 className="text-3xl font-bold uppercase" style={{ color: '#ffd17a' }}>
              CreativeMark
            </h2>
            <p className="mt-4 text-gray-400 max-w-xs">
          {t("footer-des")}
            </p>
            <div className="flex mt-6 space-x-4">
              <a href="https://www.facebook.com/share/14oeHAW3Bw/" aria-label="Facebook" className="p-2 rounded-full border border-gray-600 hover:border-[#ffd17a] transition-colors duration-300 text-gray-400 hover:text-[#ffd17a]">
                <Facebook size={20} />
              </a>
              <a href="https://x.com/creativemark7?t=w0NYjuAB_AwR0L76LE5weA&s=08" aria-label="Twitter" className="p-2 rounded-full border border-gray-600 hover:border-[#ffd17a] transition-colors duration-300 text-gray-400 hover:text-[#ffd17a]">
                <Twitter size={20} />
              </a>
              <a href="https://www.instagram.com/creative_mark.co/profilecard/?igsh=b255Y3FycHpxb24x" aria-label="Instagram" className="p-2 rounded-full border border-gray-600 hover:border-[#ffd17a] transition-colors duration-300 text-gray-400 hover:text-[#ffd17a]">
                <Instagram size={20} />
              </a>
              <a href="https://www.linkedin.com/company/creativemark1/" aria-label="LinkedIn" className="p-2 rounded-full border border-gray-600 hover:border-[#ffd17a] transition-colors duration-300 text-gray-400 hover:text-[#ffd17a]">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold mb-4 uppercase text-[#ffd17a]">
              {t("quick_links")}
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-400 hover:text-white transition-colors duration-300">{t("home")}</a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-white transition-colors duration-300">{t("services")}</a>
              </li>
              <li>
                <a href="/projects" className="text-gray-400 hover:text-white transition-colors duration-300">{t("projects")}</a>
              </li>
              <li>
                <a href="/about" className="text-gray-400 hover:text-white transition-colors duration-300">{t("about")}</a>
              </li>
              <li>
                <a href="/blogs" className="text-gray-400 hover:text-white transition-colors duration-300">{t("blogs")}</a>
              </li>
              <li>
                <a href="/contact" className="text-gray-400 hover:text-white transition-colors duration-300">{t("contact")}</a>
              </li>
               <li>
                <a href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors duration-300">{t("privacy_policy")}</a>
              </li>
            </ul>
          </div>

          {/* Embedded Map Section */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold mb-4 uppercase text-[#ffd17a]">
                            {t("find_us")}

            </h3>
            <div className="mt-4 border-t border-gray-700 pt-6">
              <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg border border-gray-600">
                <a href='https://maps.app.goo.gl/ZYhMnAbW2eoxxQwP6'>
                   <iframe
                  src={mapEmbedUrl}
                  width="100%"
                  height="150"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Company Location in Riyadh"
                ></iframe>
                </a>
               
              </div>
              <p className="flex items-center gap-2 text-gray-400 text-sm mt-4">
                <MapPin size={16} /> Riyadh, Saudi Arabia
              </p>
              <a
                href="https://maps.app.goo.gl/ZYhMnAbW2eoxxQwP6" // Replace with an actual Google Maps link to your business
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-[#ffd17a] hover:text-white transition-colors duration-300 font-semibold uppercase tracking-wider text-sm"
              >
                {t("get_direction")} &rarr;
              </a>
            </div>
          </div>

          {/* Newsletter / Contact or other section could go here if you had a 4th column need */}
          {/* For now, leaving it as a blank spot or you could put another useful link list or contact info */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold mb-4 uppercase text-[#ffd17a]">
{t("contact_us")}            </h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                Email: <a href="mailto:info@company.com" className="hover:text-white transition-colors">info@creativemark1</a>
              </li>
              <li>
                Phone: <a href="tel:+966539683334" className="hover:text-white transition-colors">+966 53 9683334</a>
              </li>
              <li>
                Al Olaya, Shuraih Al Qadi, Riyadh, 9386
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright Section */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} {t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;