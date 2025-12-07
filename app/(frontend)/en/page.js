import Script from "next/script";
import Home from "./Home";

export const metadata = {
  title: "Business Setup & Company Formation in Saudi Arabia | CreativeMark",
  description:
    "Launch your business in Saudi Arabia with CreativeMark — experts in commercial registration, MISA licensing, PRO services, and business setup in Riyadh. Fast processing & full support.",
  keywords: [
    "business setup Saudi Arabia",
    "company formation Riyadh",
    "commercial registration Saudi Arabia",
    "MISA license Saudi Arabia",
    "foreign investor license Saudi Arabia",
    "business consulting Saudi Arabia",
    "startup support Riyadh",
    "PRO services Riyadh"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "Company Formation & Business Setup in Saudi Arabia | CreativeMark",
    description:
      "Fast and hassle-free business setup in Saudi Arabia. CR issuance, MISA license, PRO services, and full business support for entrepreneurs and investors.",
    url: "https://www.creativemaark.com/en",
    siteName: "CreativeMark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "Business Setup in Saudi Arabia - CreativeMark",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Business Setup in Saudi Arabia | CreativeMark",
    description:
      "Start your company in Saudi Arabia — CR, MISA license, and PRO services with expert guidance.",
    site: "@creativemark7",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"
    ],
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en",
    languages: {
      en: "https://www.creativemaark.com/en",
      ar: "https://www.creativemaark.com/ar",
    },
  },
};

export default function HomePage() {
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
                "name": "Home",
                "item": "https://www.creativemaark.com/en"
              }
            ]
          })
        }}
      />
      <Home />
    </>
  );
}
