/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.creativemaark.com", // NEW domain
  generateRobotsTxt: true,                  // automatically generates robots.txt
  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,

  // Exclude sensitive or admin pages
  exclude: ["/admin/*", "/login"],

  // Note: Dynamic blog routes will be automatically included by next-sitemap
  // when the pages are crawled. For better control, consider using
  // generateSitemaps in the dynamic route file.

  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",                     // Allow all public pages
        disallow: ["/admin/", "/login"] // Block admin & login
      },
    ],
    additionalSitemaps: [
      // Only add external sitemaps here if needed
    ],
  },
};
