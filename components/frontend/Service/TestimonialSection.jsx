"use client";

import { usePathname } from "next/navigation";
import { Quote } from "lucide-react";

const testimonials = [
  {
    en: { quote: "CreativeMark helped us grow fast!", name: "John Smith", company: "Digital Corp" },
    ar: { quote: "ساعدتنا كريتيف مارك في تحقيق نمو سريع!", name: "أحمد علي", company: "شركة رقمية" },
  },
  {
    en: { quote: "Very professional and reliable service.", name: "David Lee", company: "Invest Co" },
    ar: { quote: "خدمة احترافية وموثوقة للغاية.", name: "خالد السعيد", company: "شركة استثمار" },
  },
  {
    en: { quote: "Highly recommended for startups.", name: "Sarah Adams", company: "StartUp Hub" },
    ar: { quote: "ننصح بها بشدة لرواد الأعمال.", name: "نور محمد", company: "حاضنة الأعمال" },
  },
];

export default function TestimonialsSection() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  return (
    <section className="relative w-full py-24 px-6 bg-[#1a1a1a]" dir={isArabic ? "rtl" : "ltr"}>
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-[#ffd17a]">
          {isArabic ? "آراء عملائنا" : "What Clients Say"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((item, i) => {
          const d = isArabic ? item.ar : item.en;
          return (
            <div key={i} className="bg-[#2a2a2a] p-8 border border-gray-700">
              <Quote size={40} className="text-[#ffd17a] opacity-50 mb-4" />
              <p className="text-lg text-gray-300 italic mb-4">
                “{d.quote}”
              </p>
              <div className="border-t border-gray-600 pt-3">
                <p className="text-white font-semibold">{d.name}</p>
                <p className="text-sm text-gray-400">{d.company}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
