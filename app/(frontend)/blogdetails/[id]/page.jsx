"use client";

import React, { useEffect, useState } from "react";
import { Mail, Phone, Clock, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";

const BlogDetailsPage = () => {
  const { t, i18n } = useTranslation(); // access translation & current language
  const params = useParams(); // { id: 'blog-id' }
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`/api/blogs/${params.id}`);
        if (!res.ok) throw new Error(t("Failed to fetch blog"));

        const json = await res.json();
        console.log(json.data);
        setBlog(json.data || null);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [params.id, t]);

  if (loading) return <p className="text-white text-center py-20">{t("Loading...")}</p>;
  if (error) return <p className="text-red-500 text-center py-20">{error}</p>;
  if (!blog) return <p className="text-white text-center py-20">{t("Blog not found")}</p>;

  const isArabic = i18n.language === "ar";

  return (
    <div className="bg-[#1a1a1a] text-white" dir={isArabic ? "rtl" : "ltr"}>
      {/* Article Header */}
      <section
        className="relative w-full py-24 md:py-32 px-6 bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url('${blog.image || ""}')` }}
      >
        <div className="absolute inset-0 bg-black/80 z-10" />
        <div className="relative z-20 w-full max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tight text-[#ffd17a] mb-6">
            {isArabic ? blog.arb_title : blog.eng_title}
          </h1>
          <div className={`flex items-center justify-center gap-6 text-gray-300 text-lg md:text-xl ${isArabic ? "flex-row-reverse" : ""}`}>
            <span className="flex items-center gap-2">
              <User size={18} /> {blog.author || t("admin")}
            </span>
            <span className="flex items-center gap-2">
              <Clock size={18} /> {new Date(blog.created_at).toLocaleDateString(isArabic ? "ar-EG" : "en-US")}
            </span>
            {blog.category_eng && (
              <span className="flex items-center gap-2">
                <tspan>{t("category")}: </tspan>
                {isArabic ? blog.category_arb : blog.category_eng}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-20 px-6">
        <div className="w-full max-w-5xl mx-auto text-gray-300 prose prose-invert prose-lg">
          <div dangerouslySetInnerHTML={{ __html: isArabic ? blog.arb_description : blog.eng_description }} />
        </div>
      </section>

      {/* Optional Contact Info */}
      <section className="py-12 px-6 bg-[#242021]">
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-300">
          <div className="flex items-center gap-3">
            <Mail size={20} /> <span>{t("contact@example.com")}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={20} /> <span>{t("+123 456 789")}</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock size={20} /> <span>{t("Mon - Fri: 9AM - 6PM")}</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetailsPage;
