"use client";

import React, { useState } from 'react';

// Inline SVG for the back arrow icon
const BackArrowIcon = () => (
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
    className="lucide lucide-arrow-left"
  >
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </svg>
);

// Inline SVG for the save icon
const SaveIcon = () => (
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
    className="lucide lucide-save"
  >
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </svg>
);

// Inline SVG for the loader icon
const LoaderIcon = () => (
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
    className="lucide lucide-loader-2 animate-spin"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

const AddBlogPage = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    eng_title: '',
    arb_title: '',
    eng_description: '',
    arb_description: '',
    category_eng: '',
    category_arb: '',
    image: null,
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files) {
      console.log("Image file selected:", files[0].name);
      setFormData((prevData) => ({ ...prevData, [name]: files[0] }));
    } else {
      setFormData((prevData) => ({ ...prevData, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const data = new FormData();
    data.append("engTitle", formData.eng_title);
    data.append("arabicTitle", formData.arb_title);
    data.append("engDesc", formData.eng_description);
    data.append("arabicDesc", formData.arb_description);
    data.append("engCat", formData.category_eng);
    data.append("arbCat", formData.category_arb);
    if (formData.image) {
      data.append("image", formData.image);
    }

    console.log("Sending FormData...");
    for (let [key, value] of data.entries()) {
      console.log(`${key}: ${value}`);
    }

    try {
      const response = await fetch('/api/blogs', {
        method: 'POST',
        body: data,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to add blog post.');
      }

      const result = await response.json();
      console.log('Blog post added successfully:', result);

      setMessage({ type: 'success', text: 'Blog post added successfully!' });

      setFormData({
        eng_title: '',
        arb_title: '',
        eng_description: '',
        arb_description: '',
        category_eng: '',
        category_arb: '',
        image: null,
      });

    } catch (error) {
      console.error('Error adding blog:', error.message);
      setMessage({ type: 'error', text: error.message || 'An unexpected error occurred.' });
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    // This is a simple redirection. In a real Next.js app, you would use `router.push('/blogs')`.
    window.location.href = '/blogs';
  };

  return (
    <div className="py-20 px-6 min-h-screen">
      <div className="w-full max-w-7xl mx-auto">

        {/* Header Section */}
        <div className="text-center mb-12 relative">
          <button
            onClick={handleBack}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full text-white hover:bg-white/10 transition-colors"
          >
            <BackArrowIcon />
          </button>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-1 bg-[#ffd17a]" />
            <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">
              Content Management
            </span>
            <div className="w-16 h-1 bg-[#ffd17a]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight text-[#ffd17a]">
            Add New Blog Post
          </h1>
        </div>

        {/* Form Section */}
        <div className="p-8 lg:p-12 bg-[#2a2a2a] border border-[#ffd17a] shadow-xl rounded-lg">
          {message.text && (
            <div
              className={`p-4 rounded-md mb-6 text-center ${message.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}
            >
              {message.text}
            </div>
          )}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
            {/* Left Column - Main Content */}
            <div className="space-y-6">
              <div>
                <label htmlFor="eng_title" className="block text-gray-400 mb-2">Blog Title (English)</label>
                <input
                  type="text"
                  id="eng_title"
                  name="eng_title"
                  value={formData.eng_title}
                  onChange={handleChange}
                  placeholder="Enter a compelling title"
                  required
                  className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="arb_title" className="block text-gray-400 mb-2">Blog Title (Arabic)</label>
                <input
                  type="text"
                  id="arb_title"
                  name="arb_title"
                  value={formData.arb_title}
                  onChange={handleChange}
                  placeholder="أدخل عنوانًا جذابًا"
                  required
                  className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors text-right"
                />
              </div>
              <div>
                <label htmlFor="eng_description" className="block text-gray-400 mb-2">Blog Description (English)</label>
                <textarea
                  id="eng_description"
                  name="eng_description"
                  value={formData.eng_description}
                  onChange={handleChange}
                  placeholder="Start writing your amazing blog content here..."
                  rows="8"
                  required
                  className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors resize-none"
                ></textarea>
              </div>
              <div>
                <label htmlFor="arb_description" className="block text-gray-400 mb-2">Blog Description (Arabic)</label>
                <textarea
                  id="arb_description"
                  name="arb_description"
                  value={formData.arb_description}
                  onChange={handleChange}
                  placeholder="ابدأ بكتابة محتوى مدونتك الرائع هنا..."
                  rows="8"
                  required
                  className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors resize-none text-right"
                ></textarea>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="space-y-6">
              <div>
                <label htmlFor="category_eng" className="block text-gray-400 mb-2">Category (English)</label>
                <input
                  type="text"
                  id="category_eng"
                  name="category_eng"
                  value={formData.category_eng}
                  onChange={handleChange}
                  placeholder="e.g., Technology"
                  required
                  className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="category_arb" className="block text-gray-400 mb-2">Category (Arabic)</label>
                <input
                  type="text"
                  id="category_arb"
                  name="category_arb"
                  value={formData.category_arb}
                  onChange={handleChange}
                  placeholder="على سبيل المثال، التكنولوجيا"
                  requiraaed
                  className="w-full p-4 bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-[#ffd17a] transition-colors text-right"
                />
              </div>
              <div>
                <label htmlFor="image" className="block text-gray-400 mb-2">Image File</label>
                <input
                  type="file"
                  id="image"
                  name="image"
                  onChange={handleChange}
                  required
                  className="w-full p-4 bg-transparent text-white border-b border-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#ffd17a] file:text-[#2a2a2a] hover:file:bg-[#ffb347] transition-colors cursor-pointer"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end mt-8">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-8 py-4 bg-[#ffd17a] text-black font-semibold uppercase tracking-wider rounded-md transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <LoaderIcon />
                      Saving...
                    </>
                  ) : (
                    <>
                      <SaveIcon />
                      Add Blog
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddBlogPage;
