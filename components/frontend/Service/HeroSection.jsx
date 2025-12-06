"use client";

import { usePathname } from "next/navigation";

export default function HeroSection() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  return (
    <section
      className="relative w-full py-32 md:py-48 px-6 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop')",
      }}
      dir={isArabic ? "rtl" : "ltr"}
      lang={isArabic ? "ar" : "en"}
    >
      <div className="absolute inset-0 bg-black/70 z-10" />

      <div className="relative z-20 w-full max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight text-[#ffd17a] mb-4">
          {isArabic ? "خدماتنا" : "Our Services"}
        </h1>

        <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto">
          {isArabic
            ? "نقدم خدمات احترافية تساعد في تطوير أعمالك وتحقيق أهدافك"
            : "Crafting Exceptional Experiences to help you grow your business"}
        </p>
      </div>
    </section>
  );
}
