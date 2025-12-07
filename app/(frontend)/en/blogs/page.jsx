import Blogs from "@/components/frontend/Blogs/Blogs";

export const metadata = {
  title: "CreativeMark Blog | Business Insights & Startup Guides in Saudi Arabia",
  description:
    "Read expert articles on company formation, business setup laws in Saudi Arabia, branding, marketing, and growth strategies for startups. Stay informed with CreativeMark insights.",
  keywords: [
    "business blog saudi arabia",
    "startup guidance saudi",
    "business setup blog",
    "entrepreneurship insights",
    "how to start a business in Saudi Arabia",
    "company formation advice",
    "startup blog KSA",
    "business growth tips",
    "investment blog saudi",
    "CreativeMark articles"
  ],
  robots: { index: true, follow: true },

  openGraph: {
    title: "CreativeMark Blog | Expert Business Articles & Startup Resources",
    description:
      "Explore business insights, company formation guides, and startup resources in Saudi Arabia.",
    url: "https://www.creativemaark.com/en/blogs",
    siteName: "CreativeMark",
    images: [
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Business Insights Blog",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "CreativeMark Blog | Business Insights for Entrepreneurs",
    description:
      "Articles and guides about business formation, branding, and growth in Saudi Arabia.",
    images: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
    ],
    site: "@creativemark7",
  },

  alternates: {
    canonical: "https://www.creativemaark.com/en/blogs",
    languages: {
      en: "https://www.creativemaark.com/en/blogs",
      ar: "https://www.creativemaark.com/ar/blogs",
    },
  },
};


export default function BlogsPage() {
  return <Blogs />;
}
