import HomeClient from "./HomeClient";

export const metadata = {
  title: "Creativemark - Expert Business Solutions for Startups in Saudi Arabia",
  description: "Empower your startup with Creativemark's comprehensive business solutions including company formation in Saudi Arabia, branding, and growth strategies. Get expert guidance today.",
  keywords: [
    "Creativemark",
    "startup solutions",
    "company formation",
    "business branding",
    "entrepreneur support",
    "business growth",
    "Saudi Arabia business",
    "startup consulting",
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
    title: "Creativemark - Your Startup Success Partner in Saudi Arabia",
    description: "Transform your business idea into reality with expert company formation in Saudi Arabia, branding, and growth strategies.",
    url: "https://www.creativemaark.com",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "Creativemark Business Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creativemark - Startup Business Solutions in Saudi Arabia",
    description: "Expert company formation in Saudi Arabia, branding, and growth strategies for entrepreneurs.",
    images: ["https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"],
    site: "@creativemark7",
  },
  alternates: {
    canonical: "https://www.creativemaark.com",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
