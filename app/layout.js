// app/layout.js
import "./globals.css";

export const metadata = {
  title: "CreativeMark",
  description: "Frontend + Admin",
  icons: {
    icon: "/images/CreativeMarkFavicon.png", // path to your favicon in the public folder
    apple: "/images/CreativeMarkFavicon.png", // optional for Apple devices
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
