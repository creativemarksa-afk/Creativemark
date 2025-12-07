import Script from "next/script";
import Projects from '@/components/frontend/Projects/Projects'
import React from 'react'

export const metadata = {
  title: "مشاريعنا | كرييتيف مارك - قصص نجاح ودراسات حالة",
  description:
    "استكشف مشاريع كرييتيف مارك الناجحة ودراسات الحالة التي توضح كيف نساعد الشركات ورواد الأعمال في السعودية على تحقيق نمو حقيقي ونتائج ملموسة.",
  keywords: [
    "مشاريع كرييتيف مارك",
    "قصص نجاح",
    "دراسات حالة",
    "محفظة الأعمال",
    "مشاريع استشارات الأعمال",
    "مشاريع تأسيس الشركات",
    "مشاريع العلامات التجارية",
    "نجاحات الشركات الناشئة",
    "نماذج أعمال ناجحة",
    "حالات نجاح العملاء"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "مشاريعنا | قصص نجاح ودراسات حالة - كرييتيف مارك",
    description:
      "شاهد كيف ساعدنا الشركات الناشئة ورواد الأعمال على بناء هويات قوية وتأسيس أعمال ناجحة في السعودية.",
    url: "https://www.creativemaark.com/ar/projects",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "مشاريع كرييتيف مارك",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "مشاريع أعمال ناجحة | كرييتيف مارك",
    description:
      "اكتشف نماذج أعمال ومشاريع ناجحة ساعدنا في تطويرها داخل السعودية.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/ar/projects",
    languages: {
      en: "https://www.creativemaark.com/en/projects",
      ar: "https://www.creativemaark.com/ar/projects",
    },
  },
};


const ProjectsPage = () => {
  return (
    <>
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Creativemark Business Services",
            "url": "https://www.creativemaark.com",
            "telephone": "+966575270141",
            "logo": "/images/CreativemarkFavicon.png",
            "image": "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Riyadh",
              "addressRegion": "Riyadh",
              "addressCountry": "SA"
            },
            "sameAs": [
              "https://www.creativemaark.com"
            ]
          })
        }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "الرئيسية",
                "item": "https://www.creativemaark.com/ar"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "مشاريعنا - المحفظة ودراسات الحالة | كرييتيف مارك",
                "item": "https://www.creativemaark.com/ar/projects"
              }
            ]
          })
        }}
      />
      <Projects/>
    </>
  )
}

export default ProjectsPage