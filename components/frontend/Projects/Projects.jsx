"use client";

import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CTASection from "@/components/ui/CTASection";

export default function Projects() {
  const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeBg, setActiveBg] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedProjectGallery, setSelectedProjectGallery] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const titleText = isArabic ? "أعمالنا المميزة" : "Featured Projects";

  // 👇 Fetch API Route Client-Side
  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects");
        const { data } = await res.json();
        setProjects(data || []);
      } catch (error) {
        console.error("Error fetching projects:", error);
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

  // 🔄 Loading State
  if (loading) {
    return (
      <div className="w-full h-screen flex justify-center items-center text-white text-3xl">
        Loading...
      </div>
    );
  }

  return (
    <>
      <section className="relative w-full min-h-screen py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[#242021] z-0" />

        {activeBg && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center z-0 transition-all duration-1000 opacity-100 scale-110"
              style={{ backgroundImage: `url(${activeBg})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10" />
          </>
        )}

        <div className="relative z-20 text-white max-w-7xl mx-auto">
          <div className="text-center mb-16 mt-20">
            <h2 className="text-5xl md:text-8xl font-bold mb-6 bg-[#ffd17a] bg-clip-text text-transparent">
              {titleText}
            </h2>
            <div className="w-24 h-1 bg-[#ffd17a] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
            {projects.map((project, index) => (
              <div
                key={project.id}
                dir={isArabic ? "rtl" : "ltr"}
                className={`group relative p-10 flex flex-col justify-between min-h-[380px]
                  border border-white/20 overflow-hidden cursor-pointer transition-all duration-500
                  ${
                    activeProject === project.id
                      ? "scale-105 border-white/40 shadow-2xl shadow-white/20"
                      : "hover:scale-102 hover:border-white/30"
                  }`}
                onMouseEnter={() => handleMouseEnter(project)}
                onMouseLeave={handleMouseLeave}
                onClick={() => handleCardClick(project)}
                style={{
                  backgroundImage: `url(${project.mainImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-black/60 z-0"></div>

                <div
                  className={`relative z-10 h-full flex flex-col justify-between ${
                    isArabic ? "text-right" : "text-left"
                  }`}
                >
                  <Image size={48} className="text-[#ffd17a] mb-6" />

                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    {isArabic ? project.arb_title : project.eng_title}
                  </h3>

                  <p className="text-sm uppercase tracking-wider text-gray-400 mb-6">
                    {isArabic ? project.category_arb : project.category_eng}
                  </p>

                  <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                    {isArabic
                      ? project.arb_description
                      : project.eng_description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[#ffd17a] to-transparent group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>

          <CTASection />
        </div>

        {/* GALLERY MODAL */}
        {galleryOpen && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex justify-center items-center">
            <button
              onClick={() => setGalleryOpen(false)}
              className="absolute top-4 right-4 text-white bg-white/10 p-2 rounded-full"
            >
              <X size={26} />
            </button>

            {selectedProjectGallery.length > 0 && (
              <Image
                src={selectedProjectGallery[currentImageIndex]}
                alt={`Project gallery image ${currentImageIndex + 1}`}
                width={800}
                height={600}
                className="max-h-[90vh] max-w-[90vw] object-contain"
              />
            )}

            {selectedProjectGallery.length > 1 && (
              <>
                <button
                  className="absolute left-4 top-1/2 -translate-y-1/2"
                  onClick={() =>
                    setCurrentImageIndex((prev) =>
                      prev === 0
                        ? selectedProjectGallery.length - 1
                        : prev - 1
                    )
                  }
                >
                  <ChevronLeft className="text-white" size={32} />
                </button>

                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                  onClick={() =>
                    setCurrentImageIndex(
                      (prev) => (prev + 1) % selectedProjectGallery.length
                    )
                  }
                >
                  <ChevronRight className="text-white" size={32} />
                </button>
              </>
            )}
          </div>
        )}
      </section>
    </>
  );
}
