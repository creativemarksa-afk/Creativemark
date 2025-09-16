"use client";

import React, { useState, useEffect } from "react";
import { Image, X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const FeaturedProjects = () => {
  const { t, i18n } = useTranslation();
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
        if (!response.ok) {
          throw new Error("Failed to fetch projects");
        }
        const { data } = await response.json();
        setProjects(data.slice(0, 6)); // Limit to 6 projects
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

  const closeGallery = () => {
    setGalleryOpen(false);
    setSelectedProjectGallery([]);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    setCurrentImageIndex(
      (prevIndex) => (prevIndex + 1) % selectedProjectGallery.length
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0
        ? selectedProjectGallery.length - 1
        : prevIndex - 1
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#1a1a1a]">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#ffd17a]/20 border-t-[#ffd17a] animate-spin"></div>
          <p className="text-xl text-[#ffd17a] font-medium">Loading Projects...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <section className="flex items-center justify-center min-h-screen text-white bg-[#242021]">
        <p className="text-xl text-red-500">Error: {error}</p>
      </section>
    );
  }

  return (
    <section className="relative w-full min-h-screen flex items-center py-20 px-6 overflow-hidden">
      {/* Background Section */}
      <div className="absolute inset-0 bg-[#242021] z-0" />
      <div
        className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out z-0
          ${activeBg ? "scale-110 opacity-100" : "scale-100 opacity-0"}`}
        style={{
          backgroundImage: activeBg ? `url(${activeBg})` : "none",
        }}
      />
      <div
        className={`absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10 
        transition-opacity duration-1000 ${
          activeBg ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Main Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-8xl md:font-bold mb-6 bg-[#ffd17a] bg-clip-text text-transparent">
            {t("featured_projects")}
          </h2>
          <div className="w-24 h-1 bg-[#ffd17a] mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {projects.map((project, index) => {
            const title =
              i18n.language === "ar"
                ? project.arbTitle
                : project.engTitle;
            const description =
              i18n.language === "ar"
                ? project.arbDescription
                : project.engDescription;

            return (
              <div
                key={project.id}
                className={`group relative p-8 lg:p-10 flex flex-col justify-between min-h-[330px] md-min-h-[400px] 
                  border border-white/20 rounded-lg
                  transition-all duration-500 ease-out transform cursor-pointer
                  ${
                    activeProject === project.id
                      ? "bg-[#242021]/10 scale-105 border-white/40 shadow-2xl shadow-white/20"
                      : "bg-[#242021]/5 hover:bg-white/8 hover:scale-102 hover:border-white/30"
                  }`}
                onMouseEnter={() => handleMouseEnter(project)}
                onMouseLeave={handleMouseLeave}
                onClick={() => handleCardClick(project)}
                style={{ animationDelay: `${index * 0.2}s` }}
                dir={i18n.language === "ar" ? "rtl" : "ltr"}
              >
                <div
                  className={`absolute inset-0 rounded-lg backdrop-blur-md transition-opacity duration-500 
                  ${activeProject === project.id ? "opacity-100" : "opacity-0"}`}
                />

                <div
                  className={`relative z-10 ${
                    i18n.language === "ar" ? "text-right" : "text-left"
                  }`}
                >
                  <div className="mb-6">
                    <Image
                      size={48}
                      className="text-[#ffd17a] transition-all duration-300 group-hover:scale-110"
                    />
                  </div>

                  <h3
                    className={`text-2xl font-bold mb-4 transition-all duration-300
                      ${
                        activeProject === project.id
                          ? "text-white"
                          : "text-gray-100"
                      }`}
                  >
                    {title}
                  </h3>

                  <p className="text-sm uppercase tracking-wider text-gray-400 mb-6">
                    {project.category || ""}
                  </p>

                  <p
                    className={`text-base leading-relaxed transition-all duration-300
                      ${
                        activeProject === project.id
                          ? "text-gray-200"
                          : "text-gray-300"
                      }`}
                  >
                    {description}
                  </p>
                </div>
                
                {/* View Gallery Button */}
                <div 
                  className={`relative z-10 mt-auto flex items-center gap-2 text-[#ffd17a] 
                  opacity-0 group-hover:opacity-100 transition-all duration-300 
                  ${i18n.language === "ar" ? "flex-row-reverse" : ""}`}
                >
                  <span className="text-lg font-bold">
                    View Gallery
                  </span>
                  <ArrowRight className={`transition-transform duration-300 group-hover:translate-x-1 ${i18n.language === "ar" ? "rotate-180" : ""}`} />
                </div>


                <div
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#ffd17a] to-transparent 
                  transition-all duration-500 ${
                    activeProject === project.id ? "w-full" : "w-0"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Gallery Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md">
          <div className="relative w-full h-full max-w-7xl max-h-screen">
            <button
              onClick={closeGallery}
              className="absolute top-4 right-4 z-50 p-2 text-white bg-white/10 rounded-full hover:bg-white/20 transition-all"
            >
              <X size={24} />
            </button>

            <div className="flex items-center justify-center w-full h-full">
              <img
                src={selectedProjectGallery[currentImageIndex]}
                alt={`Gallery image ${currentImageIndex + 1}`}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {selectedProjectGallery.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white bg-white/10 rounded-full hover:bg-white/20 transition-all"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white bg-white/10 rounded-full hover:bg-white/20 transition-all"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-2">
              {selectedProjectGallery.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer
                    ${
                      index === currentImageIndex
                        ? "bg-[#ffd17a] w-5"
                        : "bg-gray-500"
                    }`}
                  onClick={() => setCurrentImageIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedProjects;