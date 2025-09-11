// app/layout.js
import "./globals.css";

export const metadata = {
  title: "CreativeMark - Empowering Entrepreneurs",
  description: "CreativeMark helps entrepreneurs grow with expert company formation, branding, and business solutions.",
  keywords: ["CreativeMark", "company formation", "brand development", "business growth", "startup support", "entrepreneur solutions"],
  authors: [{ name: "CreativeMark Team", url: "https://creativemark.vercel.app/" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "CreativeMark - Empowering Entrepreneurs",
    description: "Expert solutions for company formation, branding, and business growth for startups and entrepreneurs.",
    url: "https://creativemark.vercel.app/",
    siteName: "CreativeMark",
    images: [
      {
        url: "/images/og-image.png", // Replace with proper OG image
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CreativeMark - Empowering Entrepreneurs",
    description: "Expert solutions for company formation, branding, and business growth for startups and entrepreneurs.",
    images: ["/images/og-image.png"], // Replace with OG image
    site: "@CreativeMark", // Optional: Twitter handle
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