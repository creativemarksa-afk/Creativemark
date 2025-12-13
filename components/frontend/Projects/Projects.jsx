"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CTASection from "@/components/ui/CTASection";

export default function Projects() {
  const pathname = usePathname();
  const isArabic = pathname?.startsWith("/ar");

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Background State
  const [activeBg, setActiveBg] = useState(null);
  
  // Gallery State
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null); 
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Fetch Data
  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects");
        const { data } = await res.json();
        console.log("Fetched Projects:", data);
        setProjects(data || []);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  // Handlers
  const handleMouseEnter = (project) => {
    setActiveBg(project.mainImage);
  };

  const handleMouseLeave = () => {
    setActiveBg(null);
  };

  const handleCardClick = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setGalleryOpen(true);
  };

  const closeGallery = () => {
    setGalleryOpen(false);
    setSelectedProject(null);
  };

  const nextImage = (e) => {
    e?.stopPropagation();
    if (selectedProject?.gallery) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedProject.gallery.length);
    }
  };

  const prevImage = (e) => {
    e?.stopPropagation();
    if (selectedProject?.gallery) {
      setCurrentImageIndex((prev) => (prev === 0 ? selectedProject.gallery.length - 1 : prev - 1));
    }
  };

  if (loading) {
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center bg-[#0d0d0d] gap-4">
        <div className="w-12 h-[1px] bg-[#ffd17a] animate-pulse"></div>
        <p className="text-[#ffd17a] text-sm tracking-widest uppercase font-mono">Loading...</p>
      </div>
    );
  }

  return (
    <>
      <section 
        className="relative w-full min-h-screen py-24 px-4 md:px-8 bg-[#0d0d0d] overflow-hidden"
        dir={isArabic ? "rtl" : "ltr"}
      >
        
        {/* === BACKGROUND ATMOSPHERE === */}
        <div className="fixed inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-[#0d0d0d]" />
            <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] opacity-20 scale-110 blur-sm grayscale"
                style={{ 
                    backgroundImage: activeBg ? `url(${activeBg})` : "none",
                }}
            />
            <div className="absolute inset-0 bg-[#0d0d0d]/80" />
        </div>

        {/* === MAIN CONTENT === */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto">
          
          {/* Header */}
          <div className="mb-24 md:mb-32 border-b border-white/10 pb-8 flex flex-col md:flex-row justify-between items-end gap-6">
            <h2 className="text-5xl md:text-8xl font-light text-white uppercase tracking-tighter leading-none">
              {isArabic ? "أعمالنا" : "Featured"} <br />
              <span className="text-[#ffd17a]">{isArabic ? "المميزة" : "Work."}</span>
            </h2>
            <p className="text-white/40 text-sm md:max-w-xs leading-relaxed mb-2">
                {isArabic 
                    ? "نحول الأفكار إلى واقع رقمي ملموس من خلال التصميم والبرمجة."
                    : "Turning abstract ideas into tangible digital realities through design and code."}
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-20 mb-32">
            {projects.map((project, index) => {
                const number = (index + 1).toString().padStart(2, '0');
                // Ensure fallbacks for text
                const title = (isArabic ? project.arbTitle : project.engTitle) || "Project Title";
                const desc = (isArabic ? project.arbDescription : project.engDescription) || "";
                const cat = (isArabic ? project.category_arb : project.category_eng) || "Company Formation";
                
                return (
                  <div
                    key={project.id}
                    className="group relative cursor-pointer"
                    onMouseEnter={() => handleMouseEnter(project)}
                    onMouseLeave={handleMouseLeave}
                    onClick={() => handleCardClick(project)}
                  >
                    {/* 1. IMAGE BLOCK */}
                    <div className="relative w-full aspect-[4/3] bg-[#161616] mb-8 border-l border-white/5 group-hover:border-[#ffd17a] transition-colors duration-500 overflow-hidden">
                        
                        {/* Image */}
                        <div className="relative w-full h-full overflow-hidden">
                            <Image
                                src={project.mainImage}
                                alt={title} // Fixed: Uses the 'title' variable which has a fallback
                                fill
                                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                        </div>

                        {/* Hover Overlay Text */}
                        <div className="absolute inset-0 bg-[#ffd17a]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center z-10">
                             <span className="text-black text-lg font-medium tracking-widest uppercase flex items-center gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                {isArabic ? "عرض المشروع" : "View Project"}
                                <ArrowUpRight size={20} />
                             </span>
                        </div>
                    </div>

                    {/* 2. TEXT BLOCK */}
                    <div className="relative">
                        {/* Top Meta Line */}
                        <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4 group-hover:border-[#ffd17a]/30 transition-colors duration-500">
                             <span className="text-[#ffd17a] font-mono text-xs tracking-widest opacity-60">
                                /{number}
                             </span>
                             <span className="text-[10px] text-white/40 uppercase tracking-[0.2em]">
                                {cat}
                             </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-2xl md:text-3xl text-white font-light group-hover:text-[#ffd17a] transition-colors duration-300 mb-3">
                            {title}
                        </h3>

                        {/* Description */}
                        <p className="text-white/50 text-sm leading-relaxed line-clamp-2 group-hover:text-white/70 transition-colors duration-300">
                             {desc}
                        </p>
                    </div>
                  </div>
                );
            })}
          </div>

          <div className="border-t border-white/10 pt-20">
             <CTASection />
          </div>
        </div>

        {/* === CREATIVE GALLERY MODAL === */}
        {galleryOpen && selectedProject && (
          <div className="fixed inset-0 z-50 bg-[#0d0d0d] flex flex-col animate-in fade-in duration-500">
            
            {/* Toolbar */}
            <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-30 mix-blend-difference">
               <div className="text-white/70 text-xs font-mono tracking-widest">
                  GALLERY MODE / {currentImageIndex + 1} — {selectedProject.gallery?.length || 1}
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

            {/* Main Image Area */}
            <div className="relative flex-1 w-full h-full">
               
               {/* Image */}
               <div className="absolute inset-0 flex items-center justify-center p-0 md:p-10">
                   {selectedProject.gallery?.length > 0 && (
                      <div className="relative w-full h-full max-w-[90vw] max-h-[85vh]">
                        <Image
                          src={selectedProject.gallery[currentImageIndex]}
                          alt={selectedProject.eng_title || "Gallery Image"} // Added fallback here too
                          fill
                          className="object-contain"
                          priority
                        />
                      </div>
                   )}
               </div>

               {/* === CREATIVE CAPTION OVERLAY === */}
               <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/80 to-transparent pt-32 pb-10 px-6 md:px-12 z-20">
                   <div className="max-w-4xl mx-auto border-l-2 border-[#ffd17a] pl-6 md:pl-8">
                       <span className="text-[#ffd17a] text-xs tracking-[0.2em] uppercase block mb-2">
                           {isArabic ? selectedProject.category_arb : selectedProject.category_eng}
                       </span>
                       <h3 className="text-3xl md:text-5xl text-white font-light mb-4">
                           {isArabic ? selectedProject.arb_title : selectedProject.eng_title}
                       </h3>
                       <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-2xl font-light">
                           {isArabic ? selectedProject.arb_description : selectedProject.eng_description}
                       </p>
                   </div>
               </div>

               {/* Navigation Zones (Invisible Click Areas) */}
               {selectedProject.gallery?.length > 1 && (
                 <>
                   <div 
                        onClick={prevImage}
                        className="absolute left-0 top-0 h-full w-[15%] z-20 cursor-w-resize group hidden md:flex items-center justify-start pl-6"
                   >
                        <div className="p-4 border border-white/10 bg-black/20 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:border-[#ffd17a]">
                           <ChevronLeft size={32} />
                        </div>
                   </div>

                   <div 
                        onClick={nextImage}
                        className="absolute right-0 top-0 h-full w-[15%] z-20 cursor-e-resize group hidden md:flex items-center justify-end pr-6"
                   >
                        <div className="p-4 border border-white/10 bg-black/20 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:border-[#ffd17a]">
                           <ChevronRight size={32} />
                        </div>
                   </div>
                   
                   {/* Mobile Nav Buttons (Visible) */}
                   <div className="absolute bottom-32 right-6 flex gap-4 md:hidden z-30">
                        <button onClick={prevImage} className="p-3 bg-white/10 text-white rounded-none border border-white/20">
                            <ChevronLeft size={24} />
                        </button>
                        <button onClick={nextImage} className="p-3 bg-white/10 text-white rounded-none border border-white/20">
                            <ChevronRight size={24} />
                        </button>
                   </div>
                 </>
               )}
            </div>
          </div>
        )}
      </section>
    </>
  );
}