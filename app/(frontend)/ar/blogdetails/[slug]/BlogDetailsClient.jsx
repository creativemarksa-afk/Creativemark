"use client";

import React, { useState } from "react";
import {
  User,
  Clock,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Link2,
  Copy,
  Calendar,
  Tag,
} from "lucide-react";
import { usePathname } from "next/navigation";

const BlogDetailsClient = ({ blog }) => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const [copySuccess, setCopySuccess] = useState(false);

  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  // Helper to avoid "undefined" strings
  const getValidValue = (primary, fallback) => {
    if (primary && primary !== "undefined" && primary.trim() !== "") return primary;
    if (fallback && fallback !== "undefined" && fallback.trim() !== "") return fallback;
    return "";
  };

  // Title / Description / Category – from DB with fallback
  const title = isArabic
    ? getValidValue(blog.arb_title, blog.eng_title)
    : getValidValue(blog.eng_title, blog.arb_title);

  const description = isArabic
    ? getValidValue(blog.arb_description, blog.eng_description)
    : getValidValue(blog.eng_description, blog.arb_description);

  const category = isArabic
    ? getValidValue(blog.category_arb, blog.category_eng)
    : getValidValue(blog.category_eng, blog.category_arb);

  // ---- Share handlers ----
  const shareToFacebook = () => {
    if (typeof window === "undefined") return;
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      currentUrl
    )}`;
    window.open(url, "_blank", "width=600,height=400");
  };

  const shareToTwitter = () => {
    if (typeof window === "undefined") return;
    const text = title || "";
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      text
    )}&url=${encodeURIComponent(currentUrl)}`;
    window.open(url, "_blank", "width=600,height=400");
  };

  const shareToLinkedIn = () => {
    if (typeof window === "undefined") return;
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      currentUrl
    )}`;
    window.open(url, "_blank", "width=600,height=400");
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  // ---- Structured content renderer (from DB) ----
  const formatStructuredContent = (content) => {
    if (!content || !Array.isArray(content)) return null;

    const images = blog?.images || [];

    return content.map((section, sectionIdx) => {
      const heading = isArabic
        ? section.headingArb || section.headingEng
        : section.headingEng || section.headingArb;

      const paragraphs = isArabic
        ? section.paragraphsArb || section.paragraphsEng || []
        : section.paragraphsEng || section.paragraphsArb || [];

      // every 2nd section show next image (skipping index 0 which is hero)
      const imageSlot = Math.floor((sectionIdx + 1) / 2); // 1,2,3...
      const imageUrl =
        (sectionIdx + 1) % 2 === 0 && images[imageSlot]
          ? images[imageSlot]
          : null;

      return (
        <div key={sectionIdx} className="mb-16">
          {/* Section Heading */}
          {heading && (
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 uppercase tracking-tight">
              {heading}
            </h2>
          )}

          {/* Section Paragraphs */}
          {paragraphs.map((paragraph, paraIdx) => (
            <p
              key={paraIdx}
              className="mb-6 text-gray-300 leading-relaxed text-lg font-light"
            >
              {paragraph}
            </p>
          ))}

          {/* Section Image */}
          {imageUrl && (
            <div className="flex justify-center my-12">
              <img
                src={imageUrl}
                alt={`Blog image ${imageSlot}`}
                className="max-w-full md:max-w-sm shadow-lg border border-gray-700"
              />
            </div>
          )}
        </div>
      );
    });
  };

  // ---- Structured Data for SEO ----
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description,
    image: blog.images || [],
    datePublished: blog.created_at,
    dateModified: blog.updated_at || blog.created_at,
    author: {
      "@type": "Person",
      name: blog.author || "Creativemark Team",
    },
    publisher: {
      "@type": "Organization",
      name: "Creativemark",
      logo: {
        "@type": "ImageObject",
        url: "https://res.cloudinary.com/do5garmht/image/upload/v1757756598/riyadh_5-min_os0nnh.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.creativemaark.com/blogdetails/${blog.slug}`,
    },
    articleSection: category || "Business",
    keywords: [title, category, "Creativemark", "business", "startup"].filter(
      Boolean
    ),
  };

  // Reading time based on description length (fallback to 1 min)
  const readingMinutes = Math.max(
    1,
    Math.ceil(((description || "").split(" ").length || 50) / 200)
  );

  return (
    <>
      {/* SEO Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div
        className="bg-[#0a0a0a] text-white min-h-screen"
        dir={isArabic ? "rtl" : "ltr"}
      >
        {/* Hero Section */}
        <section className="relative w-full h-[70vh] overflow-hidden">
          {blog.images && blog.images[0] && (
            <>
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${blog.images[0]}')` }}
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
                {title ||
                  (isArabic ? "العنوان غير متوفر" : "Title not available")}
              </h1>

              {/* Optional debug block for missing Arabic title */}
              {isArabic &&
                (!blog.arb_title || blog.arb_title === "undefined") && (
                  <div className="mb-4 p-3 bg-yellow-900/20 border border-yellow-500/30 rounded">
                    <p className="text-yellow-300 text-sm">
                      {`⚠️ ${
                        isArabic
                          ? "لا يوجد عنوان عربي – يتم عرض العنوان الإنجليزي"
                          : "Arabic title missing – using English fallback"
                      }`}
                    </p>
                  </div>
                )}

              {/* Meta Information */}
              <div
                className={`flex items-center gap-8 text-gray-300 ${
                  isArabic ? "flex-row-reverse" : ""
                }`}
              >
                <span className="flex items-center gap-3">
                  <User size={20} />
                  <span className="text-lg font-medium">
                    {blog.author ||
                      (isArabic ? "مدير الموقع" : "Admin")}
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  <Calendar size={20} />
                  <span className="text-lg">
                    {new Date(blog.created_at).toLocaleDateString(
                      isArabic ? "ar-EG" : "en-US",
                      { year: "numeric", month: "long", day: "numeric" }
                    )}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Sharing Bar */}
        <section className="bg-[#111111] border-top border-[#333333] border-t">
          <div className="w-full max-w-7xl mx-auto px-6 py-6">
            <div
              className={`flex items-center justify-between ${
                isArabic ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`flex items-center gap-2 text-gray-400 ${
                  isArabic ? "flex-row-reverse" : ""
                }`}
              >
                <Share2 size={20} />
                <span className="text-lg font-medium">
                  {isArabic ? "شارك هذا المقال" : "Share this article"}
                </span>
              </div>

              <div
                className={`flex items-center gap-4 ${
                  isArabic ? "flex-row-reverse" : ""
                }`}
              >
                <button
                  onClick={shareToFacebook}
                  className="p-3 bg-[#1877f2] hover:bg-[#166fe5] transition-colors duration-200 text-white"
                  title={isArabic ? "شارك على فيسبوك" : "Share on Facebook"}
                >
                  <Facebook size={20} />
                </button>

                <button
                  onClick={shareToTwitter}
                  className="p-3 bg-[#1da1f2] hover:bg-[#1a91da] transition-colors duration-200 text-white"
                  title={isArabic ? "شارك على إكس" : "Share on Twitter"}
                >
                  <Twitter size={20} />
                </button>

                <button
                  onClick={shareToLinkedIn}
                  className="p-3 bg-[#0077b5] hover:bg-[#006ba1] transition-colors duration-200 text-white"
                  title={isArabic ? "شارك على لينكدإن" : "Share on LinkedIn"}
                >
                  <Linkedin size={20} />
                </button>

                <button
                  onClick={copyToClipboard}
                  className={`p-3 transition-colors duration-200 text-white ${
                    copySuccess
                      ? "bg-green-600"
                      : "bg-gray-600 hover:bg-gray-500"
                  }`}
                  title={
                    copySuccess
                      ? isArabic
                        ? "تم النسخ!"
                        : "Copied!"
                      : isArabic
                      ? "نسخ الرابط"
                      : "Copy link"
                  }
                >
                  {copySuccess ? <Copy size={20} /> : <Link2 size={20} />}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-20">
          <div className="w-full max-w-5xl mx-auto px-6">
            {/* Reading Time */}
            <div
              className={`flex items-center gap-3 mb-12 text-gray-400 ${
                isArabic ? "flex-row-reverse" : ""
              }`}
            >
              <Clock size={18} />
              <span>
                {readingMinutes}{" "}
                {isArabic ? "دقيقة قراءة" : "min read"}
              </span>
            </div>

            {/* Article */}
            <article className="prose prose-invert prose-xl max-w-none">
              {/* Intro / description */}
              {description && (
                <div className="mb-12">
                  <p className="text-gray-300 leading-relaxed text-lg font-light">
                    {description}
                  </p>
                </div>
              )}

              {/* Structured content from DB */}
              {blog.content &&
                blog.content.length > 0 &&
                formatStructuredContent(blog.content)}

              {/* Fallback if nothing */}
              {!description &&
                (!blog.content || blog.content.length === 0) && (
                  <p className="text-gray-400 italic">
                    {isArabic
                      ? "المحتوى غير متوفر"
                      : "Content not available"}
                  </p>
                )}
            </article>
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogDetailsClient;
