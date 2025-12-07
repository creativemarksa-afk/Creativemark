import React from 'react'
import Blogs from '@/components/frontend/Blogs/Blogs';

export const metadata = {
  title: "مدونة كرييتيف مارك | مقالات الأعمال وتأسيس الشركات في السعودية",
  description:
    "اقرأ أحدث المقالات حول تأسيس الشركات في السعودية، التراخيص، الاستثمار الأجنبي، خدمات برو، والمحاسبة. نصائح خبراء لدعم نجاح أعمالك.",
  keywords: [
    "مدونة تأسيس شركات",
    "مقالات الأعمال في السعودية",
    "مدونة خدمات برو",
    "دليل التراخيص الاستثمارية",
    "معلومات عن السجل التجاري",
    "الاستثمار في السعودية",
    "نصائح ريادة الأعمال",
    "مدونة كرييتيف مارك"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "مدونة كرييتيف مارك | مقالات تأسيس الشركات والاستثمار",
    description:
      "مواضيع متخصصة لدعم المستثمرين ورواد الأعمال في السعودية. اكتشف كل ما تحتاجه لتأسيس شركتك والنجاح في السوق السعودي.",
    url: "https://www.creativemaark.com/ar/blogs",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "مدونة كرييتيف مارك",
      },
    ],
    locale: "ar_SA",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "مدونة كرييتيف مارك",
    description: "أحدث أخبار ودروس تأسيس الشركات والاستثمار في السعودية.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/ar/blogs",
    languages: {
      en: "https://www.creativemaark.com/en/blogs",
      ar: "https://www.creativemaark.com/ar/blogs",
    },
  },
};


const BlogsPage = () => {
  return (
    <>
    <Blogs/>
    </>
  )
}

export default BlogsPage