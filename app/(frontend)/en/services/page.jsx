import Script from "next/script";
import ServicesClient from "./ServicesClient";

export const metadata = {
  title: "Business Setup & Consulting Services in Saudi Arabia | CreativeMark",
  description:
    "CreativeMark provides company formation, PRO services, accounting, branding, and business development solutions in Saudi Arabia. Expert support for entrepreneurs and investors.",
  keywords: [
    "business setup Saudi Arabia",
    "company formation services Riyadh",
    "business consulting KSA",
    "startup services Saudi Arabia",
    "PRO services Riyadh",
    "commercial registration Saudi Arabia",
    "foreign investor license Saudi Arabia",
    "accounting and VAT services Saudi Arabia",
    "branding and marketing services Saudi Arabia",
    "entrepreneur business support KSA"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "Business Services & Company Formation in Saudi Arabia | CreativeMark",
    description:
      "Start, grow, and expand your business in Saudi Arabia with CreativeMark’s expert services: CR issuance, MISA licensing, accounting, and branding.",
    url: "https://www.creativemaark.com/en/services",
    siteName: "CreativeMark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "CreativeMark Business Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Business Consulting & Setup Services | CreativeMark",
    description:
      "Launch your business in Saudi Arabia. We deliver fast and hassle-free company formation and business support services.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en/services",
    languages: {
      en: "https://www.creativemaark.com/en/services",
      ar: "https://www.creativemaark.com/ar/services",
    },
  },
};


export default function ServicesPage() {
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
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Business Setup & Consulting Services",
            "description": "Comprehensive business services including company formation, PRO services, accounting, branding, and business development solutions in Saudi Arabia",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Creativemark Business Services",
              "url": "https://www.creativemaark.com"
            },
            "areaServed": {
              "@type": "Country",
              "name": "Saudi Arabia"
            },
            "serviceType": "Business Consulting"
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
                "name": "Business Setup & Consulting Services in Saudi Arabia | CreativeMark",
                "item": "https://www.creativemaark.com/en/services"
              }
            ]
          })
        }}
      />
      <ServicesClient />
    </>
  );
}