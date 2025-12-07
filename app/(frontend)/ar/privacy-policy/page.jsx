
import Script from "next/script";
import PrivacyPolicyPage from '@/components/frontend/Privacy/PrivacyAndPolicy'
import React from 'react'

export const metadata = {
  title: "سياسة الخصوصية | كرييتيف مارك",
  description:
    "تعرف على سياسة الخصوصية لدى كرييتيف مارك وكيف نحمي بياناتك ومعلوماتك الشخصية وفقًا لأفضل معايير حماية البيانات في المملكة العربية السعودية.",
  keywords: [
    "سياسة الخصوصية",
    "حماية البيانات",
    "المعلومات الشخصية",
    "خصوصية البيانات",
    "أمان البيانات",
    "الخصوصية عبر الإنترنت",
    "جمع البيانات",
    "حماية بيانات المستخدم",
    "خصوصية بيانات الشركة",
    "سياسة خصوصية الموقع"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "سياسة الخصوصية | كرييتيف مارك",
    description:
      "تعرف على كيفية تعامل كرييتيف مارك مع بياناتك الشخصية وحمايتها وفق المعايير المحلية للخصوصية.",
    url: "https://www.creativemaark.com/ar/privacy-policy",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "سياسة خصوصية كرييتيف مارك",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "سياسة الخصوصية | كرييتيف مارك",
    description:
      "نحن ملتزمون بحماية معلوماتك وخصوصية بياناتك وفقًا لأفضل الممارسات.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/ar/privacy-policy",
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
                "name": "الرئيسية",
                "item": "https://www.creativemaark.com/ar"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "سياسة الخصوصية | كرييتيف مارك",
                "item": "https://www.creativemaark.com/ar/privacy-policy"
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