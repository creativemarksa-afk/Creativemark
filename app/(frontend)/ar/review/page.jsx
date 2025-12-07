import Script from "next/script";
import React from 'react'
import Reviews from '@/components/frontend/Reviews/Reviews'

export const metadata = {
  title: "تقييمات العملاء وآراؤهم | كرييتيف مارك",
  description:
    "اقرأ تجارب عملائنا الحقيقية وآراؤهم حول جودة خدمات كرييتيف مارك في تأسيس الشركات والاستشارات وتطوير الأعمال في السعودية.",
  keywords: [
    "تقييمات العملاء",
    "آراء العملاء",
    "قصص نجاح",
    "تجارب العملاء",
    "رضا العملاء",
    "تعليقات العملاء",
    "مراجعات كرييتيف مارك",
    "آراء عن خدمات تأسيس الشركات",
    "شهادات العملاء",
    "توصيات العملاء"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "آراء العملاء وشهاداتهم | كرييتيف مارك",
    description:
      "شاهد آراء وشهادات العملاء عن خدمات كرييتيف مارك وخبرتنا في دعم تأسيس الأعمال في السعودية.",
    url: "https://www.creativemaark.com/ar/reviews",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "تقييمات العملاء كرييتيف مارك",
      }
    ],
    locale: "ar_SA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "تقييمات وشهادات العملاء | كرييتيف مارك",
    description:
      "تعرف على آراء العملاء في خدماتنا ومساهمتنا في نجاح مشاريعهم.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/ar/reviews",
    languages: {
      en: "https://www.creativemaark.com/en/reviews",
      ar: "https://www.creativemaark.com/ar/reviews",
    },
  },
};


const ReviewsPage = () => {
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
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "50"
            },
            "sameAs": [
              "https://www.creativemaark.com"
            ]
          })
        }}
      />
      <Script
        id="aggregate-rating-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AggregateRating",
            "itemReviewed": {
              "@type": "LocalBusiness",
              "name": "Creativemark Business Services"
            },
            "ratingValue": "4.9",
            "bestRating": "5",
            "reviewCount": "50"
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
                "name": "تقييمات العملاء وآراءهم | كرييتيف مارك",
                "item": "https://www.creativemaark.com/ar/review"
              }
            ]
          })
        }}
      />
      <Reviews/>
    </>
  )
}

export default ReviewsPage