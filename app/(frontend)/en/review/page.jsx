"use client";

import Script from "next/script";
import Reviews from "@/components/frontend/Reviews/Reviews";

export const metadata = {
  title: "Client Reviews & Testimonials | Creativemark",
  description:
    "Read real reviews and testimonials from our satisfied clients about Creativemark's business setup and consulting services in Saudi Arabia.",
  keywords: [
    "Client reviews",
    "Customer testimonials",
    "Business setup reviews",
    "Company formation reviews",
    "Saudi business services feedback",
    "Creativemark reviews",
    "Corporate service testimonials",
    "Client satisfaction",
    "Success stories",
    "Client opinions"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "Client Reviews & Testimonials | Creativemark",
    description:
      "Discover what our clients say about our company formation and business growth services in Saudi Arabia.",
    url: "https://www.creativemaark.com/en/reviews",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "Client Reviews Creativemark",
      }
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Client Reviews & Testimonials | Creativemark",
    description:
      "See how clients rate our business setup support and consulting expertise.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en/reviews",
    languages: {
      en: "https://www.creativemaark.com/en/reviews",
      ar: "https://www.creativemaark.com/ar/reviews",
    },
  },
};

const ReviewsPage = () => {
  return (
    <>
      {/* Local Business Schema */}
      <Script
        id="local-business-schema-en"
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
          }),
        }}
      />

      {/* Aggregate Rating Schema */}
      <Script
        id="aggregate-rating-schema-en"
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
          }),
        }}
      />

      {/* Breadcrumb Schema */}
      <Script
        id="breadcrumb-schema-en"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.creativemaark.com/en",
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Client Reviews & Testimonials",
                "item": "https://www.creativemaark.com/en/reviews",
              }
            ]
          }),
        }}
      />

      <Reviews />
    </>
  );
};

export default ReviewsPage;
