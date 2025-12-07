import React from 'react'
import CompanyFormation from '@/components/frontend/CompanyFormation/CompanyFormation';

export const metadata = {
  title: "Company Formation in Saudi Arabia | Business Setup in 24 Hours",
  description:
    "Start your company in Saudi Arabia fast and hassle-free. We handle business setup, commercial registration, licensing, and government approvals in Riyadh and across the Kingdom.",
  keywords: [
    "company formation saudi arabia",
    "start a business in saudi arabia",
    "business setup in saudi",
    "company registration KSA",
    "business license saudi arabia",
    "commercial registration issuance",
    "open company in riyadh",
    "foreign investor company setup",
    "company formation for foreigners saudi arabia",
    "business startup services KSA"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "Company Formation in Saudi Arabia | CreativeMark",
    description:
      "We provide full company formation services in Saudi Arabia — Commercial Registration, investor licensing, PRO services, and more.",
    url: "https://www.creativemaark.com/en/company-formation",
    siteName: "CreativeMark",
    images: [
      {
        url: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600",
        width: 1200,
        height: 630,
        alt: "Company Formation in Saudi Arabia",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Company Formation in Saudi Arabia | CreativeMark",
    description:
      "Fast and reliable company formation & licensing in Saudi Arabia. Contact us now!",
    images: [
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600",
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en/company-formation",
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