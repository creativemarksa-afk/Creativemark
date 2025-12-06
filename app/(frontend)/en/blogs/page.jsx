import BlogsClient from "./BlogsClient";

export const metadata = {
  title: "Blog - Latest Insights and Articles | CreativeMark",
  description: "Explore our latest blog posts on business formation, branding strategies, startup growth, and entrepreneurship success stories. Get expert insights from CreativeMark.",
  keywords: [
    "business blog",
    "startup articles",
    "branding tips",
    "company formation guide",
    "entrepreneur insights",
    "business growth strategies",
    "Creativemark blog",
    "company formation saudi arabia",
    "start company saudi arabia",
    "company formation riyadh",
    "business consulting company",
    "company formation consulting",
    "company formation services",
    "establish company saudi arabia",
    "register new company",
    "establish sole proprietorship",
    "establish facility for foreigners",
    "foreign investor license",
    "company formation experts",
    "start company for foreigners saudi arabia",
    "company formation services riyadh",
    "open new commercial register",
    "renew commercial register",
    "extract commercial register",
    "open commercial register riyadh",
    "open commercial register online",
    "modify commercial register",
    "commercial register modifications",
    "commercial register service",
    "commercial register services",
    "extract commercial register ministry of commerce",
    "renew commercial register online",
    "investment in saudi arabia for foreigners",
    "obtain foreign investor license",
    "company formation procedures for foreigners",
    "investment opportunities saudi arabia",
    "foreign investment companies",
    "business consulting saudi arabia",
    "new project consulting",
    "prepare project feasibility study",
    "feasibility study offices saudi arabia",
    "business development services"
  ],
  openGraph: {
    title: "CreativeMark Blog - Business Insights and Startup Guide",
    description: "Discover expert articles on company formation, branding, and business growth strategies for entrepreneurs.",
    url: "https://www.creativemaark.com/en/blogs",
    siteName: "Creativemark",
    images: [
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "CreativeMark Blog Articles",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CreativeMark Blog - Business Insights for Startups",
    description: "Expert articles on company formation, branding, and growth strategies.",
    images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"],
    site: "@creativemark7",
  },
  alternates: {
    canonical: "https://www.creativemaark.com/en/blogs",
    languages: {
      'en': 'https://www.creativemaark.com/en/blogs',
      'ar': 'https://www.creativemaark.com/ar/blogs',
    },
  },
};

export default function BlogsPage() {
  return <BlogsClient />;
}
