"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ContactUsPage = () => {
  const { t } = useTranslation();
  const [status, setStatus] = useState({ loading: false, message: '', error: false });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      message: form.message.value,
    };

    setStatus({ loading: true, message: '', error: false });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        setStatus({ loading: false, message: "Message sent successfully!", error: false });
        form.reset();
      } else {
        setStatus({ loading: false, message: result.error || "Failed to send message", error: true });
      }
    } catch (err) {
      console.error(err);
      setStatus({ loading: false, message: "Error sending message", error: true });
    }
  };

const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3625.34309142068!2d46.69795!3d24.680730000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDQwJzUwLjYiTiA0NsKwNDEnNTIuNiJF!5e0!3m2!1sen!2ssa!4v1757518925694!5m2!1sen!2ssa";


  return (
    <div className="bg-[#1a1a1a] text-white">
      {/* Hero Section */}
      <section className="relative w-full py-32 md:py-48 px-6 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')` }}>
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 w-full max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">{t('contact_us')}</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">{t('contact_us_hero_subtitle')}</p>
        </div>
      </section>

      {/* Contact Form and Details Section */}
      <section className="relative w-full py-24 px-6 bg-[#1a1a1a] text-white overflow-hidden">
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            {/* Contact Details Column */}
            <div className="p-8 lg:p-12 bg-[#2a2a2a] border border-[#ffd17a] transition-all duration-300 hover:scale-[1.02] shadow-xl">
              <h3 className="text-4xl lg:text-5xl font-bold mb-8 text-[#ffd17a]">{t('our_details')}</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-full bg-[#ffd17a]/20 text-[#ffd17a]"><Mail size={24} /></div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">{t("email")}</h4>
                    <p className="text-gray-300"><a href="mailto:info@creativemark1.com" className="hover:underline">info@creativemark1.com</a></p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-full bg-[#ffd17a]/20 text-[#ffd17a]"><Phone size={24} /></div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">{t("phone")}</h4>
                    <p className="text-gray-300"><a href="tel:+966539683334" className="hover:underline">+966 53 9683334</a></p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-full bg-[#ffd17a]/20 text-[#ffd17a]"><MapPin size={24} /></div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">{t("our-location")}</h4>
                    <p className="text-gray-300"><a href="https://maps.app.goo.gl/1hxVe5YzttHCwWUk9?g_st=aw" target="_blank" rel="noopener noreferrer" className="hover:underline">Al Olaya, Shuraih Al Qadi, Riyadh, 9386</a></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="w-full">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder={t("name")} className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors rounded-sm" />
                <input type="email" name="email" placeholder={t("email")} className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors rounded-sm" />
                <input type="tel" name="phone" placeholder={t("phone")} className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors rounded-sm" />
                <textarea name="message" rows="4" placeholder={t("message")} className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors resize-none rounded-sm" />

                {/* Status Message */}
                {status.message && (
                  <p className={`text-sm ${status.error ? 'text-red-500' : 'text-green-500'}`}>
                    {status.message}
                  </p>
                )}

                <div className="flex justify-start">
                  <button
                    type="submit"
                    disabled={status.loading}
                    className="px-8 py-4 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider transition-transform transform hover:scale-105 rounded-sm disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status.loading ? "Sending..." : status.message && !status.error ? "Sent!" : t("send_message")}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative w-full py-16 px-6 bg-[#2a2a2a] overflow-hidden">
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight text-[#ffd17a] mb-4">{t("find_us")}</h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">{t("find_us_subtitle")}</p>
          </div>
          <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-xl border-4 border-[#ffd17a]/50 shadow-2xl">
            <iframe src={mapEmbedUrl} width="100%" height="450" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUsPage;
