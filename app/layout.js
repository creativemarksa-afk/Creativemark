import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://creativemark.vercel.app"),
  title: {
    default: "Creativemark - Empowering Entrepreneurs",
    template: "%s | Creativemark", // Dynamic title per page
  },
  description:
    "Creativemark empowers startups and entrepreneurs with expert services in company formation, branding, and business growth strategies.",
  keywords: [
    "Creativemark",
    "company formation",
    "brand development",
    "business growth",
    "startup support",
    "entrepreneur solutions",
    "business registration",
    "creative agency",
  ],
  authors: [{ name: "Creativemark Team", url: "https://creativemark.vercel.app/" }],
  creator: "Creativemark",
  publisher: "Creativemark",
  generator: "Next.js 14",
  applicationName: "Creativemark",

  viewport: { width: "device-width", initialScale: 1 },
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },

  alternates: {
    canonical: "https://creativemark.vercel.app",
    languages: {
      "en-US": "https://creativemark.vercel.app/en",
      "ar-SA": "https://creativemark.vercel.app/ar",
    },
  },

  openGraph: {
    title: "Creativemark - Empowering Entrepreneurs",
    description:
      "Creativemark provides expert solutions for company formation, branding, and business growth for startups and entrepreneurs.",
    url: "https://creativemark.vercel.app/",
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
    title: "Creativemark - Empowering Entrepreneurs",
    description:
      "Company formation, branding, and growth solutions tailored for startups and entrepreneurs.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    ],
    site: "@creativemark7",
    creator: "@creativemark7",
  },

  icons: {
    icon: "/images/CreativeMarkFavicon.png",
    shortcut: "/images/CreativeMarkFavicon.png",
    apple: "/images/CreativeMarkFavicon.png",
  },

  category: "Business Services",
  classification: "Business, Branding, Startups, Growth",

  manifest: "/manifest.json",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body className="antialiased text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900">
        {children}
      </body>
    </html>
  );
}
