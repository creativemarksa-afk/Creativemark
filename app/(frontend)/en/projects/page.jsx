import Script from "next/script";
import Projects from '@/components/frontend/Projects/Projects'
import React from 'react'

export const metadata = {
  title: "Portfolio & Case Studies | CreativeMark Business Projects",
  description:
    "Explore CreativeMark's portfolio of successful business setup, branding, and consulting projects in Saudi Arabia. See real results delivered for startups and investors.",
  keywords: [
    "business projects Saudi Arabia",
    "portfolio CreativeMark",
    "business case studies",
    "startup success stories KSA",
    "branding portfolio Saudi Arabia",
    "business consulting case studies",
    "company setup portfolio Riyadh",
    "business growth case studies"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "CreativeMark Portfolio | Success Stories & Business Projects",
    description:
      "Discover proven success through our business setup, branding, and consulting portfolio in Saudi Arabia.",
    url: "https://www.creativemaark.com/en/projects",
    siteName: "CreativeMark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "CreativeMark Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "CreativeMark Portfolio | Business Projects in Saudi Arabia",
    description:
      "See real examples of business setup and branding successes in Saudi Arabia.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en/projects",
    languages: {
      en: "https://www.creativemaark.com/en/projects",
      ar: "https://www.creativemaark.com/ar/projects",
    },
  },
};


const ProjectsPage = () => {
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
                "name": "Portfolio & Case Studies | CreativeMark Business Projects",
                "item": "https://www.creativemaark.com/en/projects"
              }
            ]
          })
        }}
      />
      <Projects/>
    </>
  )
}

export default ProjectsPage