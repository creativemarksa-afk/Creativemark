/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.creativemaark.com", // NEW domain
  generateRobotsTxt: true,                  // automatically generates robots.txt
  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,

  // Exclude sensitive or admin pages
  exclude: ["/admin/*", "/login"],

  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",                     // Allow all public pages
        disallow: ["/admin/", "/login"] // Block admin & login
      },
    ],
    additionalSitemaps: [
      "https://www.creativemaark.com/sitemap.xml", // updated main sitemap
    ],
  },
};
