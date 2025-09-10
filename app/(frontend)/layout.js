"use client"; // Required because we’re using i18n client provider

import "../globals.css";
import Header from "../../components/frontend/Home/Header";
import { I18nextProvider } from "react-i18next";
import i18n from "../../lib/i18n"; // create this file with your translations
import Footer from "../../components/frontend/Home/Footer";
import LanguageSwitcher from "../../components/ui/LanguageSwitcher";
import WhatsappLink from "../../components/ui/WhatsappLink";

export default function FrontendLayout({ children }) {
  return (
    <I18nextProvider i18n={i18n}>
      <html lang="en">
        <body className="font-sans bg-gray-50 dark:bg-gray-900">
          {/* Background with a modern geometric pattern and gradient */}
          <div className="fixed inset-0 z-0 bg-white dark:bg-gray-950 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#111827_1px,transparent_1px),linear-gradient(to_bottom,#111827_1px,transparent_1px)] bg-[size:40px_40px]">
            {/* Optional: Add a subtle overlay for better contrast on text */}
            <div className="absolute inset-0 bg-white/50 dark:bg-black/50 backdrop-blur-3xl" />
          </div>

          {/* Main content wrapper with relative positioning to be on top of the background */}
          <div className="relative z-10 min-h-screen">
            {/* Header */}
            <Header />

            {/* Main content */}
            <main>
              {children}
            </main>

<LanguageSwitcher />
       <WhatsappLink/>
            {/* Footer */}
            <Footer/>
          </div>
        </body>
      </html>
    </I18nextProvider>
  );
}