/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['en', 'ar'],    // supported languages
    defaultLocale: 'en',      // default language
    localeDetection: false, // <- add this line

  },
  images: {
    domains: ['images.unsplash.com'],
  },
  reactStrictMode: true,      // optional, good for dev
};

export default nextConfig;
