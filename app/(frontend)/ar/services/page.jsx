import Script from "next/script";
import ServicesClient from "./ServicesClient";

export const metadata = {
  title: "خدمات كرييتيف مارك للأعمال في السعودية",
  description:
    "مجموعة متكاملة من خدمات الأعمال في السعودية تشمل تأسيس الشركات، خدمات برو، التراخيص الاستثمارية، المحاسبة والضرائب، واستشارات النمو. فريق خبراء لمساعدتك في كل خطوة.",
  keywords: [
    "خدمات الأعمال في السعودية",
    "خدمات تأسيس الشركات",
    "خدمات برو",
    "الترخيص الاستثماري للأجانب",
    "خدمات محاسبية",
    "استشارات أعمال",
    "محاسب قانوني في الرياض",
    "خدمات السجل التجاري",
    "خدمات الشركات في السعودية",
    "استشارات نمو الأعمال"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "خدمات كرييتيف مارك للأعمال في السعودية",
    description:
      "حلول أعمال احترافية تشمل تأسيس الشركات، خدمات برو، الاستثمار، والمحاسبة. تواصل معنا الآن لتعزيز نجاح عملك.",
    url: "https://www.creativemaark.com/ar/services",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "خدمات الأعمال في السعودية - كرييتيف مارك",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "خدمات كرييتيف مارك للأعمال",
    description:
      "أفضل حلول وخدمات الأعمال في السعودية لتأسيس الشركات والمحاسبة وخدمات برو. فريق خبير لخدمتك.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/ar/services",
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
            "name": "خدمات الأعمال والاستشارات",
            "description": "مجموعة متكاملة من خدمات الأعمال في السعودية تشمل تأسيس الشركات، خدمات برو، التراخيص الاستثمارية، المحاسبة والضرائب",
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
                "name": "الرئيسية",
                "item": "https://www.creativemaark.com/ar"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "خدمات كرييتيف مارك للأعمال في السعودية",
                "item": "https://www.creativemaark.com/ar/services"
              }
            ]
          })
        }}
      />
      <ServicesClient />
    </>
  );
}
