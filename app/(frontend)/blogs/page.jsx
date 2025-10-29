"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";

const BlogsPage = () => {
  const { t, i18n } = useTranslation();
  const [blogPosts, setBlogPosts] = useState([]);
  const [postsToShow, setPostsToShow] = useState(6);
  const [loading, setLoading] = useState(true); // added

  const isArabic = i18n.language === "ar";

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch("/api/blogs", { method: "GET" });
        const data = await res.json();
        console.log(data.data)
        setBlogPosts(data.data || []);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false); // stop loading
      }
    }
    fetchBlogs();
  }, []);

  const visiblePosts = blogPosts.slice(0, postsToShow);
  const handleLoadMore = () => setPostsToShow((prev) => prev + 3);

  if (loading) {
    return (
      <div className="bg-[#1a1a1a] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#ffd17a] border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">{t("Loading...")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#1a1a1a] text-white" dir={isArabic ? "rtl" : "ltr"}>
      {/* Hero Section */}
      <section
        className="relative w-full py-32 md:py-48 px-6 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop')`,
        }}
      >
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="relative z-20 w-full max-w-7xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
            {t("our_blog")}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {t("blog_hero_subtitle")}
          </p>
        </div>
      </section>

      {/* Blog Posts Grid Section */}
      <section className="relative w-full py-24 px-6 bg-[#1a1a1a]">
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-16">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-1 bg-[#ffd17a]" />
                <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">
                  {t("latest_insights")}
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold uppercase tracking-tight text-white">
                {t("explore_our_articles")}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visiblePosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blogdetails/${post.slug}`}
                className="relative group bg-[#2a2a2a] border border-gray-700 hover:border-[#ffd17a] transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={post.images[0] || "https://via.placeholder.com/400"}
                    alt={isArabic ? post.arb_title : post.eng_title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a2a2a] to-transparent opacity-80" />
                </div>
                <div className="p-8">
                  <div className={`flex items-center text-sm text-gray-400 mb-2 ${isArabic ? "flex-row-reverse" : ""}`}>
                    <span>{new Date(post.created_at).toLocaleDateString(isArabic ? "ar-EG" : "en-US")}</span>
                    <span className="mx-2">•</span>
                    <span>{post.author || t("admin")}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-4 line-clamp-2">
                    {isArabic ? post.arb_title : post.eng_title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-6 line-clamp-3">
                    {isArabic ? post.arb_description : post.eng_description}
                  </p>
                  <span className={`flex items-center gap-2 text-[#ffd17a] font-medium uppercase text-sm tracking-wider hover:opacity-80 transition-opacity ${isArabic ? "flex-row-reverse" : ""}`}>
                    {t("read_more")} <span className="transform">{isArabic ? "←" : "→"}</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {postsToShow < blogPosts.length && (
            <div className="text-center mt-12">
              <button
                onClick={handleLoadMore}
                className="px-8 py-4 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider transition-transform transform hover:scale-105"
              >
                {t("load_more")}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogsPage;
