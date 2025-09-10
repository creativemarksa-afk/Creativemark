"use client";

import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";

// Icons (Clock, Plus, Edit, Trash, Search, Dashboard)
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

const DashboardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="7" height="9" x="3" y="3" />
    <rect width="7" height="5" x="14" y="3" />
    <rect width="7" height="9" x="14" y="12" />
    <rect width="7" height="5" x="3" y="16" />
  </svg>
);

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentProject, setCurrentProject] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalClosing, setIsModalClosing] = useState(false);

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







  const [addFormData, setAddFormData] = useState({
    engTitle: "",
    arbTitle: "",
    engDescription: "",
    arbDescription: "",
    mainImage: null, // Change from string to null
    gallery: [null, null, null, null], // Change from string array to null array
  });
  
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const projectsPerPage = 8;

  // Placeholder function for file upload (You must implement this)
  const uploadFileToSupabase = async (file) => {
    if (!file) return null;
    // Replace with your actual Supabase file upload logic
    // This function should upload the file and return its public URL
    const fakeUrl = `https://your-supabase-url.com/storage/v1/object/public/projects/${file.name}`;
    console.log(`Uploading file: ${file.name}`);
    return fakeUrl;
  };

  const closeModal = (modalSetter) => {
    setIsModalClosing(true);
    setTimeout(() => {
      modalSetter(false);
      setIsModalClosing(false);
    }, 300); // Match this to your transition duration
  };

  // Fetch Projects
  const fetchProjects = async (page) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/projects?page=${page}&limit=${projectsPerPage}`);
      if (!res.ok) throw new Error("Failed to fetch projects");
      const { data } = await res.json();
      setProjects(data || []);
      setTotalPages(Math.ceil((data?.length || 0) / projectsPerPage));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete Project
  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This project will be permanently deleted!",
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
          const res = await fetch("/api/projects", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
          });
          if (!res.ok) throw new Error("Failed to delete project");
          setProjects(projects.filter((p) => p.id !== id));
          Swal.fire({ title: "Deleted!", text: "Project deleted.", icon: "success", background: "#2a2a2a", color: "#fff" });
        } catch (err) {
          Swal.fire({ title: "Error!", text: err.message, icon: "error", background: "#2a2a2a", color: "#fff" });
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


// Handle file changes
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




const handleEditSubmit = async (e) => {
  e.preventDefault();
  try {
    const formData = new FormData();
    formData.append("engTitle", editFormData.engTitle);
    formData.append("arbTitle", editFormData.arbTitle);
    formData.append("engDescription", editFormData.engDescription);
    formData.append("arbDescription", editFormData.arbDescription);
    formData.append("id", currentProject.id);

    if (editFormData.mainImage) formData.append("mainImage", editFormData.mainImage);
    editFormData.gallery.forEach((file) => file && formData.append("gallery", file));

    const res = await fetch("/api/projects", {
      method: "PATCH", // or PATCH if your backend supports it
      body: formData,
    });

    if (!res.ok) throw new Error("Failed to update project");
    const { data } = await res.json();
    setProjects(projects.map((p) => (p.id === data[0].id ? data[0] : p)));
    closeModal(setShowEditModal);
    setCurrentProject(null);
    Swal.fire({ title: "Success!", text: "Project updated.", icon: "success", background: "#2a2a2a", color: "#fff" });
  } catch (err) {
    Swal.fire({ title: "Error!", text: err.message, icon: "error", background: "#2a2a2a", color: "#fff" });
  }
};


  // Add Project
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

  // --- Add Project Submit ---
const handleAddSubmit = async (e) => {
  e.preventDefault();
  try {
    const formData = new FormData();
    formData.append("engTitle", addFormData.engTitle);
    formData.append("arbTitle", addFormData.arbTitle);
    formData.append("engDescription", addFormData.engDescription);
    formData.append("arbDescription", addFormData.arbDescription);

    if (addFormData.mainImage) formData.append("mainImage", addFormData.mainImage);

    addFormData.gallery.forEach((file, i) => {
      if (file) formData.append("gallery", file);
    });

    const res = await fetch("/api/projects", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Failed to add project");
    const { data } = await res.json();

    setProjects([data[0], ...projects]);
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
      title: "Success!",
      text: "Project added successfully.",
      icon: "success",
      background: "#2a2a2a",
      color: "#fff",
    });
  } catch (err) {
    Swal.fire({
      title: "Error!",
      text: err.message,
      icon: "error",
      background: "#2a2a2a",
      color: "#fff",
    });
  }
};


  useEffect(() => {
    fetchProjects(currentPage);
  }, [currentPage]);

  const filteredProjects = projects.filter(
    (p) =>
      p.engTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.arbTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#1a1a1a] text-white min-h-screen">
      {/* Header */}
      <div className="bg-[#2a2a2a] border-b border-[#ffd17a]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#ffd17a]">Projects Management</h1>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <div className="relative w-full sm:w-auto">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#ffd17a] transition-all duration-300 rounded-lg"
              />
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center justify-center space-x-2 px-4 py-2 bg-[#ffd17a] text-black font-semibold hover:bg-[#ffd17a]/90 transition-colors duration-300 w-full sm:w-auto rounded-lg shadow-md"
            >
              <PlusIcon />
              <span>New Project</span>
            </button>
          </div>
        </div>
      </div>
      ---
      {/* Projects Grid/Table */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-[#1a1a1a]">
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full bg-[#2a2a2a] border border-[#ffd17a]/10 rounded-lg overflow-hidden">
            <thead className="bg-[#333333]/50">
              <tr>
                <th className="px-6 py-4 text-left text-gray-300 uppercase">Title</th>
                <th className="px-6 py-4 text-left text-gray-300 uppercase">Main Image</th>
                <th className="px-6 py-4 text-left text-gray-300 uppercase">Gallery</th>
                <th className="px-6 py-4 text-left text-gray-300 uppercase">Created</th>
                <th className="px-6 py-4 text-center text-gray-300 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((p, index) => (
                <tr key={p.id} className={`border-b border-[#ffd17a]/5 ${index % 2 === 0 ? "bg-[#2a2a2a]" : "bg-[#2a2a2a]/50"} hover:bg-[#333333] transition-colors duration-200`}>
                  <td className="px-6 py-4">{p.engTitle}</td>
                  <td className="px-6 py-4">
                    <img src={p.mainImage} alt="Main" className="w-16 h-16 object-cover rounded-md shadow-md" />
                  </td>
                  <td className="px-6 py-4 flex space-x-2">
                    {p.gallery?.map((img, i) => (
                      <img key={i} src={img} alt={`Gallery ${i}`} className="w-12 h-12 object-cover rounded-md shadow-sm" />
                    ))}
                  </td>
                  <td className="px-6 py-4">{new Date(p.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4 flex justify-center space-x-2">
                    <button onClick={() => handleEdit(p)} className="p-2 bg-[#ffd17a]/10 text-[#ffd17a] hover:bg-[#ffd17a] hover:text-black rounded-lg transition-colors duration-200">
                      <EditIcon />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="p-2 bg-red-400/10 text-red-400 hover:bg-red-400 hover:text-white rounded-lg transition-colors duration-200">
                      <TrashIcon />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View (Card Layout) */}
        <div className="grid md:hidden grid-cols-1 gap-4">
          {filteredProjects.map((p, index) => (
            <div key={p.id} className="bg-[#2a2a2a] p-4 rounded-lg shadow-lg border border-[#ffd17a]/10">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-[#ffd17a]">{p.engTitle}</h3>
                <span className="text-sm text-gray-400">{new Date(p.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex space-x-2 mb-4">
                <img src={p.mainImage} alt="Main" className="w-20 h-20 object-cover rounded-md shadow-md" />
                <div className="flex flex-wrap gap-2">
                  {p.gallery?.map((img, i) => (
                    <img key={i} src={img} alt={`Gallery ${i}`} className="w-16 h-16 object-cover rounded-md shadow-sm" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-300 mb-4">{p.engDescription}</p>
              <div className="flex justify-end space-x-2">
                <button onClick={() => handleEdit(p)} className="p-2 bg-[#ffd17a]/10 text-[#ffd17a] hover:bg-[#ffd17a] hover:text-black rounded-lg transition-colors duration-200">
                  <EditIcon />
                </button>
                <button onClick={() => handleDelete(p.id)} className="p-2 bg-red-400/10 text-red-400 hover:bg-red-400 hover:text-white rounded-lg transition-colors duration-200">
                  <TrashIcon />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      ---
      {/* Edit Modal */}
     {/* Edit Modal */}
{showEditModal && currentProject && (
  <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 transition-opacity duration-300 ${isModalClosing ? 'opacity-0' : 'opacity-100'}`}>
    <div className={`bg-[#2a2a2a] w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#ffd17a]/20 p-6 rounded-xl shadow-2xl transition-all duration-300 ${isModalClosing ? 'scale-95' : 'scale-100'}`}>
      <h2 className="text-2xl font-bold text-[#ffd17a] mb-4">Edit Project</h2>
      <form onSubmit={handleEditSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            name="engTitle"
            value={editFormData.engTitle}
            onChange={(e) => setEditFormData({ ...editFormData, engTitle: e.target.value })}
            placeholder="English Title"
            className="px-3 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ffd17a]"
          />
          <input
            name="arbTitle"
            value={editFormData.arbTitle}
            onChange={(e) => setEditFormData({ ...editFormData, arbTitle: e.target.value })}
            placeholder="Arabic Title"
            className="px-3 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ffd17a]"
          />
        </div>

        <textarea
          name="engDescription"
          value={editFormData.engDescription}
          onChange={(e) => setEditFormData({ ...editFormData, engDescription: e.target.value })}
          rows={4}
          placeholder="English Description"
          className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ffd17a]"
        />
        <textarea
          name="arbDescription"
          value={editFormData.arbDescription}
          onChange={(e) => setEditFormData({ ...editFormData, arbDescription: e.target.value })}
          rows={4}
          placeholder="Arabic Description"
          className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ffd17a]"
        />

        {/* Existing Main Image */}
        {editFormData.mainImageUrl && (
          <img src={editFormData.mainImageUrl} alt="Current Main" className="w-32 h-32 object-cover rounded mb-2" />
        )}
        <label className="block text-gray-400">Main Image</label>
        <input
          type="file"
          onChange={(e) => handleEditFileChange(e, "mainImage")}
          className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#ffd17a]/20 file:text-[#ffd17a] hover:file:bg-[#ffd17a]/30"
        />

        {/* Existing Gallery */}
        <div className="flex gap-2 mb-2">
          {editFormData.galleryUrls.map((url, i) => url && (
            <img key={i} src={url} alt={`Gallery ${i}`} className="w-20 h-20 object-cover rounded" />
          ))}
        </div>

        <div className="grid md:grid-cols-4 gap-2">
          {editFormData.galleryFiles.map((file, i) => (
            <div key={i}>
              <label className="block text-gray-400 text-sm mb-1">Gallery Image {i + 1}</label>
              <input
                type="file"
                onChange={(e) => handleEditFileChange(e, "gallery", i)}
                className="w-full px-2 py-1 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#ffd17a]/20 file:text-[#ffd17a] hover:file:bg-[#ffd17a]/30"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end space-x-2 mt-4">
          <button type="button" onClick={() => closeModal(setShowEditModal)} className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white transition-colors duration-200">
            Cancel
          </button>
          <button type="submit" className="px-4 py-2 bg-[#ffd17a] text-black rounded-lg hover:bg-[#ffd17a]/90 transition-colors duration-200">
            Save
          </button>
        </div>
      </form>
    </div>
  </div>
)}

      ---
      {/* Add Modal */}
      {showAddModal && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 transition-opacity duration-300 ${isModalClosing ? 'opacity-0' : 'opacity-100'}`}>
          <div className={`bg-[#2a2a2a] w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#ffd17a]/20 p-6 rounded-xl shadow-2xl transition-all duration-300 ${isModalClosing ? 'scale-95' : 'scale-100'}`}>
            <h2 className="text-2xl font-bold text-[#ffd17a] mb-4">Add New Project</h2>
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input name="engTitle" value={addFormData.engTitle} onChange={(e) => handleAddFileChange(e, "engTitle")} placeholder="English Title" className="px-3 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ffd17a]" />
                <input name="arbTitle" value={addFormData.arbTitle} onChange={(e) => handleAddFileChange(e, "arbTitle")} placeholder="Arabic Title" className="px-3 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ffd17a]" />
              </div>
              <textarea name="engDescription" value={addFormData.engDescription} onChange={(e) => handleAddFileChange(e, "engDescription")} rows={4} placeholder="English Description" className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ffd17a]" />
              <textarea name="arbDescription" value={addFormData.arbDescription} onChange={(e) => handleAddFileChange(e, "arbDescription")} rows={4} placeholder="Arabic Description" className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ffd17a]" />
              <label className="block text-gray-400">Main Image</label>
              <input type="file" onChange={(e) => handleAddFileChange(e, "mainImage")} className="w-full px-3 py-2 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#ffd17a]/20 file:text-[#ffd17a] hover:file:bg-[#ffd17a]/30" />
              <div className="grid md:grid-cols-4 gap-2">
                {addFormData.gallery.map((file, i) => (
                  <div key={i}>
                    <label className="block text-gray-400 text-sm mb-1">Gallery Image {i + 1}</label>
                    <input type="file" onChange={(e) => handleAddFileChange(e, "gallery", i)} className="w-full px-2 py-1 bg-[#1a1a1a] border border-[#ffd17a]/20 text-white rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#ffd17a]/20 file:text-[#ffd17a] hover:file:bg-[#ffd17a]/30" />
                  </div>
                ))}
              </div>
              <div className="flex justify-end space-x-2 mt-4">
                <button type="button" onClick={() => closeModal(setShowAddModal)} className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white transition-colors duration-200">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-[#ffd17a] text-black rounded-lg hover:bg-[#ffd17a]/90 transition-colors duration-200">Add Project</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}