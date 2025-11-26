import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact Us - Business Solutions in Saudi Arabia | Creativemark",
  description: "Get in touch with Creativemark for expert business solutions including company formation in Saudi Arabia. Contact us today for startup consulting and entrepreneurial support.",
  keywords: [
    "contact creativemark",
    "business solutions saudi arabia",
    "company formation contact",
    "startup consulting saudi",
    "entrepreneur support ksa",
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
    title: "Contact Creativemark - Business Solutions in Saudi Arabia",
    description: "Reach out to Creativemark for comprehensive business services including company formation in Saudi Arabia and startup consulting.",
    url: "https://www.creativemaark.com/contact",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
        width: 1200,
        height: 630,
        alt: "Contact Creativemark Business Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us - Business Solutions in Saudi Arabia | Creativemark",
    description: "Get expert business solutions including company formation in Saudi Arabia. Contact Creativemark today.",
    images: ["https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"],
    site: "@creativemark7",
  },
  alternates: {
    canonical: "https://www.creativemaark.com/contact",
    languages: {
      'en': 'https://www.creativemaark.com/contact',
      'ar': 'https://www.creativemaark.com/contact',
    },
  },
};

export default function ContactPage() {
  return <ContactClient />;
}