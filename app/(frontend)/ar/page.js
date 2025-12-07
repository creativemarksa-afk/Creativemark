import HomeClient from "./HomeClient";
import Script from "next/script";

export const metadata = {
  title: "تأسيس الشركات في السعودية | إصدار سجل تجاري خلال 24 ساعة | كرييتيف مارك",
  description:
    "نؤسس شركتك في السعودية بسرعة واحترافية. إصدار السجل التجاري، ترخيص مستثمر أجنبي، وخدمات برو في الرياض. تواصل معنا لبدء شركتك اليوم!",
  keywords: [
    "تأسيس شركة في السعودية",
    "تأسيس شركات في الرياض",
    "إصدار سجل تجاري",
    "تجديد سجل تجاري",
    "ترخيص مستثمر أجنبي",
    "خدمات برو الرياض",
    "الاستثمار في السعودية",
    "بدء نشاط تجاري في السعودية",
    "شركة استشارات أعمال",
    "إجراءات تأسيس الشركات"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "تأسيس الشركات في السعودية | إصدار سجل تجاري خلال 24 ساعة",
    description:
      "نساعدك في تأسيس شركتك بالسعودية بخطوات سهلة وسريعة. اتصل بنا الآن لبدء الإجراءات فوراً!",
    url: "https://www.creativemaark.com/ar",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "تأسيس الشركات في السعودية - كرييتيف مارك",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "تأسيس الشركات في السعودية | كرييتيف مارك",
    description:
      "ابدأ شركتك في السعودية مع خبراء تأسيس الشركات في الرياض. خدمة عملاء عبر الواتساب!",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    ],
    site: "@creativemark7",
  },

  geo: {
    region: "SA",
    placename: "Riyadh",
  },

  authors: [
    {
      name: "Creativemark Team",
      url: "https://www.creativemaark.com/",
    },
  ],

  alternates: {
    canonical: "https://www.creativemaark.com/ar",
    languages: {
      en: "https://www.creativemaark.com/en",
      ar: "https://www.creativemaark.com/ar",
    },
  },
};

export default function HomePage() {
  return (
    <>
      <HomeClient />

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
             }
           ]
         })
       }}
     />
    </>
  );
}
