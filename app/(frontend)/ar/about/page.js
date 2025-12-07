import Script from "next/script";
import AboutClient from "./AboutClient";

export const metadata = {
  title: "من نحن | كرييتيف مارك لخدمات الأعمال في السعودية",
  description:
    "تعرف على كرييتيف مارك، شركاؤك في تأسيس الشركات وتطوير الأعمال في السعودية. خبرة في دعم المستثمرين ورواد الأعمال لبناء نجاحهم في السوق السعودي.",
  keywords: [
    "من نحن كرييتيف مارك",
    "شركة كرييتيف مارك",
    "معلومات عن كرييتيف مارك",
    "شركة خدمات أعمال في السعودية",
    "خبراء تأسيس الشركات",
    "مستشارو أعمال في الرياض",
    "قيم كرييتيف مارك",
    "رؤية كرييتيف مارك",
    "رسالة كرييتيف مارك"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "من نحن | كرييتيف مارك لخدمات الأعمال",
    description:
      "خبراء في تأسيس الشركات، الاستثمار، وخدمات الأعمال في السعودية. نساعدك على الانطلاقة الصحيحة والنمو بثقة.",
    url: "https://www.creativemaark.com/ar/about",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "من نحن - كرييتيف مارك",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "من نحن | كرييتيف مارك لخدمات الأعمال",
    description:
      "كرييتيف مارك - شريكك الموثوق لحلول تأسيس الشركات والاستثمار في السعودية.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/ar/about",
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
                "name": "الرئيسية",
                "item": "https://www.creativemaark.com/ar"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "من نحن | كرييتيف مارك لخدمات الأعمال في السعودية",
                "item": "https://www.creativemaark.com/ar/about"
              }
            ]
          })
        }}
      />
      <AboutClient />
    </>
  );
}