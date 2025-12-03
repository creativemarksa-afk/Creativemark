"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";

const ContactSection = () => {
  const { t, i18n } = useTranslation();

  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage("");
    setIsSuccess(false);

    try {
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error(t("requiredError"));
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatusMessage(t("successMessage"));
        setIsSuccess(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        throw new Error(data.error || t("errorMessage"));
      }
    } catch (error) {
      setStatusMessage(error.message || t("errorMessage"));
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => {
        setStatusMessage("");
        setIsSuccess(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess]);

  // Check if current language is Arabic
  const isArabic = i18n.language === "ar";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className={`relative w-full py-24 px-6 bg-[#1a1a1a] text-white overflow-hidden`}
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-1 bg-[#ffd17a]" />
            <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">{t("get_in_touch")}</span>
            <div className="w-16 h-1 bg-[#ffd17a]" />
          </div>
          <h2 className="text-6xl md:text-8xl font-bold uppercase tracking-tight" style={{ color: "#ffd17a" }}>
            {t("contact_us")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Contact Details */}
          <div className="p-8 lg:p-12 bg-[#2a2a2a] border border-[#ffd17a] transition-all duration-300 hover:scale-[1.02] shadow-xl">
            <h3 className="text-4xl lg:text-5xl font-bold mb-8 text-[#ffd17a]">{t("contact_information")}</h3>
            <div className="space-y-8">
              {[
                { icon: <Mail size={24} />, title: t("email"), value: "info@creativemark1", link: "mailto:info@creativemark1" },
                { icon: <Phone size={24} />, title: t("phone"), value: "+966 575270141", link: "tel:+966575270141" },
                { icon: <MapPin size={24} />, title: t("our-location"), value: "Al Olaya, Shuraih Al Qadi, Riyadh, 9386", link: "https://maps.app.goo.gl/1hxVe5YzttHCwWUk9?g_st=aw" }
              ].map((item, index) => (
                <div className="flex items-start gap-6" key={index}>
                  <div className="p-4 rounded-full bg-[#ffd17a]/20 text-[#ffd17a]">{item.icon}</div>
                  <div className={`text-${isArabic ? "right" : "left"}`}>
                    <h4 className="text-xl font-semibold mb-1">{item.title}</h4>
                    <p className="text-gray-300"><a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.value}</a></p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full">
            <form className="space-y-6" onSubmit={handleSubmit}>
              {["name", "email", "phone", "message"].map((field) => (
                <div key={field}>
                  {field !== "message" ? (
                    <input
                      type={field === "email" ? "email" : "text"}
                      name={field}
                      value={formData[field]}
                      onChange={handleChange}
                      placeholder={t(field)}
                      className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors"
                    />
                  ) : (
                    <textarea
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t("message")}
                      className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors resize-none"
                    />
                  )}
                </div>
              ))}

              <div className={`flex ${isArabic ? "justify-end" : "justify-start"}`}>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-4 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? t("sending") : t("send_message")}
                </button>
              </div>

              {statusMessage && <p className={`mt-4 ${isSuccess ? "text-green-400" : "text-red-400"} text-${isArabic ? "right" : "left"}`}>{statusMessage}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
