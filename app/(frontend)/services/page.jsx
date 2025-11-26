import ServicesClient from "./ServicesClient";

export const metadata = {
  title: "Our Services - Business Solutions & Consulting in Saudi Arabia | Creativemark",
  description: "Discover our comprehensive business services including company formation in Saudi Arabia, branding, marketing strategies, and entrepreneurial consulting. Expert guidance for startups and businesses.",
  keywords: [
    "business services",
    "company formation",
    "branding services",
    "business consulting",
    "startup services",
    "marketing solutions",
    "entrepreneur consulting",
    "business development",
    "Creativemark services",
    "company formation in saudi arabia",
    "business setup in saudi arabia",
    "start a business in saudi arabia",
    "company registration in saudi arabia",
    "business license in saudi arabia",
    "company setup in saudi arabia",
    "business setup in saudi",
    "business setup in ksa",
    "saudi trade license",
    "commercial registration in saudi arabia",
    "commercial register saudi arabia",
    "saudi company register",
    "commercial activity license ksa",
    "commercial registration ksa",
    "commercial license saudi arabia",
    "commercial activity license saudi arabia",
    "commercial registration saudi",
    "setting up companies in saudi arabia"
  ],
  openGraph: {
    title: "Professional Business Services & Consulting in Saudi Arabia | Creativemark",
    description: "Comprehensive business solutions including company formation in Saudi Arabia, branding, marketing, and strategic consulting for entrepreneurs and startups.",
    url: "https://www.creativemaark.com/services",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "Creativemark Business Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Services & Consulting in Saudi Arabia | Creativemark",
    description: "Expert business solutions for company formation in Saudi Arabia, branding, and growth strategies.",
    images: ["https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"],
    site: "@creativemark7",
  },
  alternates: {
    canonical: "https://www.creativemaark.com/services",
    languages: {
      'en': 'https://www.creativemaark.com/services',
      'ar': 'https://www.creativemaark.com/services',
    },
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}