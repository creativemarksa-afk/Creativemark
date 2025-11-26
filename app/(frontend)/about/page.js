import AboutClient from "./AboutClient";

export const metadata = {
  title: "About Us - Leading Business Solutions in Saudi Arabia | Creativemark",
  description: "Learn about Creativemark, your trusted partner for business solutions in Saudi Arabia. We specialize in company formation, branding, and entrepreneurial support to help startups succeed.",
  keywords: [
    "about creativemark",
    "business solutions saudi arabia",
    "company formation experts",
    "startup consulting saudi",
    "entrepreneur support ksa",
    "business development saudi",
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
    title: "About Creativemark - Business Solutions Experts in Saudi Arabia",
    description: "Discover Creativemark's mission to empower entrepreneurs with comprehensive business solutions including company formation in Saudi Arabia and startup consulting.",
    url: "https://www.creativemaark.com/about",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "About Creativemark Business Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us - Business Solutions in Saudi Arabia | Creativemark",
    description: "Learn how Creativemark helps entrepreneurs succeed with expert company formation in Saudi Arabia and comprehensive business support.",
    images: ["https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"],
    site: "@creativemark7",
  },
  alternates: {
    canonical: "https://www.creativemaark.com/about",
    languages: {
      'en': 'https://www.creativemaark.com/about',
      'ar': 'https://www.creativemaark.com/about',
    },
  },
};

export default function AboutPage() {
  return <AboutClient />;
}