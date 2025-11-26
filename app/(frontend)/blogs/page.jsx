import BlogsClient from "./BlogsClient";

export const metadata = {
  title: "Blog - Latest Insights & Articles | Creativemark",
  description: "Explore our latest blog posts on business formation, branding strategies, startup growth, and entrepreneurial success stories. Get expert insights from Creativemark.",
  keywords: [
    "business blog",
    "startup articles",
    "branding tips",
    "company formation guide",
    "entrepreneur insights",
    "business growth strategies",
    "Creativemark blog"
  ],
  openGraph: {
    title: "Creativemark Blog - Business Insights & Startup Guides",
    description: "Discover expert articles on company formation, branding, and business growth strategies for entrepreneurs.",
    url: "https://www.creativemaark.com/blogs",
    siteName: "Creativemark",
    images: [
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Creativemark Blog Articles",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creativemark Blog - Startup Business Insights",
    description: "Expert articles on business formation, branding, and growth strategies.",
    images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"],
    site: "@creativemark7",
  },
  alternates: {
    canonical: "https://www.creativemaark.com/blogs",
  },
};

export default function BlogsPage() {
  return <BlogsClient />;
}
