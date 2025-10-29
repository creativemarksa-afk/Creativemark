
"use client";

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

// Selected Images Preview Component
const SelectedImagesPreview = ({ images, onRemove }) => (
  <div>
    <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Selected Images ({images.length})</label>
    {images.length > 0 ? (
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-4">
        {images.map((file, index) => (
          <div key={`${file.name}-${index}`} className="relative">
            <img
              src={URL.createObjectURL(file)}
              alt={`Preview ${index + 1}`}
              className="w-full h-20 object-cover border border-zinc-700 rounded"
            />
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 text-white text-xs rounded-full flex items-center justify-center hover:bg-red-700"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    ) : null}
  </div>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6L6 18" />
    <path d="M6 6L18 18" />
  </svg>
);

export default function BlogPage() {
  const {t, i18n} = useTranslation();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentBlog, setCurrentBlog] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("list");
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 8;


  const currentLang = i18n.language; // e.g., "en" or "ar"

 // Add a new section
const addSection = () => {
  setAddFormData((prev) => ({
    ...prev,
    content: [
      ...prev.content,
      { headingEng: "", headingArb: "", paragraphsEng: [""], paragraphsArb: [""] },
    ],
  }));
};

// Add a paragraph to a section
const addParagraph = (sectionIndex) => {
  setAddFormData((prev) => {
    const newSections = prev.content.map((s, i) =>
      i === sectionIndex
        ? {
            ...s,
            paragraphsEng: [...s.paragraphsEng, ""],
            paragraphsArb: [...s.paragraphsArb, ""]
          }
        : s
    );
    return { ...prev, content: newSections };
  });
};

// Update heading safely
const updateHeading = (sectionIndex, field, value) => {
  setAddFormData((prev) => {
    const newSections = prev.content.map((s, i) =>
      i === sectionIndex ? { ...s, [field]: value } : s
    );
    return { ...prev, content: newSections };
  });
};

// Update paragraph safely
const updateParagraph = (sectionIndex, paraIndex, field, value) => {
  setAddFormData((prev) => {
    const newSections = prev.content.map((s, i) =>
      i === sectionIndex
        ? {
            ...s,
            [field]: s[field].map((p, pi) => (pi === paraIndex ? value : p))
          }
        : s
    );
    return { ...prev, content: newSections };
  });
};

// Edit modal functions with safety checks
const addEditSection = () => {
  setEditFormData((prev) => ({
    ...prev,
    content: [
      ...(prev.content || []),
      { headingEng: "", headingArb: "", paragraphsEng: [""], paragraphsArb: [""] },
    ],
  }));
};

const addEditParagraph = (sectionIndex) => {
  setEditFormData((prev) => {
    const currentSections = prev.content || [];
    const newSections = currentSections.map((s, i) =>
      i === sectionIndex
        ? {
            ...s,
            paragraphsEng: [...(s.paragraphsEng || []), ""],
            paragraphsArb: [...(s.paragraphsArb || []), ""]
          }
        : s
    );
    return { ...prev, content: newSections };
  });
};

const updateEditHeading = (sectionIndex, field, value) => {
  setEditFormData((prev) => {
    const currentSections = prev.content || [];
    const newSections = currentSections.map((s, i) =>
      i === sectionIndex ? { ...s, [field]: value } : s
    );
    return { ...prev, content: newSections };
  });
};

const updateEditParagraph = (sectionIndex, paraIndex, field, value) => {
  setEditFormData((prev) => {
    const currentSections = prev.content || [];
    const newSections = currentSections.map((s, i) =>
      i === sectionIndex
        ? {
            ...s,
            [field]: s[field]?.map((p, pi) => (pi === paraIndex ? value : p)) || []
          }
        : s
    );
    return { ...prev, content: newSections };
  });
};


  // Edit form state
  const [editFormData, setEditFormData] = useState({
    eng_title: "",
    arb_title: "",
    eng_description: "",
    arb_description: "",
    category_eng: "",
    category_arb: "",
    imageFiles: [],
    currentImages: [],
    content: [
      {
        headingEng: "",
        headingArb: "",
        paragraphsEng: [""],
        paragraphsArb: [""],
      },
    ],
  });

  // Add form state
  const [addFormData, setAddFormData] = useState({
    eng_title: "",
    arb_title: "",
    eng_description: "",
    arb_description: "",
    category_eng: "",
    category_arb: "",
    images: [],
    content: [
      {
        headingEng: "",
        headingArb: "",
        paragraphsEng: [""],
        paragraphsArb: [""],
      },
    ],
  });

  // Fetch blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/blogs", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        const result = await response.json();
        if (response.ok) {
          setBlogs(result.data || []);
        } else {
          throw new Error(result.error || "Failed to fetch blogs");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const closeModal = (modalSetter) => {
    setIsModalClosing(true);
    setTimeout(() => {
      modalSetter(false);
      setIsModalClosing(false);
    }, 200);
  };

  // Delete blog
  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This blog will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#666",
      confirmButtonText: "Yes, delete it!",
      background: "#2a2a2a",
      color: "#ffffff",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await fetch("/api/blogs", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
          });
          const result = await response.json();
          if (response.ok) {
            setBlogs(blogs.filter((b) => b.id !== id));
            Swal.fire({
              title: "Deleted!",
              text: "Blog has been deleted.",
              icon: "success",
              background: "#2a2a2a",
              color: "#ffffff",
            });
          } else {
            throw new Error(result.error || "Failed to delete blog");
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
  const handleEdit = (blog) => {
    let currentImages = [];
    if (Array.isArray(blog.images)) {
      currentImages = blog.images;
    } else if (blog.images) {
      currentImages = [blog.images];
    }

    setCurrentBlog(blog);
    setEditFormData({
      eng_title: blog.eng_title,
      arb_title: blog.arb_title,
      eng_description: blog.eng_description,
      arb_description: blog.arb_description,
      category_eng: blog.category_eng,
      category_arb: blog.category_arb,
      imageFiles: [],
      currentImages: currentImages,
      content: blog.content && blog.content.length > 0
        ? blog.content
        : [
            {
              headingEng: "",
              headingArb: "",
              paragraphsEng: [""],
              paragraphsArb: [""],
            },
          ],
    });
    setShowEditModal(true);
  };

  // Handle file changes for edit
  const handleEditFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    setEditFormData({ ...editFormData, imageFiles: [...editFormData.imageFiles, ...files] });
  };

  // Handle edit form submission
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("id", currentBlog.id);
      formData.append("engTitle", editFormData.eng_title);
      formData.append("arabicTitle", editFormData.arb_title);
      formData.append("engDesc", editFormData.eng_description);
      formData.append("arabicDesc", editFormData.arb_description);
      formData.append("content", JSON.stringify(editFormData.content));
      formData.append("engCat", editFormData.category_eng);
      formData.append("arbCat", editFormData.category_arb);
      // ✅ Append all new images
      if (editFormData.imageFiles && editFormData.imageFiles.length > 0) {
        editFormData.imageFiles.forEach((file) => formData.append("images", file));
      }

      const response = await fetch("/api/blogs", {
        method: "PATCH",
        body: formData,
      });
      const result = await response.json();
      if (response.ok) {
        setBlogs(blogs.map((b) => (b.id === currentBlog.id ? result.data[0] : b)));
        closeModal(setShowEditModal);
        setCurrentBlog(null);
        Swal.fire({
          title: "Success!",
          text: "Blog updated successfully.",
          icon: "success",
          background: "#2a2a2a",
          color: "#ffffff",
        });
      } else {
        throw new Error(result.error || "Failed to update blog");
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
  };

  // Handle file changes for add
  const handleAddFileChange = (e, field) => {
    if (e.target.type === "file") {
      const files = Array.from(e.target.files);
      if (files.length === 0) return;
      setAddFormData({ ...addFormData, images: [...addFormData.images, ...files] });
    } else {
      setAddFormData({ ...addFormData, [field]: e.target.value });
    }
  };

  // Add blog submit
  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("engTitle", addFormData.eng_title);
      formData.append("arabicTitle", addFormData.arb_title);
      formData.append("engDesc", addFormData.eng_description);
      formData.append("arabicDesc", addFormData.arb_description);
      formData.append("content", JSON.stringify(addFormData.content));
      formData.append("engCat", addFormData.category_eng);
      formData.append("arbCat", addFormData.category_arb);
      
      // ✅ Append all images
  if (addFormData.images && addFormData.images.length > 0) {
    addFormData.images.forEach((file) => formData.append("images", file));
  }

      const response = await fetch("/api/blogs", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      if (response.ok) {
        setBlogs([result.data[0], ...blogs]);
        closeModal(setShowAddModal);
        setAddFormData({
          eng_title: "",
          arb_title: "",
          eng_description: "",
          arb_description: "",
          category_eng: "",
          category_arb: "",
          images: [],
          content: [
            {
              headingEng: "",
              headingArb: "",
              paragraphsEng: [""],
              paragraphsArb: [""],
            },
          ],
        });
        Swal.fire({
          title: "Success!",
          text: "Blog added successfully.",
          icon: "success",
          background: "#2a2a2a",
          color: "#ffffff",
        });
      } else {
        throw new Error(result.error || "Failed to add blog");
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
  };

const filteredBlogs = blogs.filter(
  (b) =>
    b.eng_title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.arb_title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.category_eng?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.category_arb?.toLowerCase().includes(searchTerm.toLowerCase())
);


  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const paginatedBlogs = filteredBlogs.slice(
    (currentPage - 1) * blogsPerPage,
    currentPage * blogsPerPage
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

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-black px-4">
        <div className="text-center max-w-md">
          <p className="text-red-400 text-lg sm:text-xl mb-4">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-[#ffd17a] text-black font-semibold hover:bg-[#ffd17a]/90 transition-colors uppercase tracking-wider"
          >
            {t('retry')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className=" text-white min-h-screen font-mono">
      {/* Header */}
      <div className="bg-zinc-900 border-b-2 border-[#ffd17a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Top section */}
          <div className="py-8 border-b border-zinc-800">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <h1 className="text-4xl lg:text-5xl font-light text-[#ffd17a] tracking-wider uppercase">
                  {t("blogs")}
                </h1>
                <p className="text-zinc-400 mt-2 font-light">{t("management-dashboard")}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-zinc-500 text-sm uppercase tracking-wider">
                  {filteredBlogs.length} {t("blogs")}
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
                    placeholder={t("search-blogs")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full h-12 pl-12 pr-4 bg-black border-2 border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-[#ffd17a] transition-colors duration-200 font-mono tracking-wider uppercase"
                  />
                </div>
                                  <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />

                <button className="flex items-center justify-center gap-2 h-12 px-6 border-2 border-zinc-800 text-zinc-400 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 uppercase tracking-wider">
                  <FilterIcon />
                  <span className="hidden sm:inline">{t('filter')}</span>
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
                  <span className="hidden sm:inline">{t("new-blog")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blogs Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {viewMode === "grid" ? (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {paginatedBlogs.map((blog) => (
              <div key={blog.id} className="group">
                <div className="bg-zinc-900 border-2 border-zinc-800 hover:border-[#ffd17a] transition-all duration-300">
                  {/* Image */}
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={(blog.images && blog.images[0]) || "/placeholder.jpg"}
                      alt={blog.eng_title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-base font-light text-[#ffd17a] mb-2 uppercase tracking-wider">
  {currentLang === "ar" ? blog.arb_title : blog.eng_title}
                    </h3>
                    <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
  {currentLang === "ar" ? blog.arb_description : blog.eng_description}
                    </p>

                    {/* Category */}
                    <div className="flex gap-2 mb-4">
                      <span className="inline-block px-3 py-1 bg-[#ffd17a]/10 border border-[#ffd17a]/30 text-[#ffd17a] text-xs font-medium uppercase tracking-wider">
  {currentLang === "ar" ? blog.category_arb : blog.category_eng}
                      </span>
                    </div>

                    {/* Meta */}
                    <div className="flex items-center justify-between text-xs text-zinc-500 mb-4 uppercase tracking-wider">
                      <span>{new Date(blog.created_at).toLocaleDateString()}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(blog)}
                        className="h-10 px-4 border border-zinc-700 text-zinc-400 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 flex items-center justify-center"
                      >
                        <EditIcon />
                      </button>
                      <button
                        onClick={() => handleDelete(blog.id)}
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
            {paginatedBlogs.map((blog) => (
              <div key={blog.id} className="bg-zinc-900 border-2 border-zinc-800 hover:border-[#ffd17a] transition-colors duration-300">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Image */}
                    <div className="lg:w-64 h-40 lg:h-32 overflow-hidden">
                    <img
                      src={(blog.images && blog.images[0]) || "/placeholder.jpg"}
                      alt={blog.eng_title}
                      className="w-full h-full object-cover"
                    />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-2xl font-light text-[#ffd17a] mb-2 uppercase tracking-wider">
  {currentLang === "ar" ? blog.arb_title : blog.eng_title}
                          </h3>
                          <p className="text-zinc-400 mb-4 line-clamp-2">
  {currentLang === "ar" ? blog.arb_description : blog.eng_description}
                          </p>

                          {/* Category */}
                          <div className="flex gap-2 mb-4">
                            <span className="inline-block px-3 py-1 bg-[#ffd17a]/10 border border-[#ffd17a]/30 text-[#ffd17a] text-xs font-medium uppercase tracking-wider">
  {currentLang === "ar" ? blog.category_arb : blog.category_eng}
                            </span>
                          </div>
                        </div>

                        {/* Meta and Actions */}
                        <div className="flex flex-col items-end gap-4">
                          <span className="text-xs text-zinc-500 uppercase tracking-wider">
                            {new Date(blog.created_at).toLocaleDateString()}
                          </span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(blog)}
                              className="h-10 px-4 border border-zinc-700 text-zinc-400 hover:border-[#ffd17a] hover:text-[#ffd17a] transition-colors duration-200 flex items-center justify-center"
                            >
                              <EditIcon />
                            </button>
                            <button
                              onClick={() => handleDelete(blog.id)}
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
        {filteredBlogs.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 border-4 border-zinc-800 flex items-center justify-center">
              <SearchIcon className="w-8 h-8 text-zinc-600" />
            </div>
            <h3 className="text-xl text-zinc-500 mb-2 uppercase tracking-wider">No Blogs Found</h3>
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
      {showEditModal && currentBlog && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 transition-opacity duration-200 ${
            isModalClosing ? "opacity-0" : "opacity-100"
          }`}
        >
          <div
            className={`bg-zinc-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto border-2 border-[#ffd17a] transition-all duration-200 ${
              isModalClosing ? "scale-95" : "scale-100"
            }`}
          >
            {/* Header */}
            <div className="border-b-2 border-zinc-800 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-light text-[#ffd17a] uppercase tracking-wider">Edit Blog</h2>
              <button
                onClick={() => closeModal(setShowEditModal)}
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleEditSubmit} className="p-6 space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">English Title</label>
                  <input
                    name="eng_title"
                    value={editFormData.eng_title}
                    onChange={(e) => setEditFormData({ ...editFormData, eng_title: e.target.value })}
                    className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                    required
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Arabic Title</label>
                  <input
                    name="arabic_title"
                    value={editFormData.arb_title}
                    onChange={(e) => setEditFormData({ ...editFormData, arb_title: e.target.value })}
                    className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                    dir="rtl"
                    required
                  />
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">English Category</label>
                  <input
                    name="category_eng"
                    value={editFormData.category_eng}
                    onChange={(e) => setEditFormData({ ...editFormData, category_eng: e.target.value })}
                    className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                    required
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Arabic Category</label>
                  <input
                    name="category_arb"
                    value={editFormData.category_arb}
                    onChange={(e) => setEditFormData({ ...editFormData, category_arb: e.target.value })}
                    className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                    dir="rtl"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">English Description</label>
                <textarea
                  name="eng_description"
                  value={editFormData.eng_description}
                  onChange={(e) => setEditFormData({ ...editFormData, eng_description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                  required
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Arabic Description</label>
                <textarea
                  name="arabic_description"
                  value={editFormData.arb_description}
                  onChange={(e) => setEditFormData({ ...editFormData, arb_description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                  dir="rtl"
                  required
                />
              </div>

              {editFormData.currentImages && editFormData.currentImages.length > 0 && (
                <div>
                  <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Current Images</label>
                  <div className="flex gap-4 flex-wrap">
                    {editFormData.currentImages.map((imageUrl, index) => (
                      <img key={index} src={imageUrl} alt={`Current ${index + 1}`} className="w-32 h-32 object-cover border-2 border-zinc-800" />
                    ))}
                  </div>
                </div>
              )}

              {/* New images to upload */}
              <SelectedImagesPreview
                images={editFormData.imageFiles}
                onRemove={(index) => {
                  const newFiles = editFormData.imageFiles.filter((_, i) => i !== index);
                  setEditFormData({ ...editFormData, imageFiles: newFiles });
                }}
              />

              {/* Sections for editing structured content */}
              {editFormData.content.map((section, i) => (
                <div key={i} className="border-t border-zinc-800 pt-4 mt-4">
                  <h4 className="text-[#ffd17a] font-medium mb-2">Section {i + 1}</h4>

                  {/* Headings */}
                  <div className="grid lg:grid-cols-2 gap-4 mb-4">
                    <input
                      placeholder="English Heading"
                      value={section.headingEng}
                      onChange={(e) => updateEditHeading(i, "headingEng", e.target.value)}
                      className="w-full px-4 py-2 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                    />
                    <input
                      placeholder="Arabic Heading"
                      dir="rtl"
                      value={section.headingArb}
                      onChange={(e) => updateEditHeading(i, "headingArb", e.target.value)}
                      className="w-full px-4 py-2 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                    />
                  </div>

                  {/* Paragraphs */}
                  {section.paragraphsEng.map((para, pIndex) => (
                    <div key={pIndex} className="grid lg:grid-cols-2 gap-4 mb-2">
                      <textarea
                        placeholder="English Paragraph"
                        value={section.paragraphsEng[pIndex]}
                        onChange={(e) => updateEditParagraph(i, pIndex, "paragraphsEng", e.target.value)}
                        className="w-full px-4 py-2 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                        rows={2}
                      />
                      <textarea
                        placeholder="Arabic Paragraph"
                        dir="rtl"
                        value={section.paragraphsArb[pIndex]}
                        onChange={(e) => updateEditParagraph(i, pIndex, "paragraphsArb", e.target.value)}
                        className="w-full px-4 py-2 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
                        rows={2}
                      />
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => addEditParagraph(i)}
                    className="text-sm text-[#ffd17a] mt-2"
                  >
                    + Add Paragraph
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={addEditSection}
                className="mt-4 text-[#ffd17a] font-medium"
              >
                + Add Section
              </button>

              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Add Images</label>
                <input
                  type="file"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files);
                    if (files.length > 0) {
                      setEditFormData(prev => ({ ...prev, imageFiles: [...prev.imageFiles, ...files] }));
                      e.target.value = ''; // Clear input after selection
                    }
                  }}
                  className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200 file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-[#ffd17a]/20 file:text-[#ffd17a] hover:file:bg-[#ffd17a]/30"
                />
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
  <div
    className={`fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 transition-opacity duration-200 ${
      isModalClosing ? "opacity-0" : "opacity-100"
    }`}
  >
    <div
      className={`bg-zinc-900 w-full max-w-5xl max-h-[90vh] overflow-y-auto border-2 border-[#ffd17a] transition-all duration-200 ${
        isModalClosing ? "scale-95" : "scale-100"
      }`}
    >
      {/* Header */}
      <div className="border-b-2 border-zinc-800 p-6 flex items-center justify-between">
        <h2 className="text-2xl font-light text-[#ffd17a] uppercase tracking-wider">Add New Blog</h2>
        <button
          onClick={() => closeModal(setShowAddModal)}
          className="text-zinc-400 hover:text-white transition-colors"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleAddSubmit} className="p-6 space-y-6">
        {/* Titles */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">English Title</label>
            <input
              onChange={(e) => handleAddFileChange(e, "eng_title")}
              placeholder="Enter English title"
              className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
              required
            />
          </div>
          <div>
            <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Arabic Title</label>
            <input
              onChange={(e) => handleAddFileChange(e, "arb_title")}
              placeholder="أدخل العنوان العربي"
              dir="rtl"
              className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
              required
            />
          </div>
        </div>

        {/* Categories */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">English Category</label>
            <input
              onChange={(e) => handleAddFileChange(e, "category_eng")}
              placeholder="Enter English category"
              className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
              required
            />
          </div>
          <div>
            <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Arabic Category</label>
            <input
              onChange={(e) => handleAddFileChange(e, "category_arb")}
              placeholder="أدخل الفئة العربية"
              dir="rtl"
              className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
              required
            />
          </div>
        </div>

        {/* Descriptions */}
        <div>
          <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">English Description</label>
          <textarea
            onChange={(e) => handleAddFileChange(e, "eng_description")}
            placeholder="Enter English description"
            rows={4}
            className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
            required
          />
        </div>

        <div>
          <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Arabic Description</label>
          <textarea
            onChange={(e) => handleAddFileChange(e, "arb_description")}
            placeholder="أدخل الوصف العربي"
            rows={4}
            dir="rtl"
            className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200"
            required
          />
        </div>

        {/* Sections */}
        {addFormData.content.map((section, i) => (
          <div key={i} className="border-t border-zinc-800 pt-4 mt-4">
            <h4 className="text-[#ffd17a] font-medium mb-2">Section {i + 1}</h4>

            {/* Headings */}
            <div className="grid lg:grid-cols-2 gap-4 mb-4">
              <input
                placeholder="English Heading"
                value={section.headingEng}
                onChange={(e) => updateHeading(i, "headingEng", e.target.value)}
                className="w-full px-4 py-2 bg-black border-2 border-zinc-800 text-white"
              />
              <input
                placeholder="Arabic Heading"
                dir="rtl"
                value={section.headingArb}
                onChange={(e) => updateHeading(i, "headingArb", e.target.value)}
                className="w-full px-4 py-2 bg-black border-2 border-zinc-800 text-white"
              />
            </div>

            {/* Paragraphs */}
            {section.paragraphsEng.map((para, pIndex) => (
              <div key={pIndex} className="grid lg:grid-cols-2 gap-4 mb-2">
                <textarea
                  placeholder="English Paragraph"
                  value={section.paragraphsEng[pIndex]}
                  onChange={(e) => updateParagraph(i, pIndex, "paragraphsEng", e.target.value)}
                  className="w-full px-4 py-2 bg-black border-2 border-zinc-800 text-white"
                  rows={2}
                />
                <textarea
                  placeholder="Arabic Paragraph"
                  dir="rtl"
                  value={section.paragraphsArb[pIndex]}
                  onChange={(e) => updateParagraph(i, pIndex, "paragraphsArb", e.target.value)}
                  className="w-full px-4 py-2 bg-black border-2 border-zinc-800 text-white"
                  rows={2}
                />
              </div>
            ))}

                  <button
                    type="button"
                    onClick={() => {
                      const newSections = [...addFormData.content];
                      newSections[i] = {
                        ...newSections[i],
                        paragraphsEng: [...newSections[i].paragraphsEng, ""],
                        paragraphsArb: [...newSections[i].paragraphsArb, ""],
                      };
                      setAddFormData({ ...addFormData, content: newSections });
                    }}
                    className="text-sm text-[#ffd17a] mt-2"
                  >
                    + Add Paragraph
                  </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            setAddFormData({
              ...addFormData,
              content: [
                ...addFormData.content,
                { headingEng: "", headingArb: "", paragraphsEng: [""], paragraphsArb: [""] },
              ],
            })
          }
          className="mt-4 text-[#ffd17a] font-medium"
        >
          + Add Section
        </button>

        {/* Images */}
        <SelectedImagesPreview
          images={addFormData.images}
          onRemove={(index) => {
            const newImages = addFormData.images.filter((_, i) => i !== index);
            setAddFormData({ ...addFormData, images: newImages });
          }}
        />

        <div>
          <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">Add Images</label>
          <input
            type="file"
            multiple
            onChange={(e) => {
              const files = Array.from(e.target.files);
              if (files.length > 0) {
                setAddFormData(prev => ({ ...prev, images: [...prev.images, ...files] }));
                e.target.value = ''; // Clear input after selection
              }
            }}
            className="w-full px-4 py-3 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a] transition-colors duration-200 file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-[#ffd17a]/20 file:text-[#ffd17a] hover:file:bg-[#ffd17a]/30"
          />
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
            Add Blog
          </button>
        </div>
      </form>
    </div>
  </div>
)}

    </div>
  );
}
