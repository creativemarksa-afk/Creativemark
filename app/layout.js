// app/layout.js
import "./globals.css";

export const metadata = {
  title: "CreativeMark - Frontend & Admin Solutions",
  description: "CreativeMark empowers entrepreneurs with 7+ years of experience in company formation, brand development, and business growth, providing technical support and creative guidance to help startups stand out.",
  keywords: ["CreativeMark", "company formation", "brand development", "business growth", "startup support", "entrepreneur solutions"],
  authors: [{ name: "CreativeMark Team", url: "https://creativemark.vercel.app/" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "CreativeMark - Empowering Entrepreneurs",
    description: "Providing company formation, brand development, and business growth solutions for startups and entrepreneurs.",
    url: "https://creativemark.vercel.app/",
    siteName: "CreativeMark",
    images: [
      {
        url: "/images/og-image.png", // Replace with a proper OG image
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CreativeMark - Empowering Entrepreneurs",
    description: "Providing company formation, brand development, and business growth solutions for startups and entrepreneurs.",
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