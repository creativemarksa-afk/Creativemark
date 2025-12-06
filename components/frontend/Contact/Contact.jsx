"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { usePathname } from "next/navigation";

const WHATSAPP_LINK = "https://wa.me/+966575270141";
const PHONE_NUMBER = "+966575270141";
const MAP_LINK = "https://maps.app.goo.gl/1hxVe5YzttHCwWUk9?g_st=aw";
const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3625.34309142068!2d46.69795!3d24.68073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjTCsDQwJzUwLjYiTiA0NsKwNDEnNTIuNiJF!5e0!3m2!1sen!2ssa";

const Contact = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const dir = isArabic ? "rtl" : "ltr";
  const lang = isArabic ? "ar" : "en";

  const [status, setStatus] = useState({
    loading: false,
    message: "",
    error: false,
  });

  const text = {
    title: isArabic ? "تواصل معنا" : "Contact Us",
    subtitle: isArabic
      ? "يسعدنا أن نكون جزءاً من نجاحك — تواصل معنا الآن"
      : "We’d love to help — Reach out anytime!",
    detailsTitle: isArabic ? "معلومات التواصل" : "Contact Details",
    name: isArabic ? "الاسم" : "Name",
    email: isArabic ? "البريد الإلكتروني" : "Email",
    phone: isArabic ? "رقم الجوال" : "Phone",
    message: isArabic ? "رسالتك" : "Message",
    send: isArabic ? "إرسال" : "Send",
    sent: isArabic ? "تم الإرسال!" : "Message Sent!",
    sending: isArabic ? "جاري الإرسال..." : "Sending...",
    findUs: isArabic ? "موقعنا" : "Find Us",
    findUsSubtitle: isArabic
      ? "نحن هنا لخدمتك — تفضل بزيارتنا"
      : "We are located here — come visit us",
    successMsg: isArabic
      ? "تم إرسال رسالتك بنجاح! سنعود إليك قريبًا"
      : "Your message was sent successfully! We’ll contact you soon.",
    errorMsg: isArabic
      ? "حدث خطأ أثناء الإرسال — حاول مرة أخرى"
      : "Something went wrong — please try again.",
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, message: "", error: false });

    try {
      const data = Object.fromEntries(new FormData(e.target).entries());
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (res.ok) {
        e.target.reset();
        setStatus({ loading: false, message: text.successMsg, error: false });
      } else {
        setStatus({ loading: false, message: text.errorMsg, error: true });
      }
    } catch {
      setStatus({ loading: false, message: text.errorMsg, error: true });
    }
  };

  return (
    <main className="bg-[#1a1a1a] text-white" dir={dir} lang={lang}>
      {/* Hero */}
      <section
        className="relative py-32 md:py-48 text-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-[#ffd17a]">
            {text.title}
          </h1>
          <p className="mt-4 text-gray-300 text-lg">{text.subtitle}</p>
        </div>
      </section>

      {/* Contact Box */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid gap-12 md:grid-cols-2">
        {/* Details */}
        <div className="bg-[#242021] border border-[#ffd17a] p-8 space-y-6">
          <h2 className="text-3xl font-bold text-[#ffd17a]">{text.detailsTitle}</h2>

          <div className="space-y-4 text-gray-300 text-sm">
            <a href="mailto:info@creativemark1.com" className="flex gap-3 hover:text-[#ffd17a]">
              <Mail size={20} /> info@creativemark1.com
            </a>

            <a href={`tel:${PHONE_NUMBER}`} className="flex gap-3 hover:text-[#ffd17a]">
              <Phone size={20} /> +966 57 527 0141
            </a>

            <a
              href={MAP_LINK}
              target="_blank"
              className="flex gap-3 hover:text-[#ffd17a]"
            >
              <MapPin size={20} /> Al Olaya, Riyadh — Saudi Arabia
            </a>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder={text.name}
            className="w-full bg-transparent border-b border-gray-700 p-3 focus:border-[#ffd17a] outline-none"
          />
          <input
            name="email"
            placeholder={text.email}
            type="email"
            className="w-full bg-transparent border-b border-gray-700 p-3 focus:border-[#ffd17a] outline-none"
          />
          <input
            name="phone"
            placeholder={text.phone}
            className="w-full bg-transparent border-b border-gray-700 p-3 focus:border-[#ffd17a] outline-none"
          />
          <textarea
            name="message"
            placeholder={text.message}
            rows={4}
            className="w-full bg-transparent border-b border-gray-700 p-3 focus:border-[#ffd17a] outline-none resize-none"
          />

          {status.message && (
            <p
              className={`text-sm ${
                status.error ? "text-red-400" : "text-[#ffd17a]"
              }`}
            >
              {status.message}
            </p>
          )}

          <button
            type="submit"
            disabled={status.loading}
            className="bg-[#ffd17a] text-black px-6 py-3 font-bold hover:opacity-80 disabled:opacity-60"
          >
            {status.loading ? text.sending : text.send}
          </button>
        </form>
      </section>

      {/* Map */}
      <section className="px-6 py-16 bg-[#242021] border-t border-[#ffd17a]">
        <h2 className="text-center text-4xl font-bold text-[#ffd17a] mb-6">
          {text.findUs}
        </h2>
        <div className="max-w-5xl mx-auto h-[350px] border-2 border-[#ffd17a]">
          <iframe
            src={MAP_EMBED}
            width="100%"
            height="100%"
            loading="lazy"
            className="w-full h-full"
            style={{ border: 0 }}
          />
        </div>
      </section>
    </main>
  );
};

export default Contact;
