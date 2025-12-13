"use client";

import Hero from "../../../components/frontend/Home/Hero";
import VisionSection from "../../../components/frontend/Home/VisionSection";
import ServiceSection from "../../../components/frontend/Home/ServiceSection";
import FeaturedProjects from "../../../components/frontend/Home/FeaturedProjects";
import CountryFlagsSection from "../../../components/frontend/Home/CountryFlagsSection";
import ClientReviewsSection from "../../../components/frontend/Home/ClientReviewsSection";
import ContactSection from "../../../components/frontend/Home/ContactSection";

import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import WhyChooseUsSection from "@/components/frontend/Home/WhyChooseUs";
import CompanyFormationProcess from "@/components/frontend/Home/CompanyFormationProcess";
import FAQSection from "@/components/frontend/Home/FAQs";


export default function HomeClient() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  return (
    <div className={`min-h-screen ${isArabic ? "rtl" : "ltr"}`}>
      <Hero />
      <VisionSection />
      <ServiceSection />
      <WhyChooseUsSection />
      <FeaturedProjects />
      <CompanyFormationProcess />
      <CountryFlagsSection />
      <ClientReviewsSection />
      <ContactSection />
      <FAQSection/>
    </div>
  );
}