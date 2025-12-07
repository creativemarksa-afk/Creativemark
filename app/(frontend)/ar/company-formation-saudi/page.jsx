import React from 'react'
import CompanyFormation from '@/components/frontend/CompanyFormation/CompanyFormation';

export const metadata = {
  title: "تأسيس شركة في السعودية | إصدار السجل التجاري بسرعة",
  description:
    "خدمات تأسيس الشركات في السعودية للأفراد والأجانب. إصدار السجل التجاري، رخصة الاستثمار، وخدمات برو كاملة. ابدأ شركتك اليوم في الرياض مع خبرائنا.",
  keywords: [
    "تأسيس شركة في السعودية",
    "تأسيس شركات في الرياض",
    "فتح سجل تجاري",
    "تسجيل شركة جديدة",
    "ترخيص مستثمر أجنبي",
    "خدمات برو",
    "إصدار سجل تجاري",
    "الاستثمار في السعودية للأجانب",
    "تأسيس شركات لغير السعوديين",
    "بدء نشاط تجاري في السعودية"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "تأسيس شركة في السعودية | كرييتيف مارك",
    description:
      "إصدار السجل التجاري سريع وبأقل المتطلبات. ترخيص مستثمر أجنبي وخدمات برو متكاملة. تواصل معنا الآن لبدء مشروعك في السعودية.",
    url: "https://www.creativemaark.com/ar/company-formation",
    siteName: "Creativemark",
    images: [
      {
        url: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600",
        width: 1200,
        height: 630,
        alt: "تأسيس شركة في السعودية",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "تأسيس شركة في السعودية | كرييتيف مارك",
    description:
      "تأسيس الشركات في السعودية بسهولة وسرعة مع خبراء الرياض. تواصل عبر واتساب الآن!",
    images: [
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600",
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/ar/company-formation",
    languages: {
      en: "https://www.creativemaark.com/en/company-formation",
      ar: "https://www.creativemaark.com/ar/company-formation",
    },
  },
};


const CompanyFormationPage = () => {
  return (
    <>
    <CompanyFormation/>
    </>
  )
}

export default CompanyFormationPage