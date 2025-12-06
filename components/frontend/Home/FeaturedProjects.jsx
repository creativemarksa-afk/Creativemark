"use client";

import React, { useState, useEffect } from "react";
import { Image as ProjectIcon, X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";

const FeaturedProjects = () => {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeBg, setActiveBg] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedProjectGallery, setSelectedProjectGallery] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch("/api/projects");
        if (!response.ok) throw new Error("Failed to fetch projects");
        const { data } = await response.json();
        setProjects(data.slice(0, 6));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const handleMouseEnter = (project) => {
    setActiveBg(project.mainImage);
    setActiveProject(project.id);
  };

  const handleMouseLeave = () => {
    setActiveBg(null);
    setActiveProject(null);
  };

  const handleCardClick = (project) => {
    setSelectedProjectGallery(project.gallery || []);
    setGalleryOpen(true);
    setCurrentImageIndex(0);
  };

  const nextImage = () =>
    setCurrentImageIndex((prev) => (prev + 1) % selectedProjectGallery.length);

  const prevImage = () =>
    setCurrentImageIndex((prev) => (prev === 0 ? selectedProjectGallery.length - 1 : prev - 1));

  const closeGallery = () => {
    setGalleryOpen(false);
    setSelectedProjectGallery([]);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#1a1a1a]">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#ffd17a]/20 border-t-[#ffd17a] animate-spin"></div>
          <p className="text-xl text-[#ffd17a] font-medium">
            {isArabic ? "جار التحميل..." : "Loading Projects..."}
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <section className="flex items-center justify-center min-h-screen text-white bg-[#242021]">
        <p className="text-xl text-red-500">{isArabic ? "حدث خطأ!" : "Error:"} {error}</p>
      </section>
    );
  }

  return (
    <section
      className="relative w-full min-h-screen flex items-center py-20 px-6 overflow-hidden"
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[#242021] z-0" />

      <div
        className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out z-0
        ${activeBg ? "scale-110 opacity-100" : "scale-100 opacity-0"}`}
        style={{ backgroundImage: activeBg ? `url(${activeBg})` : "none" }}
      />

      <div
        className={`absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10 
        transition-opacity duration-1000 ${activeBg ? "opacity-100" : "opacity-0"}`}
      />

      {/* Main Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-8xl font-bold bg-[#ffd17a] bg-clip-text text-transparent">
            {isArabic ? "أبرز المشاريع" : "Featured Projects"}
          </h2>
          <div className="w-24 h-1 bg-[#ffd17a] mx-auto mt-2 rounded-full" />
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {projects.map((project, index) => {
            const title = isArabic ? project.arbTitle : project.engTitle;
            const description = isArabic ? project.arbDescription : project.engDescription;

            return (
              <div
                key={project.id}
                className={`group relative p-8 lg:p-10 rounded-lg cursor-pointer flex flex-col justify-between
                border border-white/20 transition-all duration-500
                ${activeProject === project.id ? "scale-105 shadow-2xl border-white/40" : "hover:scale-102 hover:border-white/30"}
                bg-[#242021]/30`}
                onMouseEnter={() => handleMouseEnter(project)}
                onMouseLeave={handleMouseLeave}
                onClick={() => handleCardClick(project)}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <ProjectIcon size={42} className="text-[#ffd17a] mb-6 group-hover:scale-110 transition-transform" />

                <h3 className="text-2xl font-bold mb-3">{title}</h3>

                <p className="text-xs text-gray-400 uppercase tracking-wide mb-4">
                  {project.category || ""}
                </p>

                <p className="text-gray-300 text-sm leading-relaxed mb-6">{description}</p>

                {/* View Gallery Text */}
                <div className={`flex items-center gap-2 text-[#ffd17a] opacity-0 group-hover:opacity-100 transition-all duration-300 ${isArabic ? "flex-row-reverse" : ""}`}>
                  <span className="text-lg font-bold">
                    {isArabic ? "عرض الصور" : "View Gallery"}
                  </span>
                  <ArrowRight className={`${isArabic ? "rotate-180" : ""} transition-transform group-hover:translate-x-1`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Gallery Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md">
          <button
            onClick={closeGallery}
            className="absolute top-4 right-4 text-white bg-white/10 p-2 rounded-full hover:bg-white/20"
          >
            <X size={24} />
          </button>

          <img
            src={selectedProjectGallery[currentImageIndex]}
            className="max-w-full max-h-full object-contain"
            alt=""
          />

          {selectedProjectGallery.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 text-white rounded-full hover:bg-white/20"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 text-white rounded-full hover:bg-white/20"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default FeaturedProjects;
