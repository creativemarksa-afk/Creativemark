"use client";
import "../globals.css";
import Script from "next/script";
import { useEffect } from "react";
import Header from "../../components/frontend/Home/Header";
import Footer from "../../components/frontend/Home/Footer";
import LanguageSwitcher from "../../components/ui/LanguageSwitcher";
import WhatsappLink from "../../components/ui/WhatsappLink";
import { I18nextProvider } from "react-i18next";
import i18n, { updateDirection } from "../../lib/i18n";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function Layout({ children }) {
  useEffect(() => {
    updateDirection(i18n.language); // Set initial direction
    const handleLanguageChange = (lng) => updateDirection(lng);
    i18n.on("languageChanged", handleLanguageChange);
    return () => i18n.off("languageChanged", handleLanguageChange);
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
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

      {/* Background */}
      <div className="fixed inset-0 z-0 bg-white dark:bg-gray-950 
        bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),
            linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] 
        dark:bg-[linear-gradient(to_right,#111827_1px,transparent_1px),
            linear-gradient(to_bottom,#111827_1px,transparent_1px)]
        bg-[size:40px_40px]">
        <div className="absolute inset-0 bg-white/50 dark:bg-black/50 backdrop-blur-3xl" />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen font-sans bg-gray-50 dark:bg-gray-900">
        <Header />
        <main>{children}</main>
        <LanguageSwitcher />
        <WhatsappLink />
        <Footer />
      </div>
    </I18nextProvider>
  );
}
