
"use client";

import { t } from "i18next";
import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";


// Icons
const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

const EditIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 3a2.85 2.85 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
    <path d="M15 5l4 4" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const FilterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

const GridIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="7" height="7" x="3" y="3" />
    <rect width="7" height="7" x="14" y="3" />
    <rect width="7" height="7" x="14" y="14" />
    <rect width="7" height="7" x="3" y="14" />
  </svg>
);

const ListIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" x2="21" y1="6" y2="6" />
    <line x1="8" x2="21" y1="12" y2="12" />
    <line x1="8" x2="21" y1="18" y2="18" />
    <line x1="3" x2="3.01" y1="6" y2="6" />
    <line x1="3" x2="3.01" y1="12" y2="12" />
    <line x1="3" x2="3.01" y1="18" y2="18" />
  </svg>
);

export default function ProjectsPage() {
  const {t, i18n} = useTranslation();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [isModalClosing, setIsModalClosing] = useState(false);


    const currentLang = i18n.language; // e.g., "en" or "ar"


  // Edit form state
  const [editFormData, setEditFormData] = useState({
    engTitle: "",
    arbTitle: "",
    engDescription: "",
    arbDescription: "",
    mainImageFile: null,
    mainImageUrl: "",
    galleryFiles: [null, null, null, null],
    galleryUrls: ["", "", "", ""],
  });

  // Add form state
  const [addFormData, setAddFormData] = useState({
    engTitle: "",
    arbTitle: "",
    engDescription: "",
    arbDescription: "",
    mainImage: null,
    gallery: [null, null, null, null],
  });

  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 8;

  // Fetch projects from API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/projects', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });
        const result = await response.json();
        if (response.ok) {
          setProjects(result.data || []);
        } else {
          throw new Error(result.error || 'Failed to fetch projects');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const closeModal = (modalSetter) => {
    setIsModalClosing(true);
    setTimeout(() => {
      modalSetter(false);
      setIsModalClosing(false);
    }, 200);
  };

  // Alert function
  const showAlert = (type, title, message) => {
    alert(`${title}: ${message}`);
  };

// Delete Project with SweetAlert2
const handleDelete = async (id) => {
  Swal.fire({
    title: currentLang === "ar" ? "هل أنت متأكد؟" : "Are you sure?",
  text: currentLang === "ar" ? "هل تريد حذف هذا المشروع بالفعل؟" : "Do you really want to delete this project?",
      icon: "warning",
  confirmButtonText: currentLang === "ar" ? "نعم، احذفه!" : "Yes, delete it!",
  cancelButtonText: currentLang === "ar" ? "إلغاء" : "Cancel",
    reverseButtons: true,
    background: "#2a2a2a",
    color: "#ffffff",
    confirmButtonColor: "#ff4d4f",
    cancelButtonColor: "#555555",
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        const response = await fetch("/api/projects", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
        });
        const resultData = await response.json();

        if (response.ok) {
          setProjects(projects.filter((p) => p.id !== id));
          Swal.fire({
            title: "Deleted!",
            text: "Project deleted successfully.",
            icon: "success",
            background: "#2a2a2a",
            color: "#ffffff",
          });
        } else {
          throw new Error(resultData.error || "Failed to delete project");
        }
      } catch (err) {
        Swal.fire({
          title: "Error!",
          text: err.message,
          icon: "error",
          background: "#2a2a2a",
          color: "#ffffff",
        });
      }
    }
  });
};


  // Open edit modal
  const handleEdit = (project) => {
    setCurrentProject(project);
    setEditFormData({
      engTitle: project.engTitle,
      arbTitle: project.arbTitle,
      engDescription: project.engDescription,
      arbDescription: project.arbDescription,
      mainImageFile: null,
      mainImageUrl: project.mainImage || "",
      galleryFiles: [null, null, null, null],
      galleryUrls: project.gallery || ["", "", "", ""],
    });
    setShowEditModal(true);
  };

  // Handle file changes for edit
  const handleEditFileChange = (e, field, index = null) => {
    const file = e.target.files[0];
    if (!file) return;

    if (field === "mainImage") {
      setEditFormData({ ...editFormData, mainImageFile: file });
    } else if (field === "gallery" && index !== null) {
      const galleryFiles = [...editFormData.galleryFiles];
      galleryFiles[index] = file;
      setEditFormData({ ...editFormData, galleryFiles });
    }
  };

  // Handle edit form submission
 const handleEditSubmit = async (e) => {
  e.preventDefault();
  try {
    const formData = new FormData();
    formData.append('id', currentProject.id);
    formData.append('engTitle', editFormData.engTitle);
    formData.append('arbTitle', editFormData.arbTitle);
    formData.append('engDescription', editFormData.engDescription);
    formData.append('arbDescription', editFormData.arbDescription);
    if (editFormData.mainImageFile) formData.append('mainImage', editFormData.mainImageFile);
    editFormData.galleryFiles.forEach((file) => {
      if (file) formData.append('gallery', file);
    });

    const response = await fetch('/api/projects', { method: 'PATCH', body: formData });
    const result = await response.json();

    if (response.ok) {
      setProjects(projects.map((p) => (p.id === currentProject.id ? result.data[0] : p)));
      closeModal(setShowEditModal);
      setCurrentProject(null);

      Swal.fire({
        title: currentLang === "ar" ? "نجاح!" : "Success!",
        text: currentLang === "ar" ? "تم تحديث المشروع بنجاح." : "Project updated successfully.",
        icon: "success",
        background: "#2a2a2a",
        color: "#ffffff",
      });
    } else {
      throw new Error(result.error || (currentLang === "ar" ? 'فشل تحديث المشروع' : 'Failed to update project'));
    }
  } catch (err) {
    Swal.fire({
      title: currentLang === "ar" ? "خطأ!" : "Error!",
      text: err.message,
      icon: "error",
      background: "#2a2a2a",
      color: "#ffffff",
    });
  }
};


  // Handle file changes for add
  const handleAddFileChange = (e, field, index = null) => {
    if (e.target.type === "file") {
      const file = e.target.files[0];
      if (!file) return;
      if (field === "mainImage") {
        setAddFormData({ ...addFormData, mainImage: file });
      } else if (field === "gallery" && index !== null) {
        const updatedGallery = [...addFormData.gallery];
        updatedGallery[index] = file;
        setAddFormData({ ...addFormData, gallery: updatedGallery });
      }
    } else {
      setAddFormData({ ...addFormData, [field]: e.target.value });
    }
  };

  // Add Project Submit
const handleAddSubmit = async (e) => {
  e.preventDefault();
  try {
    const formData = new FormData();
    formData.append('engTitle', addFormData.engTitle);
    formData.append('arbTitle', addFormData.arbTitle);
    formData.append('engDescription', addFormData.engDescription);
    formData.append('arbDescription', addFormData.arbDescription);
    if (addFormData.mainImage) formData.append('mainImage', addFormData.mainImage);
    addFormData.gallery.forEach((file) => {
      if (file) formData.append('gallery', file);
    });

    const response = await fetch('/api/projects', { method: 'POST', body: formData });
    const result = await response.json();

    if (response.ok) {
      setProjects([result.data[0], ...projects]);
      closeModal(setShowAddModal);
      setAddFormData({
        engTitle: "",
        arbTitle: "",
        engDescription: "",
        arbDescription: "",
        mainImage: null,
        gallery: [null, null, null, null],
      });

      Swal.fire({
        title: currentLang === "ar" ? "نجاح!" : "Success!",
        text: currentLang === "ar" ? "تمت إضافة المشروع بنجاح." : "Project added successfully.",
        icon: "success",
        background: "#2a2a2a",
        color: "#ffffff",
      });
    } else {
      throw new Error(result.error || (currentLang === "ar" ? 'فشل إضافة المشروع' : 'Failed to add project'));
    }
  } catch (err) {
    Swal.fire({
      title: currentLang === "ar" ? "خطأ!" : "Error!",
      text: err.message,
      icon: "error",
      background: "#2a2a2a",
      color: "#ffffff",
    });
  }
};


  const filteredProjects = projects.filter(
    (p) =>
      p.engTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.arbTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * projectsPerPage,
    currentPage * projectsPerPage
  );

  if (loading) {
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
  }

  return (
    <div className="text-white min-h-screen font-mono">
      {/* Header */}
      <div className=" border-b-2 border-[#ffd17a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Top section */}
          <div className="py-8 border-b border-zinc-800">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <h1 className="text-4xl lg:text-5xl font-light text-[#ffd17a] tracking-wider uppercase">
                  {t("projects")}
                </h1>
                <p className="text-zinc-400 mt-2 font-light">{t("management-dashboard")}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-zinc-500 text-sm uppercase tracking-wider">
                  {filteredProjects.length} {t("projects")}
                </span>
              </div>
            </div>
          </div>

          {/* Controls section */}
          <div className="py-6">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              {/* Search and filters */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <input
                    type="text"
                    placeholder={t("search-projects")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full h-12 pl-12 pr-4 bg-black border-2 border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-[#ffd17a] transition-colors duration-200 font-mono tracking-wider uppercase"
                    
                  />
                </div>
                                  <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />

                <button className="flex items-center justify-center gap-2 h-12 px-6 border-2 border-zinc-800 text-zinc-400 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 uppercase tracking-wider">
                  <FilterIcon />
                  <span className="hidden sm:inline">{t("filter")}</span>
                </button>
              </div>

              {/* View toggle and add button */}
              <div className="flex items-center gap-4">
                <div className="flex border-2 border-zinc-800">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`h-12 px-4 flex items-center justify-center transition-colors duration-200 ${
                      viewMode === "grid" ? "bg-[#ffd17a] text-black" : "text-zinc-400 hover:text-[#ffd17a]"
                    }`}
                  >
                    <GridIcon />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`h-12 px-4 flex items-center justify-center transition-colors duration-200 ${
                      viewMode === "list" ? "bg-[#ffd17a] text-black" : "text-zinc-400 hover:text-[#ffd17a]"
                    }`}
                  >
                    <ListIcon />
                  </button>
                </div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center justify-center gap-3 h-12 px-8 bg-[#ffd17a] text-black hover:bg-[#ffd17a]/90 transition-colors duration-200 uppercase tracking-wider font-medium"
                >
                  <PlusIcon />
                  <span className="hidden sm:inline">{t("new-project")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {viewMode === "grid" ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {paginatedProjects.map((project) => (
              <div key={project.id} className="group">
                <div className="bg-zinc-900 border-2 border-zinc-800 hover:border-[#ffd17a] transition-all duration-300">
                  {/* Image */}
                  <div className="relative overflow-hidden h-48">
                    <img 
                      src={project.mainImage} 
                      alt={currentLang === "ar" ? project.arbTitle : project.engTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-light text-[#ffd17a] mb-2 uppercase tracking-wider">
                        {currentLang === "ar" ? project.arbTitle : project.engTitle}

                    </h3>
                    <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                    {currentLang === "ar" ? project.arbDescription : project.engDescription}

                    </p>
                    
                    {/* Gallery preview */}
                    {project.gallery && (
                      <div className="flex gap-2 mb-4">
                        {project.gallery.slice(0, 3).map((img, i) => (
                          <img 
                            key={i} 
                            src={img} 
                            alt={`Gallery ${i}`}
                            className="w-12 h-12 object-cover border border-zinc-700"
                          />
                        ))}
                        {project.gallery.length > 3 && (
                          <div className="w-12 h-12 bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-500 text-xs">
                            +{project.gallery.length - 3}
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Meta */}
                    <div className="flex items-center justify-between text-xs text-zinc-500 mb-4 uppercase tracking-wider">
                      <span>{new Date(project.created_at).toLocaleDateString()}</span>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(project)}
                        className="h-10 px-4 border border-zinc-700 text-zinc-400 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 flex items-center justify-center"
                      >
                        <EditIcon />
                      </button>
                      <button 
                        onClick={() => handleDelete(project.id)}
                        className="h-10 px-4 border border-zinc-700 text-zinc-400 hover:border-red-500 hover:text-red-500 transition-colors duration-200 flex items-center justify-center"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-6">
            {paginatedProjects.map((project) => (
              <div key={project.id} className="bg-zinc-900 border-2 border-zinc-800 hover:border-[#ffd17a] transition-colors duration-300">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Image */}
                    <div className="lg:w-64 h-40 lg:h-32 overflow-hidden">
                      <img 
                        src={project.mainImage} 
                        alt={currentLang === "ar" ? project.arbTitle : project.engTitle}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-2xl font-light text-[#ffd17a] mb-2 uppercase tracking-wider">
                           {currentLang === "ar" ? project.arbTitle : project.engTitle}

                          </h3>
                          <p className="text-zinc-400 mb-4 line-clamp-2">
                                                {currentLang === "ar" ? project.arbDescription : project.engDescription}

                          </p>
                          
                          {/* Gallery */}
                          {project.gallery && (
                            <div className="flex gap-2 mb-4">
                              {project.gallery.slice(0, 4).map((img, i) => (
                                <img 
                                  key={i} 
                                  src={img} 
                                  alt={`Gallery ${i}`}
                                  className="w-16 h-16 object-cover border border-zinc-700"
                                />
                              ))}
                              {project.gallery.length > 4 && (
                                <div className="w-16 h-16 bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-500 text-xs">
                                  +{project.gallery.length - 4}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                        
                        {/* Meta and Actions */}
                        <div className="flex flex-col items-end gap-4">
                          <span className="text-xs text-zinc-500 uppercase tracking-wider">
                            {new Date(project.created_at).toLocaleDateString()}
                          </span>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => handleEdit(project)}
                              className="h-10 px-4 border border-zinc-700 text-zinc-400 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 flex items-center justify-center"
                            >
                              <EditIcon />
                            </button>
                            <button 
                              onClick={() => handleDelete(project.id)}
                              className="h-10 px-4 border border-zinc-700 text-zinc-400 hover:border-red-500 hover:text-red-500 transition-colors duration-200 flex items-center justify-center"
                            >
                              <TrashIcon />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 border-4 border-zinc-800 flex items-center justify-center">
              <SearchIcon className="w-8 h-8 text-zinc-600" />
            </div>
            <h3 className="text-xl text-zinc-500 mb-2 uppercase tracking-wider">No Projects Found</h3>
            <p className="text-zinc-600">Try adjusting your search criteria</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`h-10 px-4 border-2 border-zinc-800 text-zinc-400 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 ${
                  currentPage === i + 1 ? "bg-[#ffd17a] text-black" : ""
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {showEditModal && currentProject && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 transition-opacity duration-200 ${isModalClosing ? 'opacity-0' : 'opacity-100'}`}>
          <div className={`bg-zinc-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto border-2 border-[#ffd17a] transition-all duration-200 ${isModalClosing ? 'scale-95' : 'scale-100'}`}>
            {/* Header */}
            <div className="border-b-2 border-zinc-800 p-6">
              <h2 className="text-2xl font-light text-[#ffd17a] uppercase tracking-wider">Edit Project</h2>
            </div>
            
            {/* Form */}
            <form onSubmit={handleEditSubmit} className="p-6 space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">English Title</label>
                  <input
                    value={editFormData.engTitle}
                    onChange={(e) => setEditFormData({ ...editFormData, engTitle: e.target.value })}
                    className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Arabic Title</label>
                  <input
                    value={editFormData.arbTitle}
                    onChange={(e) => setEditFormData({ ...editFormData, arbTitle: e.target.value })}
                    className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">English Description</label>
                <textarea
                  value={editFormData.engDescription}
                  onChange={(e) => setEditFormData({ ...editFormData, engDescription: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                />
              </div>
              
              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Arabic Description</label>
                <textarea
                  value={editFormData.arbDescription}
                  onChange={(e) => setEditFormData({ ...editFormData, arbDescription: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                />
              </div>

              {/* Current Images */}
              {editFormData.mainImageUrl && (
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Current Main Image</label>
                  <img src={editFormData.mainImageUrl} alt="Current Main" className="w-32 h-32 object-cover border-2 border-zinc-800" />
                </div>
              )}
              
              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Main Image</label>
                <input
                  type="file"
                  onChange={(e) => handleEditFileChange(e, "mainImage")}
                  className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200 file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-[#ffd17a]/20 file:text-[#ffd17a] hover:file:bg-[#ffd17a]/30"
                />
              </div>

              {/* Current Gallery */}
              {editFormData.galleryUrls.some(url => url) && (
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Current Gallery</label>
                  <div className="flex gap-2">
                    {editFormData.galleryUrls.map((url, i) => url && (
                      <img key={i} src={url} alt={`Gallery ${i}`} className="w-20 h-20 object-cover border-2 border-zinc-800" />
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {editFormData.galleryFiles.map((file, i) => (
                  <div key={i}>
                    <label className="block text-zinc-400 text-xs mb-2 uppercase tracking-wider">Gallery {i + 1}</label>
                    <input
                      type="file"
                      onChange={(e) => handleEditFileChange(e, "gallery", i)}
                      className="w-full px-2 py-2 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200 file:mr-2 file:py-1 file:px-2 file:border-0 file:bg-[#ffd17a]/20 file:text-[#ffd17a] hover:file:bg-[#ffd17a]/30 text-xs"
                    />
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-4 pt-6 border-t-2 border-zinc-800">
                <button 
                  type="button" 
                  onClick={() => closeModal(setShowEditModal)} 
                  className="h-12 px-8 border-2 border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white transition-colors duration-200 uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="h-12 px-8 bg-[#ffd17a] text-black hover:bg-[#ffd17a]/90 transition-colors duration-200 uppercase tracking-wider font-medium"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 transition-opacity duration-200 ${isModalClosing ? 'opacity-0' : 'opacity-100'}`}>
          <div className={`bg-zinc-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto border-2 border-[#ffd17a] transition-all duration-200 ${isModalClosing ? 'scale-95' : 'scale-100'}`}>
            {/* Header */}
            <div className="border-b-2 border-zinc-800 p-6">
              <h2 className="text-2xl font-light text-[#ffd17a] uppercase tracking-wider">Add New Project</h2>
            </div>
            
            {/* Form */}
            <form onSubmit={handleAddSubmit} className="p-6 space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">English Title</label>
                  <input
                    value={addFormData.engTitle}
                    onChange={(e) => handleAddFileChange(e, "engTitle")}
                    className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Arabic Title</label>
                  <input
                    value={addFormData.arbTitle}
                    onChange={(e) => handleAddFileChange(e, "arbTitle")}
                    className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">English Description</label>
                <textarea
                  value={addFormData.engDescription}
                  onChange={(e) => handleAddFileChange(e, "engDescription")}
                  rows={4}
                  className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                />
              </div>
              
              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Arabic Description</label>
                <textarea
                  value={addFormData.arbDescription}
                  onChange={(e) => handleAddFileChange(e, "arbDescription")}
                  rows={4}
                  className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                />
              </div>
              
              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Main Image</label>
                <input
                  type="file"
                  onChange={(e) => handleAddFileChange(e, "mainImage")}
                  className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200 file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-[#ffd17a]/20 file:text-[#ffd17a] hover:file:bg-[#ffd17a]/30"
                />
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {addFormData.gallery.map((file, i) => (
                  <div key={i}>
                    <label className="block text-zinc-400 text-xs mb-2 uppercase tracking-wider">Gallery {i + 1}</label>
                    <input
                      type="file"
                      onChange={(e) => handleAddFileChange(e, "gallery", i)}
                      className="w-full px-2 py-2 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200 file:mr-2 file:py-1 file:px-2 file:border-0 file:bg-[#ffd17a]/20 file:text-[#ffd17a] hover:file:bg-[#ffd17a]/30 text-xs"
                    />
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-4 pt-6 border-t-2 border-zinc-800">
                <button 
                  type="button" 
                  onClick={() => closeModal(setShowAddModal)} 
                  className="h-12 px-8 border-2 border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white transition-colors duration-200 uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="h-12 px-8 bg-[#ffd17a] text-black hover:bg-[#ffd17a]/90 transition-colors duration-200 uppercase tracking-wider font-medium"
                >
                  Add Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}