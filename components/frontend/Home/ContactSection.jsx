"use client";

import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ContactSection = () => {
  const { t } = useTranslation();
  return (
    <section className="relative w-full py-24 px-6 bg-[#1a1a1a] text-white overflow-hidden">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-5">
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
        
        {/* Animated Lines */}
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#ffd17a] to-transparent opacity-30" />
        <div className="absolute bottom-1/4 right-0 w-full h-px bg-gradient-to-l from-transparent via-[#ffd17a] to-transparent opacity-30" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-1 bg-[#ffd17a]" />
            <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">{t("get_in_touch")}</span>
            <div className="w-16 h-1 bg-[#ffd17a]" />
          </div>
          <h2 className="text-6xl md:text-8xl font-bold uppercase tracking-tight" style={{ color: '#ffd17a' }}>
            {t('contact_us')}
          </h2>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Contact Details Column */}
         {/* Contact Details Column */}
<div className="p-8 lg:p-12 bg-[#2a2a2a] border border-[#ffd17a] transition-all duration-300 hover:scale-[1.02] shadow-xl">
  <h3 className="text-4xl lg:text-5xl font-bold mb-8 text-[#ffd17a]">
    {t("contact_information")}
  </h3>
  
  <div className="space-y-8">
    {/* Email */}
    <div className="flex items-start gap-6">
      <div className="p-4 rounded-full bg-[#ffd17a]/20 text-[#ffd17a]">
        <Mail size={24} />
      </div>
      <div>
        <h4 className="text-xl font-semibold mb-1">{t("email")}</h4>
        <p className="text-gray-300">
          <a href="mailto:info@creativemark1" className="hover:underline">
            info@creativemark1
          </a>
        </p>
      </div>
    </div>

    {/* Phone */}
    <div className="flex items-start gap-6">
      <div className="p-4 rounded-full bg-[#ffd17a]/20 text-[#ffd17a]">
        <Phone size={24} />
      </div>
      <div>
        <h4 className="text-xl font-semibold mb-1">{t("phone")}</h4>
        <p className="text-gray-300">
          <a href="tel:+966539683334" className="hover:underline">
            +966 539683334
          </a>
        </p>
      </div>
    </div>

    {/* Address */}
    <div className="flex items-start gap-6">
      <div className="p-4 rounded-full bg-[#ffd17a]/20 text-[#ffd17a]">
        <MapPin size={24} />
      </div>
      <div>
        <h4 className="text-xl font-semibold mb-1">{t("our-location")}</h4>
        <p className="text-gray-300">
          <a 
            href="https://maps.app.goo.gl/1hxVe5YzttHCwWUk9?g_st=aw" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Al Olaya, Shuraih Al Qadi, Riyadh, 9386
          </a>
        </p>
      </div>
    </div>
  </div>
</div>


          {/* Contact Form Column */}
          <div className="w-full">
            <form className="space-y-6">
              {/* Name Input */}
              <div>
                <label htmlFor="name" className="sr-only">{t("name")}</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  placeholder={t("name")}
                  className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors"
                />
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email" className="sr-only">{t("email")}</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  placeholder={t("email")}
                  className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors"
                />
              </div>

              {/* Phone Input */}
              <div>
                <label htmlFor="phone" className="sr-only">Phone</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone"
                  placeholder={t("phone")}
                  className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors"
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label htmlFor="message" className="sr-only">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  rows="4"
                  placeholder={t("message")}
                  className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-start">
                <button
                  type="submit"
                  className="px-8 py-4 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider transition-transform transform hover:scale-105"
                >
                  {t("send_message")}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;