"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Blogs = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const [blogPosts, setBlogPosts] = useState([]);
  const [postsToShow, setPostsToShow] = useState(6);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch("/api/blogs", { method: "GET" });
        const data = await res.json();
        console.log("Fetched blogs:", data);
        setBlogPosts(data.data || []);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  const visiblePosts = blogPosts.slice(0, postsToShow);
  const handleLoadMore = () => setPostsToShow(prev => prev + 3);

  if (loading) {
    return (
      <div className="bg-[#1a1a1a] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#ffd17a] border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">
            {isArabic ? "جاري التحميل..." : "Loading..."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#1a1a1a] text-white" dir={isArabic ? "rtl" : "ltr"} lang={isArabic ? "ar" : "en"}>
      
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
            {isArabic ? "مدونتنا" : "Our Blog"}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {isArabic ? "اكتشف أحدث المقالات والمحتوى المفيد" : "Explore the latest insights and business updates"}
          </p>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="relative w-full py-24 px-6 bg-[#1a1a1a]">
        <div className="relative z-10 w-full max-w-7xl mx-auto">

          {/* Title */}
          <div className="mb-14">
            <h2 className="text-5xl md:text-6xl font-bold text-[#ffd17a] uppercase tracking-tight">
              {isArabic ? "آخر المقالات" : "Latest Articles"}
            </h2>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visiblePosts.map((post) => (
              <Link
                key={post.slug}
                href={`/${isArabic ? "ar" : "en"}/blogdetails/${post.slug}`}
                className="group bg-[#2a2a2a] border border-gray-700 hover:border-[#ffd17a] transition-all overflow-hidden"
              >
                <div className="relative h-60">
                  <Image
                    src={post.images?.[0] || "https://via.placeholder.com/400"}
                    alt={isArabic ? post.arb_title : post.eng_title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a2a2a] opacity-80" />
                </div>

                <div className="p-7">
                  <div className={`text-sm text-gray-400 flex gap-2 mb-2 ${isArabic ? "flex-row-reverse" : ""}`}>
                    <span>{new Date(post.created_at).toLocaleDateString(isArabic ? "ar-EG" : "en-US")}</span>
                    <span className="mx-2">•</span>
                    <span>{post.author || (isArabic ? "المدير" : "Admin")}</span>
                  </div>

                  <h3 className="text-2xl font-semibold mb-3 line-clamp-2">
                    {isArabic ? post.arb_title : post.eng_title}
                  </h3>

                  <p className="text-sm text-gray-300 line-clamp-3">
                    {isArabic ? post.arb_description : post.eng_description}
                  </p>

                  <div className={`mt-6 text-[#ffd17a] uppercase text-sm font-medium flex gap-2 items-center ${isArabic ? "flex-row-reverse" : ""}`}>
                    {isArabic ? "اقرأ المزيد" : "Read More"} {isArabic ? "←" : "→"}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More */}
          {postsToShow < blogPosts.length && (
            <div className="text-center mt-12">
              <button
                onClick={handleLoadMore}
                className="px-8 py-3 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider hover:scale-105 transition-transform"
              >
                {isArabic ? "تحميل المزيد" : "Load More"}
              </button>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default Blogs;
