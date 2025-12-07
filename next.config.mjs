/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'kskanwxagtoxlwgzkbns.supabase.co',
        pathname: '/**', // Allow all paths under Supabase storage
      },
    ],
  },
  reactStrictMode: true,
};

export default nextConfig;
