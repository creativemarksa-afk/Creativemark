// app/layout.js
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://creativemark.vercel.app"),
  title: {
    default: "Creativemark - Empowering Entrepreneurs",
    template: "%s | Creativemark",
  },
  description:
    "Creativemark empowers startups with company formation, branding, and business growth strategies, offering expert guidance and creative support.",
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
  generator: "Next.js 15",
  applicationName: "Creativemark",

  viewport: { width: "device-width", initialScale: 1 },
  robots: { index: true, follow: true, nocache: false },

  alternates: {
    canonical: "https://creativemark.vercel.app",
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
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Creativemark",
    url: "https://creativemark.vercel.app",
    logo: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    sameAs: [
      "https://www.facebook.com/Creativemark",
      "https://twitter.com/creativemark7",
      "https://www.linkedin.com/company/creativemark",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+966-123-456-789",
      contactType: "customer service",
      areaServed: "SA",
      availableLanguage: "English",
    },
  };

  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Creativemark",
    url: "https://creativemark.vercel.app",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://creativemark.vercel.app/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" dir="ltr">
      <body className="antialiased text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900">
        {children}

        {/* JSON-LD structured data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
        />
      </body>
    </html>
  );
}
