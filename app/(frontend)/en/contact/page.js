import Script from "next/script";
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact CreativeMark | Business Setup Experts in Saudi Arabia",
  description:
    "Contact CreativeMark for fast and professional company formation and business support services in Saudi Arabia. Call or WhatsApp us to get a free consultation for your business setup in Riyadh.",
  keywords: [
    "contact creative mark",
    "contact business setup saudi arabia",
    "company formation support KSA",
    "business consulting Riyadh",
    "contact business advisors Saudi",
    "PRO services contact Saudi Arabia",
    "business setup consultation Saudi Arabia",
    "call company formation Riyadh",
    "WhatsApp business setup Saudi Arabia"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "Contact CreativeMark | Business Setup Support in Saudi Arabia",
    description:
      "Get in touch with our experts for company formation, business setup, and licensing services in Saudi Arabia.",
    url: "https://www.creativemaark.com/en/contact",
    siteName: "CreativeMark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "Contact CreativeMark in Riyadh",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact CreativeMark | Business Setup Experts in Saudi Arabia",
    description:
      "Message or call us to get expert assistance with your company formation in Saudi Arabia.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en/contact",
    languages: {
      en: "https://www.creativemaark.com/en/contact",
      ar: "https://www.creativemaark.com/ar/contact",
    },
  },
};


export default function ContactPage() {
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
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+966575270141",
              "contactType": "customer service",
              "availableLanguage": "English"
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
                "name": "Contact CreativeMark | Business Setup Experts in Saudi Arabia",
                "item": "https://www.creativemaark.com/en/contact"
              }
            ]
          })
        }}
      />
      <ContactClient />
    </>
  );
}