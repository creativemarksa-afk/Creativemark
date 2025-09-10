// src/components/BlogPage.jsx
"use client";

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Swal from "sweetalert2";

// Inline SVG for the clock icon
const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-clock"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

// Inline SVG for the plus icon
const PlusIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-plus"
  >
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

// Inline SVG for the edit icon
const EditIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucude-edit"
  >
    <path d="M17 3a2.85 2.85 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
    <path d="M15 5l4 4" />
  </svg>
);

// Inline SVG for the trash icon
const TrashIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-trash-2"
  >
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </svg>
);

// Search icon
const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

// Dashboard icon
const DashboardIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="7" height="9" x="3" y="3" />
    <rect width="7" height="5" x="14" y="3" />
    <rect width="7" height="9" x="14" y="12" />
    <rect width="7" height="5" x="3" y="16" />
  </svg>
);

export default function AllBlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentBlog, setCurrentBlog] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [editFormData, setEditFormData] = useState({
    eng_title: "",
    arabic_title: "",
    eng_description: "",
    arabic_description: "",
    category_eng: "",
    category_arb: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const blogsPerPage = 8;

  // Fetch Blogs
  const fetchBlogs = async (page) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/blogs?page=${page}&limit=${blogsPerPage}`, { method: "GET" });
      if (!response.ok) throw new Error("Failed to fetch blogs.");
      const { data, totalCount } = await response.json();
      setBlogs(data || []);
      setTotalPages(Math.ceil(totalCount / blogsPerPage));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete Blog with SweetAlert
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
      color: "#ffffff"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await fetch("/api/blogs", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
          });

          if (!response.ok) throw new Error("Failed to delete blog");

          setBlogs(blogs.filter((b) => b.id !== id));

          Swal.fire({
            title: "Deleted!",
            text: "Blog has been deleted.",
            icon: "success",
            background: "#2a2a2a",
            color: "#ffffff"
          });
        } catch (err) {
          Swal.fire({
            title: "Error!",
            text: err.message,
            icon: "error",
            background: "#2a2a2a",
            color: "#ffffff"
          });
        }
      }
    });
  };

  // Edit Blog
  const handleEdit = (blog) => {
    setCurrentBlog(blog);
    setEditFormData({
      eng_title: blog.eng_title,
      arabic_title: blog.arabic_title,
      eng_description: blog.eng_description,
      arabic_description: blog.arabic_description,
      category_eng: blog.category_eng,
      category_arb: blog.category_arb,
    });
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  // Save Edit Blog with SweetAlert
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("id", currentBlog.id);
      formData.append("engTitle", editFormData.eng_title);
      formData.append("arabicTitle", editFormData.arabic_title);
      formData.append("engDesc", editFormData.eng_description);
      formData.append("arabicDesc", editFormData.arabic_description);
      formData.append("engCat", editFormData.category_eng);
      formData.append("arbCat", editFormData.category_arb);

      const response = await fetch("/api/blogs", {
        method: "PATCH",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to update blog.");

      const updatedBlog = await response.json();

      setBlogs(
        blogs.map((b) =>
          b.id === updatedBlog.data[0].id ? updatedBlog.data[0] : b
        )
      );

      setShowEditModal(false);
      setCurrentBlog(null);

      Swal.fire({
        title: "Success!",
        text: "Blog updated successfully.",
        icon: "success",
        background: "#2a2a2a",
        color: "#ffffff"
      });
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: err.message,
        icon: "error",
        background: "#2a2a2a",
        color: "#ffffff"
      });
    }
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Filter blogs based on search
  const filteredBlogs = blogs.filter(blog =>
    blog.eng_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.category_eng.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    fetchBlogs(currentPage);
  }, [currentPage]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#1a1a1a]">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#ffd17a]/20 border-t-[#ffd17a] animate-spin"></div>
          <p className="text-xl text-[#ffd17a] font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#1a1a1a]">
        <div className="text-center">
          <p className="text-red-400 text-xl mb-4">Error: {error}</p>
          <button 
            onClick={() => fetchBlogs(currentPage)}
            className="px-6 py-3 bg-[#ffd17a] text-black font-semibold hover:bg-[#ffd17a]/90 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#1a1a1a] text-white min-h-screen">
      
      {/* Dashboard Header */}
      <div className="bg-[#2a2a2a] border-b border-[#ffd17a]/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-[#ffd17a]/10 border border-[#ffd17a]/30">
                <DashboardIcon />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-[#ffd17a] tracking-tight">Blog Management</h1>
                <p className="text-gray-400 text-sm mt-1">Manage your blog posts and content</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4 text-sm text-gray-400">
              <span>Dashboard</span>
              <span>/</span>
              <span className="text-[#ffd17a]">Blogs</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-[#2a2a2a] p-6 border border-[#ffd17a]/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Blogs</p>
                <p className="text-3xl font-bold text-[#ffd17a] mt-1">{blogs.length}</p>
              </div>
              <div className="w-12 h-12 bg-[#ffd17a]/10 flex items-center justify-center">
                <DashboardIcon />
              </div>
            </div>
          </div>
          
          <div className="bg-[#2a2a2a] p-6 border border-[#ffd17a]/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Categories</p>
                <p className="text-3xl font-bold text-[#ffd17a] mt-1">
                  {new Set(blogs.map(blog => blog.category_eng)).size}
                </p>
              </div>
              <div className="w-12 h-12 bg-[#ffd17a]/10 flex items-center justify-center">
                <DashboardIcon />
              </div>
            </div>
          </div>
          
          <div className="bg-[#2a2a2a] p-6 border border-[#ffd17a]/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">This Month</p>
                <p className="text-3xl font-bold text-[#ffd17a] mt-1">
                  {blogs.filter(blog => {
                    const blogDate = new Date(blog.created_at);
                    const currentDate = new Date();
                    return blogDate.getMonth() === currentDate.getMonth() && 
                           blogDate.getFullYear() === currentDate.getFullYear();
                  }).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-[#ffd17a]/10 flex items-center justify-center">
                <ClockIcon />
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <SearchIcon />
            </div>
            <input
              type="text"
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#2a2a2a] border border-[#ffd17a]/20 text-white placeholder-gray-400 focus:outline-none focus:border-[#ffd17a] transition-colors"
            />
          </div>
          <a
            href="/admin/addblog"
            className="px-8 py-3 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider transition-all hover:bg-[#ffd17a]/90 flex items-center gap-2 border-2 border-[#ffd17a]"
          >
            <PlusIcon /> New Blog Post
          </a>
        </div>

        {/* Blogs Table */}
        <div className="bg-[#2a2a2a] border border-[#ffd17a]/10 overflow-hidden">
          
          {/* Table Header */}
          <div className="bg-[#333333] border-b border-[#ffd17a]/10 px-6 py-4">
            <h2 className="text-xl font-bold text-[#ffd17a] uppercase tracking-wide">Blog Posts</h2>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-[#ffd17a]/10 bg-[#333333]/50">
                  <th className="px-6 py-4 text-left font-semibold text-gray-300 uppercase tracking-wider text-sm">Title</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-300 uppercase tracking-wider text-sm">Category</th>
                  <th className="px-6 py-4 text-left font-semibold text-gray-300 uppercase tracking-wider text-sm hidden sm:table-cell">Created</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-300 uppercase tracking-wider text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBlogs.map((blog, index) => (
                  <tr
                    key={blog.id}
                    className={`border-b border-[#ffd17a]/5 hover:bg-[#333333]/30 transition-colors duration-200 ${
                      index % 2 === 0 ? 'bg-[#2a2a2a]' : 'bg-[#2a2a2a]/50'
                    }`}
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-2 h-12 bg-[#ffd17a]"></div>
                        <div>
                          <div className="font-semibold text-white text-lg leading-tight mb-1">
                            {blog.eng_title}
                          </div>
                          <div className="text-gray-400 text-sm line-clamp-2">
                            {blog.eng_description.substring(0, 100)}...
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-block px-3 py-1 bg-[#ffd17a]/10 border border-[#ffd17a]/30 text-[#ffd17a] text-sm font-medium uppercase tracking-wider">
                        {blog.category_eng}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-gray-400 text-sm hidden sm:table-cell">
                      <div className="flex items-center space-x-2">
                        <ClockIcon />
                        <span>{new Date(blog.created_at).toLocaleDateString()}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-center space-x-3">
                        <button
                          onClick={() => handleEdit(blog)}
                          className="group p-3 bg-[#ffd17a]/10 border border-[#ffd17a]/30 text-[#ffd17a] hover:bg-[#ffd17a] hover:text-black transition-all duration-200"
                          title="Edit blog"
                        >
                          <EditIcon />
                        </button>
                        <button
                          onClick={() => handleDelete(blog.id)}
                          className="group p-3 bg-red-400/10 border border-red-400/30 text-red-400 hover:bg-red-400 hover:text-white transition-all duration-200"
                          title="Delete blog"
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredBlogs.length === 0 && !loading && (
            <div className="px-6 py-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#ffd17a]/10 flex items-center justify-center">
                <DashboardIcon />
              </div>
              <h3 className="text-xl font-semibold text-gray-300 mb-2">No blogs found</h3>
              <p className="text-gray-400 mb-6">
                {searchTerm ? 'No blogs match your search criteria.' : 'Get started by creating your first blog post.'}
              </p>
              {!searchTerm && (
                <a
                  href="/admin/addblog"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider hover:bg-[#ffd17a]/90 transition-colors"
                >
                  <PlusIcon /> Create Blog Post
                </a>
              )}
            </div>
          )}
        </div>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center items-center space-x-2">
            <button
              onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-[#2a2a2a] border border-[#ffd17a]/20 text-gray-400 hover:text-[#ffd17a] hover:border-[#ffd17a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => handlePageChange(i + 1)}
                className={`px-4 py-2 font-semibold transition-colors border ${
                  currentPage === i + 1
                    ? 'bg-[#ffd17a] text-black border-[#ffd17a]'
                    : 'bg-[#2a2a2a] text-gray-400 border-[#ffd17a]/20 hover:text-[#ffd17a] hover:border-[#ffd17a]'
                }`}
              >
                {i + 1}
              </button>
            ))}
            
            <button
              onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-[#2a2a2a] border border-[#ffd17a]/20 text-gray-400 hover:text-[#ffd17a] hover:border-[#ffd17a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {showEditModal && currentBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-[#2a2a2a] w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#ffd17a]/20">
            
            {/* Modal Header */}
            <div className="bg-[#333333] border-b border-[#ffd17a]/20 px-8 py-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-[#ffd17a] uppercase tracking-wider">Edit Blog Post</h3>
                <p className="text-gray-400 text-sm mt-1">Update blog information and content</p>
              </div>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-400 hover:text-white text-2xl font-bold leading-none"
              >
                ×
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <form onSubmit={handleEditSubmit} className="space-y-8">
                
                {/* Title Fields */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wider">
                      English Title
                    </label>
                    <input
                      type="text"
                      name="eng_title"
                      value={editFormData.eng_title}
                      onChange={handleEditChange}
                      className="w-full px-4 py-3 bg-[#1a1a1a] border-2 border-[#ffd17a]/20 text-white focus:outline-none focus:border-[#ffd17a] transition-colors"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wider text-right">
                      Arabic Title
                    </label>
                    <input
                      type="text"
                      name="arabic_title"
                      value={editFormData.arabic_title}
                      onChange={handleEditChange}
                      className="w-full px-4 py-3 bg-[#1a1a1a] border-2 border-[#ffd17a]/20 text-white focus:outline-none focus:border-[#ffd17a] transition-colors text-right"
                      required
                    />
                  </div>
                </div>

                {/* Category Fields */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wider">
                      English Category
                    </label>
                    <input
                      type="text"
                      name="category_eng"
                      value={editFormData.category_eng}
                      onChange={handleEditChange}
                      className="w-full px-4 py-3 bg-[#1a1a1a] border-2 border-[#ffd17a]/20 text-white focus:outline-none focus:border-[#ffd17a] transition-colors"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wider text-right">
                      Arabic Category
                    </label>
                    <input
                      type="text"
                      name="category_arb"
                      value={editFormData.category_arb}
                      onChange={handleEditChange}
                      className="w-full px-4 py-3 bg-[#1a1a1a] border-2 border-[#ffd17a]/20 text-white focus:outline-none focus:border-[#ffd17a] transition-colors text-right"
                      required
                    />
                  </div>
                </div>

                {/* Description Fields */}
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wider">
                      English Description
                    </label>
                    <textarea
                      name="eng_description"
                      value={editFormData.eng_description}
                      onChange={handleEditChange}
                      rows={6}
                      className="w-full px-4 py-3 bg-[#1a1a1a] border-2 border-[#ffd17a]/20 text-white focus:outline-none focus:border-[#ffd17a] transition-colors resize-none"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wider text-right">
                      Arabic Description
                    </label>
                    <textarea
                      name="arabic_description"
                      value={editFormData.arabic_description}
                      onChange={handleEditChange}
                      rows={6}
                      className="w-full px-4 py-3 bg-[#1a1a1a] border-2 border-[#ffd17a]/20 text-white focus:outline-none focus:border-[#ffd17a] transition-colors resize-none text-right"
                      required
                    />
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="flex justify-end space-x-4 pt-6 border-t border-[#ffd17a]/20">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="px-8 py-3 bg-[#1a1a1a] border border-gray-600 text-gray-300 font-semibold uppercase tracking-wider hover:bg-gray-700 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#ffd17a] text-black font-bold uppercase tracking-wider hover:bg-[#ffd17a]/90 transition-colors border-2 border-[#ffd17a]"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}