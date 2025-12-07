"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Quote, Star, ChevronLeft, ChevronRight,
  Send, User, Mail, MessageSquare
} from "lucide-react";
import Swal from "sweetalert2";
import { usePathname } from "next/navigation";

const ReviewsPage = () => {

  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const text = {
    title: isArabic ? "آراء العملاء" : "Customer Reviews",
    subtitle: isArabic
      ? "تعرف على تجارب عملائنا الذين حققوا نتائج رائعة."
      : "See what our clients have experienced working with us.",
    statsAvg: isArabic ? "متوسط التقييم" : "Average Rating",
    statsClients: isArabic ? "عملاء سعداء" : "Happy Clients",
    statsSatisfaction: isArabic ? "رضا تام" : "Satisfaction",
    whatClientsSay: isArabic ? "ماذا يقول عملاؤنا؟" : "What Our Clients Say",
    shareExperience: isArabic ? "شارك تجربتك" : "Share Your Experience",
    shareDesc: isArabic
      ? "نود سماع رأيك لتحسين خدماتنا باستمرار."
      : "We’d love to hear your experience. Your feedback helps us improve.",
    yourName: isArabic ? "اسمك *" : "Your Name *",
    yourEmail: isArabic ? "البريد الإلكتروني" : "Email",
    yourDesignation: isArabic ? "منصبك" : "Your Designation",
    yourRating: isArabic ? "تقييمك *" : "Your Rating *",
    yourReview: isArabic ? "مراجعتك *" : "Your Review *",
    placeholderName: isArabic ? "أدخل اسمك" : "Enter your name",
    placeholderEmail: isArabic ? "أدخل بريدك الإلكتروني" : "Enter your email",
    placeholderDesignation: isArabic ? "أدخل منصبك" : "Enter your designation",
    placeholderReview: isArabic ? "أدخل رأيك" : "Write your review",
    submitReview: isArabic ? "إرسال التقييم" : "Submit Review",
    submitting: isArabic ? "جاري الإرسال..." : "Submitting...",
    reviewSubmitted: isArabic
      ? "تم إرسال تقييمك بنجاح!"
      : "Review Submitted Successfully!",
    thanks: isArabic ? "شكرًا لثقتك بنا!" : "Thank you for your feedback!",
    errorOccurred: isArabic
      ? "حدث خطأ — حاول مجددًا."
      : "Something went wrong — please try again.",
    validationName: isArabic ? "الاسم مطلوب." : "Name is required.",
    validationRating: isArabic ? "يرجى اختيار تقييم." : "Please select a rating.",
    validationReview: isArabic ? "المراجعة مطلوبة." : "Review is required.",
  };

  const [reviewsData, setReviewsData] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", rating: 0, review: "", designation: "" });
  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [hoveredRating, setHoveredRating] = useState(0);

  const carouselRef = useRef(null);
  const intervalRef = useRef(null);

  const getCardsPerPage = () => {
    if (typeof window === "undefined") return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  };

  const [cardsPerPage, setCardsPerPage] = useState(getCardsPerPage());
  const totalCards = reviewsData.length;
  const [activeIndex, setActiveIndex] = useState(0);

  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/reviews");
      const data = await res.json();
      if (data?.data) setReviewsData(data.data);
    } catch (err) {
      console.error("Fetch reviews error:", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setFormErrors({ ...formErrors, [name]: "" });
  };

  const handleRatingChange = (r) => setFormData((p) => ({ ...p, rating: r }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = {};
    if (!formData.name.trim()) errors.name = text.validationName;
    if (formData.rating === 0) errors.rating = text.validationRating;
    if (!formData.review.trim()) errors.review = text.validationReview;
    if (Object.keys(errors).length > 0) return setFormErrors(errors);

    setLoading(true);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: text.reviewSubmitted,
          text: text.thanks,
          background: "#1a1a1a",
          color: "#fff",
          confirmButtonColor: "#ffd17a",
        });

        setFormData({ name: "", email: "", rating: 0, review: "", designation: "" });
        fetchReviews();
      } else throw new Error();
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: text.errorOccurred,
        background: "#1a1a1a",
        color: "#fff",
        confirmButtonColor: "#ffd17a",
      });
    }

    setLoading(false);
  };

  const totalRating = reviewsData.reduce((s, r) => s + r.rating, 0);
  const averageRating = reviewsData.length ? (totalRating / reviewsData.length).toFixed(1) : 0;

  return (
    <div className="bg-[#1a1a1a] text-white min-h-screen" dir={isArabic ? "rtl" : "ltr"}>

      {/* HERO */}
      <section className="py-32 px-6 text-center">
        <span className="bg-[#ffd17a]/10 px-4 py-2 rounded-full border border-[#ffd17a]/40 text-[#ffd17a]">
          ⭐ {text.title}
        </span>
        <h1 className="text-6xl font-bold mt-6 text-[#ffd17a]">{text.title}</h1>
        <p className="text-gray-400 text-lg mt-4">{text.subtitle}</p>

        {/* Stats */}
        <div className="flex justify-center items-center gap-12 mt-12">
          <div className="text-center">
            <h3 className="text-4xl text-[#ffd17a]">{averageRating}</h3>
            <p className="text-sm">{text.statsAvg}</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl text-[#ffd17a]">{reviewsData.length}+</h3>
            <p className="text-sm">{text.statsClients}</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl text-[#ffd17a]">100%</h3>
            <p className="text-sm">{text.statsSatisfaction}</p>
          </div>
        </div>
      </section>

      {/* REVIEWS LIST */}
      <section className="px-6 pb-24">
        <h2 className="text-4xl font-bold text-center text-white mb-14">{text.whatClientsSay}</h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewsData.map((review, i) => (
            <div key={i} className="bg-[#2a2a2a] p-6 rounded-lg border border-gray-700">
              <Quote className="text-[#ffd17a] mb-3" />
              <p className="text-gray-300 mb-4">&ldquo;{review.review}&rdquo;</p>

              <div className="flex items-center gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-[#ffd17a]" fill="currentColor" />
                ))}
              </div>

              <p className="text-[#ffd17a] font-semibold">{review.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SUBMIT REVIEW */}
      <section className="bg-[#111] py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-[#ffd17a] mb-6">{text.shareExperience}</h2>
          <p className="text-gray-400 text-center mb-12">{text.shareDesc}</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Name */}
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={text.placeholderName}
              className="w-full p-4 bg-[#1a1a1a] border border-gray-700 text-white"
            />
            {formErrors.name && <p className="text-red-400">{formErrors.name}</p>}

            {/* Email */}
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={text.placeholderEmail}
              className="w-full p-4 bg-[#1a1a1a] border border-gray-700 text-white"
            />

            {/* Designation */}
            <input
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              placeholder={text.placeholderDesignation}
              className="w-full p-4 bg-[#1a1a1a] border border-gray-700 text-white"
            />

            {/* Rating */}
            <div>
              <label className="text-gray-400 block mb-2">{text.yourRating}</label>
              <div className="flex gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={30}
                    className={`cursor-pointer ${
                      i < (hoveredRating || formData.rating)
                        ? "text-[#ffd17a]"
                        : "text-gray-600"
                    }`}
                    onMouseEnter={() => setHoveredRating(i + 1)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => handleRatingChange(i + 1)}
                  />
                ))}
              </div>
              {formErrors.rating && <p className="text-red-400">{formErrors.rating}</p>}
            </div>

            {/* Review */}
            <textarea
              name="review"
              value={formData.review}
              onChange={handleChange}
              rows="5"
              placeholder={text.placeholderReview}
              className="w-full p-4 bg-[#1a1a1a] border border-gray-700 text-white"
            />
            {formErrors.review && <p className="text-red-400">{formErrors.review}</p>}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full p-4 bg-[#ffd17a] text-black font-bold hover:bg-yellow-400"
            >
              {loading ? text.submitting : text.submitReview}
            </button>

          </form>
        </div>
      </section>

    </div>
  );
};

export default ReviewsPage;
