"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { usePathname } from "next/navigation";

const ContactSection = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Language Text
  const text = {
    get_in_touch: isArabic ? "تواصل معنا" : "Get in Touch",
    contact_us: isArabic ? "اتصل بنا" : "Contact Us",
    contact_information: isArabic ? "معلومات الاتصال" : "Contact Information",
    email: isArabic ? "البريد الإلكتروني" : "Email",
    phone: isArabic ? "الهاتف" : "Phone",
    location: isArabic ? "موقعنا" : "Our Location",
    name: isArabic ? "الاسم" : "Name",
    message: isArabic ? "الرسالة" : "Message",
    send: isArabic ? "إرسال الرسالة" : "Send Message",
    requiredError: isArabic ? "جميع الحقول مطلوبة" : "All fields are required",
    successMessage: isArabic
      ? "تم إرسال رسالتك بنجاح! سنعاود الاتصال بك قريبًا."
      : "Message sent successfully! We will contact you shortly.",
    errorMessage: isArabic
      ? "حدث خطأ! يرجى المحاولة لاحقًا."
      : "Something went wrong. Please try again later.",
    sending: isArabic ? "جاري الإرسال..." : "Sending..."
  };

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
        throw new Error(text.requiredError);
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatusMessage(text.successMessage);
        setIsSuccess(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        throw new Error(data.error || text.errorMessage);
      }
    } catch (err) {
      setStatusMessage(err.message || text.errorMessage);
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

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full py-24 px-6 bg-[#1a1a1a] text-white overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-1 bg-[#ffd17a]" />
            <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">
              {text.get_in_touch}
            </span>
            <div className="w-16 h-1 bg-[#ffd17a]" />
          </div>
          <h2 className="text-6xl md:text-8xl font-bold uppercase tracking-tight" style={{ color: "#ffd17a" }}>
            {text.contact_us}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Info */}
          <div className="p-8 lg:p-12 bg-[#2a2a2a] border border-[#ffd17a] shadow-xl hover:scale-[1.02] transition-all duration-300">
            <h3 className="text-4xl lg:text-5xl font-bold mb-8 text-[#ffd17a]">
              {text.contact_information}
            </h3>

            <div className="space-y-8">
              {[
                { icon: <Mail size={24} />, title: text.email, value: "info@creativemark1", link: "mailto:info@creativemark1" },
                { icon: <Phone size={24} />, title: text.phone, value: "+966 575270141", link: "tel:+966575270141" },
                { icon: <MapPin size={24} />, title: text.location, value: "Al Olaya, Shuraih Al Qadi, Riyadh, 9386", link: "https://maps.app.goo.gl/1hxVe5YzttHCwWUk9?g_st=aw" }
              ].map((item, index) => (
                <div className="flex items-start gap-6" key={index}>
                  <div className="p-4 rounded-full bg-[#ffd17a]/20 text-[#ffd17a]">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-1">{item.title}</h4>
                    <p className="text-gray-300">
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {item.value}
                      </a>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {["name", "email", "phone", "message"].map((field) => (
              <div key={field}>
                {field !== "message" ? (
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    placeholder={text[field]}
                    className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:border-[#ffd17a] outline-none"
                  />
                ) : (
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={text.message}
                    className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:border-[#ffd17a] outline-none resize-none"
                  />
                )}
              </div>
            ))}

            <div className={`flex ${isArabic ? "justify-end" : "justify-start"}`}>
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-4 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider transition-transform hover:scale-105 disabled:opacity-50"
              >
                {loading ? text.sending : text.send}
              </button>
            </div>

            {statusMessage && (
              <p className={`mt-4 ${isSuccess ? "text-green-400" : "text-red-400"}`}>
                {statusMessage}
              </p>
            )}
          </form>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
