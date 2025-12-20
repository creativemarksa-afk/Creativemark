"use client";

import { usePathname } from "next/navigation";
import Header from "../../components/frontend/Home/Header";
import Footer from "../../components/frontend/Home/Footer";
import FloatingContact from "@/components/ui/FloatingContact";
import LenisProvider from "@/components/ui/LenisProvider";

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const isArabic = pathname?.startsWith("/ar");

  return (
    <div
      lang={isArabic ? "ar" : "en"}
      dir={isArabic ? "rtl" : "ltr"}
      className={`${isArabic ? "rtl" : "ltr"}`}
    >
      <Header isArabic={isArabic} />

      <main className="min-h-screen">
        <LenisProvider>{children}</LenisProvider>
      </main>

      <FloatingContact />
      <Footer isArabic={isArabic} />
    </div>
  );
}
