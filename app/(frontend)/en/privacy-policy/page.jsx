
import Script from "next/script";
import PrivacyPolicyPage from '@/components/frontend/Privacy/PrivacyAndPolicy'
import React from 'react'

export const metadata = {
  title: "Privacy Policy in Saudi Arabia | CreativeMark",
  description:
    "Learn how CreativeMark collects, uses, and protects personal and business information in compliance with Saudi Arabia privacy laws. We ensure secure and transparent data handling.",
  keywords: [
    "privacy policy Saudi Arabia",
    "CreativeMark privacy policy",
    "data protection Saudi Arabia",
    "personal information security",
    "privacy rights KSA",
    "website privacy policy",
    "data privacy compliance",
    "information security policy",
    "user data protection Saudi Arabia",
    "online privacy protection"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "Privacy Policy | CreativeMark",
    description:
      "Our commitment to protecting your data and privacy in compliance with Saudi Arabia regulations.",
    url: "https://www.creativemaark.com/en/privacy-policy",
    siteName: "CreativeMark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "CreativeMark Privacy Policy",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | CreativeMark",
    description: "Understand how CreativeMark protects your personal and business information.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en/privacy-policy",
    languages: {
      en: "https://www.creativemaark.com/en/privacy-policy",
      ar: "https://www.creativemaark.com/ar/privacy-policy",
    },
  },
};


const PrivacyPage = () => {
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
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Privacy Policy in Saudi Arabia | CreativeMark",
                "item": "https://www.creativemaark.com/en/privacy-policy"
              }
            ]
          })
        }}
      />
      <PrivacyPolicyPage/>
    </>
  )
}

export default PrivacyPage