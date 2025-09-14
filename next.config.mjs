/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['en', 'ar'],
    defaultLocale: 'en',
    localeDetection: false,
  },
  images: {
    domains: ['images.unsplash.com'],
  },
  reactStrictMode: true,
  
  // ADD THIS BLOCK
  async redirects() {
    return [
      {
        source: '/:path*', // This wildcard matches all paths
        destination: 'https://creativemaark.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
