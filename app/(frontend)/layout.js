import "../globals.css";
import Script from "next/script";
import ClientLayout from "./ClientLayout";

export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1156008142542885"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      
      </head>
      <body className="bg-gray-50 dark:bg-gray-900">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
