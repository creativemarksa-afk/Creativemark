import Script from "next/script";
import React from 'react'
import Reviews from '@/components/frontend/Reviews/Reviews'

export const metadata = {
  title: "Client Reviews & Success Stories | CreativeMark Saudi Arabia",
  description:
    "See what clients say about CreativeMark’s business setup and consulting services in Saudi Arabia. Real reviews from entrepreneurs and investors we’ve helped succeed.",
  keywords: [
    "client reviews CreativeMark",
    "business consulting testimonials",
    "company formation reviews Riyadh",
    "entrepreneur success stories Saudi Arabia",
    "business setup testimonials KSA",
    "customer feedback CreativeMark"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "Client Reviews | Real Testimonials from Saudi Arabia Businesses",
    description:
      "Read real client testimonials about our business setup and advisory services across Saudi Arabia.",
    url: "https://www.creativemaark.com/en/review",
    siteName: "CreativeMark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "CreativeMark Client Reviews",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Client Reviews | CreativeMark",
    description:
      "Discover how CreativeMark supports successful business launches in Saudi Arabia through client testimonials.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en/review",
    languages: {
      en: "https://www.creativemaark.com/en/review",
      ar: "https://www.creativemaark.com/ar/review",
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
                "name": "Home",
                "item": "https://www.creativemaark.com/en"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Client Reviews & Success Stories | CreativeMark Saudi Arabia",
                "item": "https://www.creativemaark.com/en/review"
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