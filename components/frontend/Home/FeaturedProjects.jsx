"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, X, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { usePathname } from "next/navigation";

const FeaturedProjects = () => {
  const pathname = usePathname();
  const isArabic = pathname?.startsWith("/ar");

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Background state
  const [activeBg, setActiveBg] = useState(null);
  
  // Gallery state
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
  };

  const handleMouseLeave = () => {
    setActiveBg(null);
  };

  const handleCardClick = (project) => {
    setSelectedProjectGallery(project.gallery || []);
    setGalleryOpen(true);
    setCurrentImageIndex(0);
  };

  const nextImage = (e) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % selectedProjectGallery.length);
  };

  const prevImage = (e) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? selectedProjectGallery.length - 1 : prev - 1));
  };

  const closeGallery = () => {
    setGalleryOpen(false);
    setSelectedProjectGallery([]);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#0d0d0d]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-[1px] bg-[#ffd17a] animate-pulse"></div>
          <p className="text-sm text-[#ffd17a] tracking-widest uppercase font-mono">
            {isArabic ? "جار التحميل..." : "LOADING"}
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <section className="flex items-center justify-center min-h-screen bg-[#0d0d0d] text-white">
        <p className="text-red-500 font-mono text-sm border border-red-900 p-4">
          {isArabic ? "حدث خطأ" : "SYSTEM ERROR"}: {error}
        </p>
      </section>
    );
  }

  return (
    <section
      className="relative w-full min-h-screen py-24 px-4 md:px-8 bg-[#0d0d0d] overflow-hidden"
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* === BACKGROUND ATMOSPHERE === */}
      {/* This creates the subtle glow behind everything based on the hovered project */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] opacity-20 scale-105 blur-sm grayscale"
            style={{ 
                backgroundImage: activeBg ? `url(${activeBg})` : "none",
                transform: activeBg ? "scale(1.1)" : "scale(1)"
            }}
        />
        <div className="absolute inset-0 bg-[#0d0d0d]/90" />
      </div>

      {/* === CONTENT === */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row items-start justify-between mb-20 md:mb-32 gap-8 border-b border-white/10 pb-8">
          <div>
            <span className="text-[#ffd17a] text-xs tracking-[0.3em] uppercase block mb-4">
               {isArabic ? "أعمالنا" : "Portfolio"}
            </span>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-light text-white tracking-tight uppercase">
              {isArabic ? "مشاريع" : "Featured"} <br />
              <span className="text-white/30">{isArabic ? "مختارة" : "Work."}</span>
            </h2>
          </div>
          
          <p className="text-white/50 text-sm md:text-base max-w-sm font-light leading-relaxed pt-4">
            {isArabic 
              ? "مجموعة مختارة من أحدث مشاريعنا التي تدمج بين الإبداع والتكنولوجيا."
              : "A curated selection of our most recent projects, blending creativity with cutting-edge technology to deliver exceptional digital experiences."}
          </p>
        </div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {projects.map((project, index) => {
            const title = isArabic ? project.arbTitle : project.engTitle;
            const description = isArabic ? project.arbDescription : project.engDescription;
            const number = (index + 1).toString().padStart(2, '0');

            return (
              <div
                key={project.id}
                className="group relative cursor-pointer"
                onMouseEnter={() => handleMouseEnter(project)}
                onMouseLeave={handleMouseLeave}
                onClick={() => handleCardClick(project)}
              >
                {/* 1. IMAGE CONTAINER */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#161616] mb-8 border border-white/5 group-hover:border-[#ffd17a]/50 transition-colors duration-500">
                    <img 
                        src={project.mainImage} 
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105 grayscale group-hover:grayscale-0"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-[#ffd17a]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                         <span className="text-black text-lg font-medium tracking-widest uppercase flex items-center gap-2">
                            {isArabic ? "عرض المشروع" : "View Project"}
                            <ArrowUpRight size={20} />
                         </span>
                    </div>
                </div>

                {/* 2. TEXT CONTENT */}
                <div className="relative border-t border-white/10 pt-6 group-hover:border-[#ffd17a] transition-colors duration-500">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-[#ffd17a] font-mono text-sm tracking-widest opacity-70">
                            /{number}
                        </span>
                        <span className="text-xs text-white/40 uppercase tracking-widest border border-white/10 px-2 py-1">
                            {project.category || "Development"}
                        </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl text-white font-light group-hover:text-[#ffd17a] transition-colors duration-300 mt-2 mb-3">
                        {title}
                    </h3>
                    
                    <p className="text-white/50 text-sm leading-relaxed line-clamp-2 group-hover:text-white/70 transition-colors">
                        {description}
                    </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* === FULL SCREEN GALLERY MODAL === */}
      {galleryOpen && (
        <div className="fixed inset-0 z-50 bg-[#0d0d0d] flex flex-col animate-in fade-in duration-300">
          
          {/* Toolbar */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-20 bg-gradient-to-b from-black/80 to-transparent">
             <div className="text-white/50 text-xs font-mono tracking-widest">
                GALLERY MODE / {currentImageIndex + 1} OF {selectedProjectGallery.length}
             </div>
             <button
                onClick={closeGallery}
                className="group flex items-center gap-2 text-white hover:text-[#ffd17a] transition-colors"
             >
                <span className="text-xs uppercase tracking-widest font-bold hidden md:block">
                    {isArabic ? "إغلاق" : "Close"}
                </span>
                <div className="border border-white/20 p-2 group-hover:border-[#ffd17a]">
                    <X size={20} />
                </div>
             </button>
          </div>

          {/* Main Image */}
          <div className="flex-1 flex items-center justify-center p-4 md:p-12 h-full">
            <img
              src={selectedProjectGallery[currentImageIndex]}
              className="max-w-full max-h-full object-contain shadow-none"
              alt="Project View"
            />
          </div>

          {/* Navigation Controls */}
          {selectedProjectGallery.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-0 top-0 h-full w-[15%] flex items-center justify-start pl-6 group outline-none focus:outline-none"
              >
                <div className="p-4 border border-white/10 bg-black/50 text-white group-hover:border-[#ffd17a] group-hover:text-[#ffd17a] transition-all">
                   <ChevronLeft size={24} />
                </div>
              </button>

              <button
                onClick={nextImage}
                className="absolute right-0 top-0 h-full w-[15%] flex items-center justify-end pr-6 group outline-none focus:outline-none"
              >
                 <div className="p-4 border border-white/10 bg-black/50 text-white group-hover:border-[#ffd17a] group-hover:text-[#ffd17a] transition-all">
                   <ChevronRight size={24} />
                </div>
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
};

export default FeaturedProjects;