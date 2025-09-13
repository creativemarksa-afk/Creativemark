/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://creativemark.vercel.app",
  generateRobotsTxt: true, // automatically generates robots.txt
  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,

  // Exclude sensitive or admin pages
  exclude: ["/admin/*", "/login"],

  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",            // Allow all public pages
        disallow: ["/admin/", "/login"], // Block admin & login
      },
    ],
    additionalSitemaps: [
      "https://creativemark.vercel.app/sitemap.xml", // main sitemap
    ],
  },
};
