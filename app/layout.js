// app/layout.js
import "./globals.css";

export const metadata = {
  title: "Creativemark - Empowering Entrepreneurs",
  description: "Creativemark helps startups with company formation, branding, and business growth, providing technical and creative support..",
  keywords: ["Creativemark", "company formation", "brand development", "business growth", "startup support", "entrepreneur solutions"],
  authors: [{ name: "Creativemark Team", url: "https://creativemark.vercel.app/" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Creativemark - Empowering Entrepreneurs",
    description: "Expert solutions for company formation, branding, and business growth for startups and entrepreneurs.",
    url: "https://creativemark.vercel.app/",
    siteName: "Creativemark",
    images: [
      {
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png", // Replace with proper OG image
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creativemark - Empowering Entrepreneurs",
    description: "Expert solutions for company formation, branding, and business growth for startups and entrepreneurs.",
    images: ["https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png"], // Replace with OG image
    site: "@creativemark7", // Optional: Twitter handle
  },
  icons: {
    icon: "/images/CreativeMarkFavicon.png",
    apple: "/images/CreativeMarkFavicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}