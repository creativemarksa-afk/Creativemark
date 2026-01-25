// app/layout.js
import GTMScript from "@/components/GTM";
import "./globals.css";
import LenisProvider from "@/components/ui/LenisProvider";
import GoogleConversion from "@/components/googleConversion";

export const metadata = {
  metadataBase: new URL("https://www.creativemaark.com"),
  title: { default: "Creative Mark", template: "%s | Creativemark" },
  description:
    "Creativemark empowers startups with company formation, branding, and business growth strategies, offering expert guidance and creative support.",
  keywords: [
    "Creativemark",
    "company formation",
    "business growth",
    "startup support",
    "entrepreneur solutions",
    "business registration",
  ],
  authors: [{ name: "Creativemark Team", url: "https://www.creativemaark.com/" }],
  creator: "Creative Mark",
  publisher: "Creative Mark",
  generator: "Next.js 15",
  applicationName: "Creative Mark",
  viewport: { width: "device-width", initialScale: 1 },
  robots: { index: true, follow: true, nocache: false },
  alternates: { canonical: "https://www.creativemaark.com" },
  openGraph: {
    title: "Creative Mark",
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
    title: "Creative Mark",
    description:
      "Company formation, branding, and growth solutions tailored for startups and entrepreneurs.",
    images: [
      "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
    ],
    site: "@creativemark7",
    creator: "@creativemark7",
  },
  category: "Business Services",
  classification: "Business, Branding, Startups, Growth",
  manifest: "/manifest.json",
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Creative Mark",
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
    name: "Creative Mark",
    url: "https://www.creativemaark.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.creativemaark.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="ar">
      <head>
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1a73e8" />
        <GTMScript/>
        <GoogleConversion/>

      </head>
      <body className="antialiased text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900">
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-P2QDTZ5J"
height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe></noscript>
<LenisProvider>
        {children}
        </LenisProvider>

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
