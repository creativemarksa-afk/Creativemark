"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    id: "establishing-companies",
    en: {
      title: "Establishing Companies",
      desc: "Company formation services in Saudi Arabia for citizens, GCC, and foreign investors.",
    },
    ar: {
      title: "تأسيس الشركات",
      desc: "خدمات تأسيس الشركات في السعودية للمواطنين، والخليجيين، والمستثمرين الأجانب.",
    },
    img: "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/Establish_Company-min_yaotoi.png",
    cat: "01",
  },
  {
    id: "acquiring-foreign-companies",
    en: {
      title: "Acquiring Foreign Companies",
      desc: "Assisting with acquiring foreign companies in 10+ countries.",
    },
    ar: {
      title: "الاستحواذ على الشركات الأجنبية",
      desc: "مساعدتك في الاستحواذ على شركات أجنبية في أكثر من 10 دول.",
    },
    img: "https://res.cloudinary.com/do5garmht/image/upload/v1757950785/Acquiring_comoany-min_sakhad.png",
    cat: "02",
  },
  {
    id: "establishing-saudi-companies",
    en: {
      title: "Establishing Saudi Companies in UAE",
      desc: "We help Saudi companies expand to UAE easily.",
    },
    ar: {
      title: "تأسيس شركات سعودية في الإمارات",
      desc: "نساعد الشركات السعودية على التوسع في الإمارات بسهولة.",
    },
    img: "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/Companu_in_uae-min_vgglaa.png",
    cat: "03",
  },
  {
    id: "taxes-and-budgets",
    en: {
      title: "Taxes and Budgets",
      desc: "Everything related to taxes and financial planning.",
    },
    ar: {
      title: "الضرائب والميزانيات",
      desc: "كل ما يتعلق بالضرائب والميزانيات والتخطيط المالي.",
    },
    img: "https://res.cloudinary.com/do5garmht/image/upload/v1757950786/taxes-min_auuzxe.png",
    cat: "04",
  },
  {
    id: "human-resources-and-auditing",
    en: {
      title: "HR & Auditing",
      desc: "Professional HR services and financial auditing.",
    },
    ar: {
      title: "الموارد البشرية والتدقيق",
      desc: "خدمات موارد بشرية وتدقيق مالي باحترافية.",
    },
    img: "https://res.cloudinary.com/do5garmht/image/upload/v1757950789/human_resources-min_xnwbhv.png",
    cat: "05",
  },
  {
    id: "organizing-investment-tours",
    en: {
      title: "Organizing Investment Tours",
      desc: "Corporate investment tours for new opportunities.",
    },
    ar: {
      title: "تنظيم الجولات الاستثمارية",
      desc: "تنظيم جولات استثمارية لفتح فرص جديدة.",
    },
    img: "https://res.cloudinary.com/do5garmht/image/upload/v1757950788/invester-min_lyv0ok.png",
    cat: "08",
  },
  {
    id: "quality-certificates",
    en: {
      title: "ISO & Quality Certificates",
      desc: "Assisting to obtain ISO and quality certifications.",
    },
    ar: {
      title: "شهادات الجودة",
      desc: "مساعدتك للحصول على شهادات الجودة مثل ISO وغيرها.",
    },
    img: "https://res.cloudinary.com/do5garmht/image/upload/v1757951527/certificates-min_jzglwz.png",
    cat: "09",
  },
  {
    id: "providing-suitable-headquarters",
    en: {
      title: "Providing Suitable Offices",
      desc: "We help you get the ideal business headquarters.",
    },
    ar: {
      title: "توفير مقرات مناسبة",
      desc: "نوفر مقرات مناسبة لاحتياجات أعمالك.",
    },
    img: "https://res.cloudinary.com/do5garmht/image/upload/v1757951527/headquarter-min_fipxyp.png",
    cat: "10",
  },
];

export default function ServicesCards() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const [active, setActive] = useState(null);

  return (
    <section className="relative w-full py-24 px-6 text-white" dir={isArabic ? "rtl" : "ltr"}>
      <div className="text-center mb-14">
        <h2 className="text-5xl font-bold text-[#ffd17a]">
          {isArabic ? "خدماتنا" : "Our Services"}
        </h2>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((srv) => (
          <Link key={srv.id} href={`/${isArabic ? "ar" : "en"}/services/${srv.id}`}>
            <div
              className="border border-white/20 hover:border-white/40 transition p-4 min-h-[360px] cursor-pointer"
              onMouseEnter={() => setActive(srv.img)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="relative h-40 mb-4">
                <Image
                  src={srv.img}
                  alt={isArabic ? srv.ar.title : srv.en.title}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="block text-[#ffd17a] font-bold mb-1">{srv.cat}</span>

              <h3 className="text-xl font-semibold mb-2">
                {isArabic ? srv.ar.title : srv.en.title}
              </h3>

              <p className="text-gray-300 text-sm line-clamp-3">
                {isArabic ? srv.ar.desc : srv.en.desc}
              </p>

              <span className="text-[#ffd17a] text-sm block mt-6">
                {isArabic ? "المزيد →" : "Learn More →"}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
