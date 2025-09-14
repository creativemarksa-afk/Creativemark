"use client";

import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

// Icons
const DashboardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-8.56" />
    <path d="m11 15.2-3.2-3.2" />
    <path d="m15 9-1.8 1.8" />
  </svg>
);

const FileTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" x2="8" y1="13" y2="13" />
    <line x1="16" x2="8" y1="17" y2="17" />
    <line x1="10" x2="8" y1="9" y2="9" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a15.3 15.3 0 0 0 4 10a15.3 15.3 0 0 0-4 10a15.3 15.3 0 0 0-4-10a15.3 15.3 0 0 0 4-10z" />
    <path d="M2 12h20" />
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const DashboardPage = () => {
  const { t, i18n } = useTranslation();
  const [totalProjects, setTotalProjects] = useState(0);
  const [totalBlogs, setTotalBlogs] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, blogsRes, reviewsRes] = await Promise.all([
          fetch("/api/projects"),
          fetch("/api/blogs"),
          fetch("/api/reviews"),
        ]);

        const projects = await projectsRes.json();
        const blogs = await blogsRes.json();
        const reviews = await reviewsRes.json();

        setTotalProjects(projects.data?.length || 0);
        setTotalBlogs(blogs.data?.length || 0);
        setTotalReviews(reviews.data?.length || 0);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const dashboardData = {
    totalProjects,
    totalBlogs,
    totalServices: 12,
    totalCountries: 15,
    totalReviews,
  };

  if (loading)
    return (
        <div className="flex justify-center items-center min-h-screen">
        <div className="flex flex-col items-center space-y-6">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-zinc-800 border-t-[#ffd17a] animate-spin"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-[#ffd17a] animate-spin animation-delay-150"></div>
          </div>
          <div className="text-center">
            <p className="text-2xl text-[#ffd17a] font-light tracking-wider">{t('loading')}</p>
            <div className="flex space-x-1 mt-2">
              <div className="w-2 h-2 bg-[#ffd17a] animate-pulse"></div>
              <div className="w-2 h-2 bg-[#ffd17a] animate-pulse animation-delay-150"></div>
              <div className="w-2 h-2 bg-[#ffd17a] animate-pulse animation-delay-300"></div>
            </div>
          </div>
        </div>
      </div>
    );

  if (error)
    return <p className="text-red-500 p-6">{error}</p>;

  return (
    <div className={`text-white min-h-screen font-sans p-6 sm:p-8 md:p-12 ${i18n.language === "ar" ? "rtl" : "ltr"}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-10">
        <h1 className="text-4xl font-extrabold text-[#ffd17a]">{t("dashboard")}</h1>
        <p className="text-gray-400 mt-2 sm:mt-0 text-lg font-light">{t("welcome-back")}</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mb-10">
        {[
          { icon: <DashboardIcon />, label: t("total-projects"), value: dashboardData.totalProjects },
          { icon: <CheckCircleIcon />, label: t("completed"), value: dashboardData.totalProjects },
          { icon: <FileTextIcon />, label: t("total-blogs"), value: dashboardData.totalBlogs },
          { icon: <BriefcaseIcon />, label: t("total-services"), value: dashboardData.totalServices },
          { icon: <GlobeIcon />, label: t("total-countries"), value: dashboardData.totalCountries },
          { icon: <StarIcon />, label: t("total-reviews"), value: dashboardData.totalReviews },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#1a1a1a] p-6 shadow-lg border border-[#ffd17a]/10 flex flex-col items-center justify-center transition-transform hover:scale-105 duration-300 ease-in-out"
          >
            <div className="p-3 mb-2 bg-[#ffd17a]/20">
              {React.cloneElement(item.icon, { className: "text-[#ffd17a]" })}
            </div>
            <p className="text-gray-400 text-sm font-light">{item.label}</p>
            <p className="text-3xl font-extrabold mt-1 text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
