"use client";

import React, { useState } from 'react';
import { Image, X, ChevronLeft, ChevronRight } from 'lucide-react';

const projectsData = [
  {
    id: 'project-1',
    title: 'تصميم تجربة المستخدم',
    englishTitle: 'User Experience Design',
    description: 'مشروع لتصميم واجهات وتجارب مستخدم مبتكرة لموقع تجارة إلكترونية.',
    englishDescription: 'An innovative e-commerce user interface and user experience design project.',
    mainImage: 'https://plus.unsplash.com/premium_photo-1661281203773-833d30e370ee?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    gallery: [
      'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDBwYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1555949963-aa79dce1479e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
  {
    id: 'project-2',
    title: 'حملة تسويق رقمي',
    englishTitle: 'Digital Marketing Campaign',
    description: 'حملة إعلانية مبتكرة على وسائل التواصل الاجتماعي لزيادة الوعي بالعلامة التجارية.',
    englishDescription: 'A creative social media advertising campaign to boost brand awareness.',
    mainImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    gallery: [
      'https://images.unsplash.com/photo-1563986768603-fd2bb0ff7194?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1493264016723-3e3d23712313?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1526470605234-a82f3c051515?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
  {
    id: 'project-3',
    title: 'تصوير احترافي للمنتجات',
    englishTitle: 'Professional Product Photography',
    description: 'سلسلة من الصور عالية الجودة لمنتجات شركة ناشئة في مجال الأزياء.',
    englishDescription: 'A series of high-quality product photos for a fashion startup company.',
    mainImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    gallery: [
      'https://images.unsplash.com/photo-1510414842594-a6157d22c53d?q=80&w=1951&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1520052205864-92d242b3a76b?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
];

const FeaturedProjects = () => {
  const [activeBg, setActiveBg] = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedProjectGallery, setSelectedProjectGallery] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleMouseEnter = (project) => {
    setActiveBg(project.mainImage);
    setActiveProject(project.id);
  };

  const handleMouseLeave = () => {
    setActiveBg(null);
    setActiveProject(null);
  };

  const handleCardClick = (project) => {
    setSelectedProjectGallery(project.gallery);
    setGalleryOpen(true);
    setCurrentImageIndex(0); // Start gallery at the first image
  };

  const closeGallery = () => {
    setGalleryOpen(false);
    setSelectedProjectGallery([]);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % selectedProjectGallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? selectedProjectGallery.length - 1 : prevIndex - 1));
  };

  return (
    <section className="relative w-full min-h-screen flex items-center py-20 px-6 overflow-hidden">
      {/* Background Section (reused from VisionSection) */}
      <div className="absolute inset-0 bg-[#242021] z-0" />
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out z-0
          ${activeBg ? 'scale-110 opacity-100' : 'scale-100 opacity-0'}`}
        style={{ 
          backgroundImage: activeBg ? `url(${activeBg})` : 'none'
        }}
      />
      <div className={`absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60 z-10 
        transition-opacity duration-1000 ${activeBg ? 'opacity-100' : 'opacity-0'}`} />
      
      {/* Main Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto text-white">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-8xl md:font-bold mb-6 bg-[#ffd17a] bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-[#ffd17a] mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {projectsData.map((project, index) => (
            <div
              key={project.id}
              className={`group relative p-8 lg:p-10 flex flex-col justify-between min-h-[400px] 
                border border-white/20
                transition-all duration-500 ease-out transform cursor-pointer
                ${activeProject === project.id 
                  ? 'bg-[#242021]/10 scale-105 border-white/40 shadow-2xl shadow-white/20' 
                  : 'bg-[#242021]/5 hover:bg-white/8 hover:scale-102 hover:border-white/30'
                }`}
              onMouseEnter={() => handleMouseEnter(project)}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleCardClick(project)}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Card Background Blur Effect */}
              <div className={`absolute inset-0 rounded-xl backdrop-blur-md transition-opacity duration-500 
                ${activeProject === project.id ? 'opacity-100' : 'opacity-0'}`} />
              
              <div className="relative z-10">
                {/* Icon (Image placeholder) */}
                <div className="mb-6">
                  <Image size={48} className="text-[#ffd17a] transition-all duration-300 group-hover:scale-110" />
                </div>
                
                {/* Titles */}
                <h3 className={`text-3xl lg:text-4xl font-bold mb-4 transition-all duration-300
                  ${activeProject === project.id ? 'text-white' : 'text-gray-100'}`}>
                  {project.title}
                </h3>
                <p className="text-sm uppercase tracking-wider text-gray-400 mb-6">
                  {project.englishTitle}
                </p>

                {/* Descriptions */}
                <p className={`text-lg leading-relaxed transition-all duration-300
                  ${activeProject === project.id ? 'text-gray-200' : 'text-gray-300'}`}>
                  {project.description}
                </p>
              </div>

              {/* Card Number */}
              <div className={`absolute top-6 right-6 w-8 h-8 rounded-full border border-white/30 
                flex items-center justify-center text-sm font-bold transition-all duration-300
                ${activeProject === project.id ? 'bg-white/20 text-white' : 'text-gray-400'}`}>
                {index + 1}
              </div>

              {/* Hover Effect Lines */}
              <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#ffd17a] to-transparent 
                transition-all duration-500 ${activeProject === project.id ? 'w-full' : 'w-0'}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Modal */}
      {galleryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md">
          <div className="relative w-full h-full max-w-7xl max-h-screen">
            {/* Close Button */}
            <button 
              onClick={closeGallery} 
              className="absolute top-4 right-4 z-50 p-2 text-white bg-white/10 rounded-full hover:bg-white/20 transition-all"
            >
              <X size={24} />
            </button>

            {/* Gallery Image */}
            <div className="flex items-center justify-center w-full h-full">
              <img
                src={selectedProjectGallery[currentImageIndex]}
                alt={`Gallery image ${currentImageIndex + 1}`}
                className="max-w-full max-h-full object-contain"
              />
            </div>
            
            {/* Navigation Buttons */}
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

            {/* Pagination Dots */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-2">
              {selectedProjectGallery.map((_, index) => (
                <div 
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer
                    ${index === currentImageIndex ? 'bg-[#ffd17a] w-5' : 'bg-gray-500'}`}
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