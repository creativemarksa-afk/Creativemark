// src/components/PrivacyPolicyPage.js
"use client";

import React from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, FileText, Lock, Phone, Mail, Clock, List, Target } from 'lucide-react';
import CTASection from '../../../components/ui/CTASection';

// --- Data for the Main Policy Clauses (Translated via i18n) ---
const policySections = [
  {
    id: 'information-we-collect',
    titleKey: 'privacy_policy_section_1_title',
    paragraphsKey: ['privacy_policy_section_1_p1', 'privacy_policy_section_1_p2', 'privacy_policy_section_1_p3'],
    icon: FileText,
  },
  {
    id: 'how-we-use-information',
    titleKey: 'privacy_policy_section_2_title',
    paragraphsKey: ['privacy_policy_section_2_p1', 'privacy_policy_section_2_p2', 'privacy_policy_section_2_p3'],
    icon: Lock,
  },
  {
    id: 'data-security',
    titleKey: 'privacy_policy_section_3_title',
    paragraphsKey: ['privacy_policy_section_3_p1', 'privacy_policy_section_3_p2'],
    icon: Shield,
  },
  {
    id: 'your-rights',
    titleKey: 'privacy_policy_section_4_title',
    paragraphsKey: ['privacy_policy_section_4_p1', 'privacy_policy_section_4_p2'],
    icon: Target,
  },
];

// New Table of Contents Component
const TableOfContents = ({ policySections, t }) => (
    <div className="p-8 bg-[#242021] border border-white/20 rounded-lg shadow-xl mb-16">
        <h3 className="text-3xl font-bold mb-6 flex items-center text-[#ffd17a]">
            <List size={24} className="mr-3" />
            {t('table_of_contents')}
        </h3>
        <ul className="space-y-3">
            {policySections.map((section) => (
                <li key={section.id}>
                    <a 
                        href={`#${section.id}`}
                        className="text-lg text-gray-300 hover:text-[#ffd17a] transition-colors duration-200 block border-l-2 border-gray-600 pl-4 hover:border-[#ffd17a]"
                    >
                        {t(section.titleKey)}
                    </a>
                </li>
            ))}
        </ul>
    </div>
);


const PrivacyPolicyPage = () => {
  const { t } = useTranslation();
  
  // Get the current date for the "Last Updated" text
  const lastUpdatedDate = t('privacy_policy_last_updated_date');

  // Helper component for policy paragraphs
  const PolicyParagraph = ({ text }) => (
    <p className="text-lg text-gray-300 leading-relaxed mb-4 last:mb-0">
      {text}
    </p>
  );

  return (
    <div className="bg-[#1a1a1a] text-white">

      {/* Hero Section */}
      <section 
        className="relative w-full py-32 md:py-48 px-6 bg-cover bg-center" 
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')` }}
      >
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 w-full max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
            {t('privacy_policy')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {t('privacy_policy_hero_subtitle')}
          </p>
        </div>
      </section>

      {/* Policy Introduction & Last Updated & TOC */}
      <section className="relative w-full py-20 px-6 bg-[#1a1a1a]">
        <div className="w-full max-w-7xl mx-auto text-white">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-[#ffd17a] bg-clip-text text-transparent">
              {t("our_commitment")}
            </h2>
            <div className="w-24 h-1 bg-[#ffd17a] mx-auto rounded-full" />
          </div>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm md:text-md text-gray-500 mb-8 flex items-center justify-center">
                <Clock size={16} className="mr-2"/> 
                {t('last_updated')}: 
                <span className='font-semibold text-gray-400 ml-1'>
                    {lastUpdatedDate}
                </span>
            </p>
            <PolicyParagraph text={t("privacy_policy_intro_p1")} />
            <PolicyParagraph text={t("privacy_policy_intro_p2")} />
          </div>
          
          {/* Table of Contents */}
          <div className="max-w-4xl mx-auto mt-16">
            <TableOfContents policySections={policySections} t={t} />
          </div>
        </div>
      </section>
      
      {/* Main Policy Clauses Section */}
      {/* This section is updated to include the 'id' for anchor linking */}
      <section className="relative w-full py-20 px-6 bg-[#242021]">
        <div className="relative z-10 w-full max-w-7xl mx-auto text-white">
          
          <div className="space-y-12"> {/* Changed to space-y-12 for better separation of large blocks */}
            {policySections.map((section) => {
              const IconComponent = section.icon;
              return (
                <div
                  key={section.id}
                  id={section.id} // 👈 Added ID for anchor linking
                  className="p-8 border border-white/20 transition-all duration-300 rounded-lg bg-[#1a1a1a]/50 hover:bg-[#1a1a1a]/70"
                >
                  <div className="flex items-start mb-6">
                    <IconComponent size={32} className={`text-[#ffd17a] mr-4 mt-1 flex-shrink-0`} />
                    <h3 className="text-3xl font-bold text-white leading-tight">
                      {t(section.titleKey)}
                    </h3>
                  </div>
                  
                  <div className='pl-10'>
                    {section.paragraphsKey.map((key, pIndex) => (
                      <PolicyParagraph key={pIndex} text={t(key)} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Contact Section (Keeping it simple and focused) */}
      <section className="w-full py-20 px-6 bg-[#1a1a1a] text-center">
        <div className="w-full max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold mb-4 bg-[#ffd17a] bg-clip-text text-transparent">
                {t('contact_us_for_privacy')}
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
                {t('contact_us_for_privacy_subtitle')}
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-8">
                <a href="tel:+966539683334" className="flex items-center justify-center p-4 border border-[#ffd17a]/50 text-white rounded-lg hover:bg-[#ffd17a]/10 transition-colors">
                    <Phone size={24} className="text-[#ffd17a] mr-3" />
                    <span className="text-lg font-medium">{t('privacy_policy_phone')}</span>
                </a>
                <a href="mailto:privacy@example.com" className="flex items-center justify-center p-4 border border-[#ffd17a]/50 text-white rounded-lg hover:bg-[#ffd17a]/10 transition-colors">
                    <Mail size={24} className="text-[#ffd17a] mr-3" />
                    <span className="text-lg font-medium">{t('privacy_policy_email')}</span>
                </a>
            </div>
        </div>
      </section>

      {/* Reusing existing CTASection */}
      <CTASection/>
    </div>
  );
};

export default PrivacyPolicyPage;