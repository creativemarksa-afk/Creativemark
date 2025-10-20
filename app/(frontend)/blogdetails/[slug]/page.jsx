"use client";
import React, { useEffect, useState } from "react";
import { User, Clock, Share2, Facebook, Twitter, Linkedin, Link2, Copy, Calendar, Tag } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useParams } from "next/navigation";

const BlogDetailsPage = () => {
  const { t, i18n } = useTranslation();
  const params = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`/api/blogs/${params.slug}`);
        if (!res.ok) throw new Error(t("Failed to fetch blog"));
        const json = await res.json();
        console.log('Full blog data:', json.data);
        console.log('All fields:', Object.keys(json.data || {}));
        console.log('Arabic fields check:', {
          arb_title: json.data?.arb_title,
          arb_description: json.data?.arb_description,
          category_arb: json.data?.category_arb,
          'arb_title type': typeof json.data?.arb_title,
          'arb_title === null': json.data?.arb_title === null,
          'arb_title === undefined': json.data?.arb_title === undefined
        });
        setBlog(json.data || null);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [params.slug, t]);

  const isArabic = i18n.language === "ar";
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  // Share functions
  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const shareToTwitter = () => {
    const text = isArabic ? getValidValue(blog?.arb_title, blog?.eng_title) : getValidValue(blog?.eng_title, blog?.arb_title);
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(currentUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const shareToLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  // Format content with better typography
  const formatContent = (content) => {
    const paragraphs = content
      .split(/\r?\n/)
      .filter((p) => p.trim() !== "")
      .map((p) => p.trim());

    return paragraphs.map((paragraph, idx) => (
      <p key={idx} className="mb-6 text-gray-200 leading-relaxed text-lg">
        {paragraph}
      </p>
    ));
  };

  if (loading) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#ffd17a] border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">{t("Loading...")}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
        <p className="text-red-400 text-center text-xl">{error}</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
        <p className="text-white text-center text-xl">{t("Blog not found")}</p>
      </div>
    );
  }

  // Helper function to filter out "undefined" strings
  const getValidValue = (primary, fallback) => {
    if (primary && primary !== "undefined" && primary.trim() !== "") return primary;
    if (fallback && fallback !== "undefined" && fallback.trim() !== "") return fallback;
    return "";
  };

  // Safe language-aware values to avoid undefined when Arabic fields are missing
  const title = isArabic ? getValidValue(blog.arb_title, blog.eng_title) : getValidValue(blog.eng_title, blog.arb_title);
  const description = isArabic ? getValidValue(blog.arb_description, blog.eng_description) : getValidValue(blog.eng_description, blog.arb_description);
  const category = isArabic ? getValidValue(blog.category_arb, blog.category_eng) : getValidValue(blog.category_eng, blog.category_arb);

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen" dir={isArabic ? "rtl" : "ltr"}>
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        {blog.image && (
          <>
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url('${blog.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
          </>
        )}
        
        <div className="relative z-20 h-full flex items-end">
          <div className="w-full max-w-7xl mx-auto px-6 pb-16">
            {/* Category Badge */}
            {category && (
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#ffd17a]/20 border border-[#ffd17a] text-[#ffd17a] text-sm uppercase tracking-wider font-semibold">
                  <Tag size={16} />
                  {category}
                </span>
              </div>
            )}
            
            {/* Title */}
            <h1 className="text-2xl md:text-5xl font-bold uppercase tracking-tight text-white mb-8 leading-tight">
              {title || (isArabic ? "العنوان غير متوفر" : "Title not available")}
            </h1>
            
            {/* Debug info - remove this after fixing */}
            {isArabic && (!blog.arb_title || blog.arb_title === "undefined") && (
              <div className="mb-4 p-3 bg-yellow-900/20 border border-yellow-500/30 rounded">
                <p className="text-yellow-300 text-sm">
                  ⚠️ Arabic title missing - showing English fallback
                </p>
              </div>
            )}
            
            {/* Meta Information */}
            <div className={`flex items-center gap-8 text-gray-300 ${isArabic ? "flex-row-reverse" : ""}`}>
              <span className="flex items-center gap-3">
                <User size={20} />
                <span className="text-lg font-medium">{blog.author || t("admin")}</span>
              </span>
              <span className="flex items-center gap-3">
                <Calendar size={20} />
                <span className="text-lg">
                  {new Date(blog.created_at).toLocaleDateString(
                    isArabic ? "ar-EG" : "en-US",
                    { year: 'numeric', month: 'long', day: 'numeric' }
                  )}
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sharing Bar */}
      <section className="bg-[#111111] border-t border-[#333333]">
        <div className="w-full max-w-7xl mx-auto px-6 py-6">
          <div className={`flex items-center justify-between ${isArabic ? "flex-row-reverse" : ""}`}>
            <div className={`flex items-center gap-2 text-gray-400 ${isArabic ? "flex-row-reverse" : ""}`}>
              <Share2 size={20} />
              <span className="text-lg font-medium">{t("Share this article")}</span>
            </div>
            
            <div className={`flex items-center gap-4 ${isArabic ? "flex-row-reverse" : ""}`}>
              <button
                onClick={shareToFacebook}
                className="p-3 bg-[#1877f2] hover:bg-[#166fe5] transition-colors duration-200 text-white"
                title="Share on Facebook"
              >
                <Facebook size={20} />
              </button>
              
              <button
                onClick={shareToTwitter}
                className="p-3 bg-[#1da1f2] hover:bg-[#1a91da] transition-colors duration-200 text-white"
                title="Share on Twitter"
              >
                <Twitter size={20} />
              </button>
              
              <button
                onClick={shareToLinkedIn}
                className="p-3 bg-[#0077b5] hover:bg-[#006ba1] transition-colors duration-200 text-white"
                title="Share on LinkedIn"
              >
                <Linkedin size={20} />
              </button>
              
              <button
                onClick={copyToClipboard}
                className={`p-3 transition-colors duration-200 text-white ${
                  copySuccess ? 'bg-green-600' : 'bg-gray-600 hover:bg-gray-500'
                }`}
                title={copySuccess ? "Copied!" : "Copy link"}
              >
                {copySuccess ? <Copy size={20} /> : <Link2 size={20} />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="w-full max-w-4xl mx-auto px-6">
          {/* Reading Time Estimate */}
          <div className={`flex items-center gap-3 mb-12 text-gray-400 ${isArabic ? "flex-row-reverse" : ""}`}>
            <Clock size={18} />
            <span>
              {Math.max(1, Math.ceil((description || '').split(' ').length / 200))} {t("min read")}
            </span>
          </div>
          
          {/* Article Content */}
          <article className="prose prose-invert prose-xl max-w-none">
            <div className="text-gray-200 leading-relaxed">
              {description ? formatContent(description) : (
                <p className="text-gray-400 italic">
                  {isArabic ? "المحتوى غير متوفر" : "Content not available"}
                </p>
              )}
            </div>
          </article>
        </div>
      </section>

      {/* Bottom Action Bar */}
      <section className="bg-[#111111] border-t border-[#333333] py-8">
        <div className="w-full max-w-7xl mx-auto px-6">
          <div className={`flex items-center justify-between ${isArabic ? "flex-row-reverse" : ""}`}>
            <div className={`flex items-center gap-4 text-gray-400 ${isArabic ? "flex-row-reverse" : ""}`}>
              <span className="text-sm uppercase tracking-wider">{t("Share this article")}</span>
            </div>
            
            <div className={`flex items-center gap-3 ${isArabic ? "flex-row-reverse" : ""}`}>
              <button
                onClick={shareToFacebook}
                className="p-2 border border-gray-600 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 text-gray-400"
              >
                <Facebook size={18} />
              </button>
              
              <button
                onClick={shareToTwitter}
                className="p-2 border border-gray-600 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 text-gray-400"
              >
                <Twitter size={18} />
              </button>
              
              <button
                onClick={shareToLinkedIn}
                className="p-2 border border-gray-600 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 text-gray-400"
              >
                <Linkedin size={18} />
              </button>
              
              <button
                onClick={copyToClipboard}
                className="p-2 border border-gray-600 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 text-gray-400"
              >
                <Link2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetailsPage;