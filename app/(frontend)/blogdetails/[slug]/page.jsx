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
        console.log(json.data)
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
    const text = isArabic ? blog.arb_title : blog.eng_title;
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

  // Format content with better typography and bold the end of each sentence
  const formatContent = (content) => {
    const paragraphs = content
      .split(/\r?\n/)
      .filter((p) => p.trim() !== "")
      .map((p) => p.trim());

    const sentenceRegex = /[^.!?؟،\n]+[.!?؟،]?/g; // supports English and Arabic punctuation

    const renderSentenceWithBoldEnding = (sentence, key) => {
      const trimmed = sentence.trim();
      if (!trimmed) return null;
      // Capture: everything before last word, the last word, and any trailing punctuation/spaces
      const match = trimmed.match(/^(.*?)(\S+)([.!?؟،]*)$/);
      if (!match) {
        return <span key={key}>{trimmed} </span>;
      }
      const [, before, lastWord, punctuation] = match;
      return (
        <span key={key}>
          {before}
          <strong className="font-semibold text-white">{lastWord}{punctuation}</strong>{" "}
        </span>
      );
    };

    const isHeading = (text) => {
      const wordCount = text.split(/\s+/).filter(Boolean).length;
      const endsWithPunctuation = /[.!?؟،]$/.test(text);
      return wordCount > 0 && wordCount <= 10 && !endsWithPunctuation;
    };

    return paragraphs.map((paragraph, idx) => {
      if (isHeading(paragraph)) {
        return (
          <h2 key={idx} className="mt-10 mb-6 text-2xl md:text-3xl font-bold tracking-tight text-white">
            {paragraph}
          </h2>
        );
      } else {
        const sentences = paragraph.match(sentenceRegex) || [paragraph];
        return (
          <p key={idx} className="mb-6 text-gray-200 leading-relaxed text-lg">
            {sentences.map((s, sIdx) => renderSentenceWithBoldEnding(s, `${idx}-${sIdx}`))}
          </p>
        );
      }
    });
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
            {blog.category_eng && (
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#ffd17a]/20 border border-[#ffd17a] text-[#ffd17a] text-sm uppercase tracking-wider font-semibold">
                  <Tag size={16} />
                  {isArabic ? blog.category_arb : blog.category_eng}
                </span>
              </div>
            )}
            
            {/* Title */}
            <h1 className="text-3xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]">
              {isArabic ? blog.arb_title : blog.eng_title}
            </h1>
            {/* Subtitle (optional, derived from category or author for a professional touch) */}
            <p className="max-w-3xl text-gray-200/90 text-lg md:text-xl mb-8">
              {isArabic ? blog.category_arb || blog.author : blog.category_eng || blog.author}
            </p>
            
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
              {Math.max(1, Math.ceil((isArabic ? blog.arb_description : blog.eng_description).split(' ').length / 200))} {t("min read")}
            </span>
          </div>
          
          {/* Article Content */}
          <article className="prose prose-invert prose-xl max-w-none">
            <div className="text-gray-200 leading-relaxed">
              {formatContent(isArabic ? blog.arb_description : blog.eng_description)}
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