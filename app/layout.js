// app/layout.js
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://www.creativemaark.com"),
  title: { default: "Creativemaark - Empowering Entrepreneurs", template: "%s | Creativemaark" },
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
  authors: [{ name: "Creativemark Team", url: "https://www.creativemaark.com/" }],
  creator: "Creativemark",
  publisher: "Creativemark",
  generator: "Next.js 15",
  applicationName: "Creativemark",
  viewport: { width: "device-width", initialScale: 1 },
  robots: { index: true, follow: true, nocache: false },
  alternates: { canonical: "https://www.creativemaark.com" },
  openGraph: {
    title: "Creativemark - Empowering Entrepreneurs",
    description:
      "Creativemark provides expert solutions for company formation, branding, and business growth for startups and entrepreneurs.",
    url: "https://www.creativemaark.com/",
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
    icon: [
      { url: "/images/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/images/apple-touch-icon.png", // 180x180
    other: [
      { rel: "android-chrome", url: "/images/android-chrome-192x192.png", sizes: "192x192" },
      { rel: "android-chrome", url: "/images/android-chrome-512x512.png", sizes: "512x512" },
    ],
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
    url: "https://www.creativemaark.com",
    logo: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    sameAs: [
      "https://www.facebook.com/Creativemark",
      "https://twitter.com/creativemark7",
      "https://www.linkedin.com/company/creativemark",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+966-539683334",
      contactType: "customer service",
      areaServed: "SA",
      availableLanguage: "English",
    },
  };

  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Creativemark",
    url: "https://www.creativemaark.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.creativemaark.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en">
      <head>
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1a73e8" />

        {/* Favicons & Apple Icons */}
        <link rel="icon" href="/images/favicon-32x32.png" sizes="32x32" />
        <link rel="icon" href="/images/favicon-48x48.png" sizes="48x48" />
        <link rel="apple-touch-icon" href="/images/apple-touch-icon.png" />
        <link rel="icon" href="/images/android-chrome-192x192.png" sizes="192x192" />
        <link rel="icon" href="/images/android-chrome-512x512.png" sizes="512x512" />
      </head>
      <body className="antialiased text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900">
        {children}

        {/* Structured Data */}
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
