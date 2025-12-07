import Script from "next/script";
import ContactClient from "./ContactClient";

export const metadata = {
  title: "اتصل بنا | كرييتيف مارك لخدمات الأعمال",
  description:
    "تواصل مع كرييتيف مارك للحصول على استشارة مجانية حول تأسيس الشركات وخدمات الأعمال في السعودية. فريقنا جاهز لمساعدتك عبر الهاتف أو الواتساب.",
  keywords: [
    "اتصل بنا كرييتيف مارك",
    "رقم كرييتيف مارك",
    "موقع كرييتيف مارك في الرياض",
    "تواصل مع كرييتيف مارك",
    "مكتب كرييتيف مارك",
    "استشارة تأسيس شركات",
    "رقم شركة تأسيس شركات في السعودية",
    "محادثة واتساب كرييتيف مارك",
    "عنوان كرييتيف مارك الرياض",
    "خدمات أعمال في السعودية تواصل"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "اتصل بنا | كرييتيف مارك",
    description:
      "تواصل معنا اليوم عبر الاتصال أو الواتساب للحصول على حلول أعمال احترافية في السعودية.",
    url: "https://www.creativemaark.com/ar/contact",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "اتصل بنا - كرييتيف مارك",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "اتصل بكرييتيف مارك لخدمات الأعمال",
    description:
      "استشارة مجانية لتأسيس الشركات وخدمات الأعمال. اتصل الآن بخبرائنا في الرياض.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/ar/contact",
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
              "availableLanguage": "Arabic"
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
                "name": "اتصل بنا | كرييتيف مارك لخدمات الأعمال",
                "item": "https://www.creativemaark.com/ar/contact"
              }
            ]
          })
        }}
      />
      <ContactClient />
    </>
  );
}