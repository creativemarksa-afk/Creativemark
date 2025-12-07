"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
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

export default function BlogDetails({ blog }) {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");



  const [copySuccess, setCopySuccess] = useState(false);
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  const getValue = (a, b) => (a && a !== "undefined" ? a : b || "");

  console.log("Blog details:", blog);


  const title = getValue(
    isArabic ? blog.arb_title : blog.eng_title,
    isArabic ? blog.eng_title : blog.arb_title
  );

  const description = getValue(
    isArabic ? blog.arb_description : blog.eng_description,
    isArabic ? blog.eng_description : blog.arb_description
  );

  const category = getValue(
    isArabic ? blog.category_arb : blog.category_eng,
    isArabic ? blog.category_eng : blog.category_arb
  );

  const images = blog.images || [];

  const readingMinutes = Math.max(
    1,
    Math.ceil(((description || "").split(" ").length || 50) / 200)
  );

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(currentUrl);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen" dir={isArabic ? "rtl" : "ltr"}>

      {/* HERO */}
      <section className="relative w-full h-[70vh] overflow-hidden">
        {images[0] && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${images[0]})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
          </>
        )}

        <div className="relative z-20 h-full flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-14">

            {category && (
              <span className="inline-flex items-center gap-2 px-4 py-2 border border-[#ffd17a] text-[#ffd17a] text-xs uppercase bg-[#ffd17a]/20">
                <Tag size={14} /> {category}
              </span>
            )}

            <h1 className="text-4xl md:text-6xl font-bold uppercase mt-4 mb-6">
              {title}
            </h1>

            <div className="flex items-center gap-8 text-gray-300">
              <span className="flex gap-2 items-center">
                <User size={18} /> {blog.author || (isArabic ? "المدير" : "Admin")}
              </span>
              <span className="flex gap-2 items-center">
                <Calendar size={18} />{" "}
                {new Date(blog.created_at).toLocaleDateString(
                  isArabic ? "ar-EG" : "en-US",
                  { year: "numeric", month: "long", day: "numeric" }
                )}
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* Share Bar */}
      <section className="bg-[#111] border-t border-[#333]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-2 text-gray-400">
            <Share2 size={18} /> {isArabic ? "شارك" : "Share"}
          </div>

          <div className="flex gap-3">
            <button
              className="p-3 bg-[#1877f2] text-white"
              onClick={() =>
                window.open(
                  `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`,
                  "_blank"
                )
              }
            >
              <Facebook size={18} />
            </button>

            <button
              className="p-3 bg-[#1da1f2] text-white"
              onClick={() =>
                window.open(
                  `https://twitter.com/intent/tweet?url=${currentUrl}`,
                  "_blank"
                )
              }
            >
              <Twitter size={18} />
            </button>

            <button
              className="p-3 bg-[#0077b5] text-white"
              onClick={() =>
                window.open(
                  `https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`,
                  "_blank"
                )
              }
            >
              <Linkedin size={18} />
            </button>

            <button
              className={`p-3 ${
                copySuccess ? "bg-green-600" : "bg-gray-700"
              } text-white`}
              onClick={copyToClipboard}
            >
              {copySuccess ? "✔" : <Link2 size={18} />}
            </button>
          </div>
        </div>
      </section>

    {/* CONTENT */}
<section className="py-20">
  <div className="max-w-5xl mx-auto px-6">
    <div className="flex items-center gap-3 text-gray-400 mb-8">
      <Clock size={18} /> {readingMinutes}{" "}
      {isArabic ? "دقيقة قراءة" : "min read"}
    </div>

    <article className="prose prose-invert max-w-none text-lg leading-relaxed">
      
      {/* MAIN DESCRIPTION IF EXISTS */}
      {description && (
        <p className="mb-12">{description}</p>
      )}

      {/* STRUCTURED CONTENT */}
      {Array.isArray(blog.content) &&
        blog.content.map((section, index) => {
          const heading = isArabic ? section.headingArb : section.headingEng;
          const paragraphs = isArabic
            ? section.paragraphsArb || []
            : section.paragraphsEng || [];

          return (
            <div key={index} className="mb-16">
              {/* Heading */}
              {heading && (
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  {heading}
                </h2>
              )}

              {/* Text paragraphs */}
              {paragraphs.map((p, i) => (
                <p key={i} className="text-gray-300 mb-4 leading-relaxed">
                  {p}
                </p>
              ))}

              {/* Optional Image Placement */}
              {blog.images?.[index + 1] && (
                <div className="my-8">
                  <img
                    src={blog.images[index + 1]}
                    alt={`image-${index}`}
                    className="rounded-xl border border-gray-700"
                  />
                </div>
              )}
            </div>
          );
        })}
    </article>
  </div>
</section>


    </div>
  );
}
