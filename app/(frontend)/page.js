"use client";

import Hero from "../../components/frontend/Home/Hero";
import VisionSection from "../../components/frontend/Home/VisionSection";
import ServiceSection from "../../components/frontend/Home/ServiceSection";
import FeaturedProjects from "../../components/frontend/Home/FeaturedProjects";
import CountryFlagsSection from "../../components/frontend/Home/CountryFlagsSection";
import ClientReviewsSection from "../../components/frontend/Home/ClientReviewsSection";
import ContactSection from "../../components/frontend/Home/ContactSection";
import LanguageSwitcher from "../../components/ui/LanguageSwitcher";
import WhatsappLink from "../../components/ui/WhatsappLink";

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  return (
    <div
      className={`min-h-screen ${
        isArabic ? "rtl" : "ltr"
      }`}
    >
       <LanguageSwitcher />
       <WhatsappLink/>
      <Hero/>
      <VisionSection />
      <ServiceSection />
      <FeaturedProjects/>
      <CountryFlagsSection/>
      <ClientReviewsSection/>
      <ContactSection/>
    </div>
  );
}