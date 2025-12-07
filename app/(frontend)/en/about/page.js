import Script from "next/script";
import AboutClient from "./AboutClient";

export const metadata = {
  title: "About CreativeMark | Business Setup Experts in Saudi Arabia",
  description:
    "CreativeMark is a leading business solutions provider in Saudi Arabia, helping startups and investors with company formation, PRO services, and long-term business growth.",
  keywords: [
    "About CreativeMark",
    "business setup consultants Saudi Arabia",
    "startup support Saudi Arabia",
    "company formation experts in Riyadh",
    "business consulting in Saudi Arabia",
    "trusted business solutions provider KSA",
    "who we are CreativeMark",
    "CreativeMark mission and vision",
    "why choose CreativeMark",
    "business setup company Saudi Arabia"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "About CreativeMark | Business Setup Experts in Saudi Arabia",
    description:
      "Learn how CreativeMark supports entrepreneurs and investors with professional company formation and business services across Saudi Arabia.",
    url: "https://www.creativemaark.com/en/about",
    siteName: "CreativeMark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "About CreativeMark Business Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "About CreativeMark | Business Solutions in Saudi Arabia",
    description:
      "Your trusted partner in company formation and business services in Saudi Arabia.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en/about",
    languages: {
      en: "https://www.creativemaark.com/en/about",
      ar: "https://www.creativemaark.com/ar/about",
    },
  },
};


export default function AboutPage() {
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
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Creativemark Business Services",
            "url": "https://www.creativemaark.com",
            "logo": "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+966575270141",
              "contactType": "customer service"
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
                "name": "Home",
                "item": "https://www.creativemaark.com/en"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "About CreativeMark | Business Setup Experts in Saudi Arabia",
                "item": "https://www.creativemaark.com/en/about"
              }
            ]
          })
        }}
      />
      <AboutClient />
    </>
  );
}