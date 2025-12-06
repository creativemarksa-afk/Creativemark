"use client";
import "../globals.css";
import Script from "next/script";
import Header from "../../components/frontend/Home/Header";
import Footer from "../../components/frontend/Home/Footer";
import FloatingContact from "@/components/ui/FloatingContact";
import { usePathname } from "next/navigation";
import LenisProvider from "@/components/ui/LenisProvider";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function Layout({ children }) {
  const pathname = usePathname();
  const isArabic = pathname?.startsWith("/ar");

  return (
    <html lang={isArabic ? "ar" : "en"} dir={isArabic ? "rtl" : "ltr"}>
      <body className={`${isArabic ? "rtl" : "ltr"} bg-gray-50 dark:bg-gray-900`}>
        {/* Google Analytics */}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}', { page_path: window.location.pathname });
                `,
              }}
            />
          </>
        )}

        {/* Global UI */}
        <Header isArabic={isArabic} />

        <main className="min-h-screen">
          <LenisProvider>
          {children}
          </LenisProvider>
        </main>

        <FloatingContact />

        <Footer isArabic={isArabic} />
      </body>
    </html>
  );
}
