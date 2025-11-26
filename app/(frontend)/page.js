import HomeClient from "./HomeClient";

export const metadata = {
  title: "Business Services for Companies in Saudi Arabia | Creativemark",
  description: "Learn about comprehensive business services for companies in Saudi Arabia, including company formation, branding, and growth strategies. Get expert guidance today.",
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
    title: "Business Services for Companies in Saudi Arabia | Creativemark",
    description: "Learn about comprehensive business services for companies in Saudi Arabia, including company formation, branding, and growth strategies.",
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
    title: "Business Services for Companies in Saudi Arabia | Creativemark",
    description: "Learn about business services for companies in Saudi Arabia, including company formation, branding, and growth strategies.",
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
