import React from 'react'
import CommercialRegistration from '@/components/frontend/CommercialRegisteration/CR';


export const metadata = {
  title: "Commercial Registration in Saudi Arabia | Issue & Renew within 24 Hours",
  description:
    "We help you issue or renew your commercial registration (CR) in Saudi Arabia quickly and professionally. New CR issuance, modifications, and entity conversion services in Riyadh.",
  keywords: [
    "commercial registration saudi arabia",
    "issue commercial registration",
    "renew commercial registration",
    "new CR issuance",
    "modify commercial registration",
    "convert entity to company",
    "commercial register riyadh",
    "ministry of commerce CR",
    "open commercial register online",
    "commercial registration services KSA"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "Commercial Registration in Saudi Arabia | Fast & Hassle-Free",
    description:
      "Fast CR issuance and renewal by business experts in Saudi Arabia. No delays, no complications — start within 24 hours!",
    url: "https://www.creativemaark.com/en/commercial-registration",
    siteName: "CreativeMark",
    images: [
      {
        url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600",
        width: 1200,
        height: 630,
        alt: "Commercial Registration Service in Saudi Arabia",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Commercial Registration in Saudi Arabia | CreativeMark",
    description:
      "Issue or renew your CR in Saudi Arabia within 24 hours — expert PRO support in Riyadh.",
    images: [
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600",
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en/commercial-registration",
    languages: {
      en: "https://www.creativemaark.com/en/commercial-registration",
      ar: "https://www.creativemaark.com/ar/commercial-registration",
    },
  },
};




const CommercialRegistrationPage = () => {
  return (
    <>
    <CommercialRegistration/>
    </>
  )
}

export default CommercialRegistrationPage