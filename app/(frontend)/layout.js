"use client";
import "../globals.css";
import Header from "../../components/frontend/Home/Header";
import Footer from "../../components/frontend/Home/Footer";
import FloatingContact from "@/components/ui/FloatingContact";
import { usePathname } from "next/navigation";
import LenisProvider from "@/components/ui/LenisProvider";


export default function Layout({ children }) {
  const pathname = usePathname();
  const isArabic = pathname?.startsWith("/ar");

  return (
    <html lang={isArabic ? "ar" : "en"} dir={isArabic ? "rtl" : "ltr"}>
      <body className={`${isArabic ? "rtl" : "ltr"} bg-gray-50 dark:bg-gray-900`}>
       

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
