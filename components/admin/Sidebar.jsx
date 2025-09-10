"use client";
import React from "react";
import { FiHome, FiUsers, FiSettings, FiX, FiChevronLeft, FiChevronRight, FiMenu } from "react-icons/fi";
import Link from "next/link";

export default function Sidebar({ isSidebarOpen, isMobile, toggleSidebar }) {
  const menuItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: <FiHome />, count: 5 },
    { name: "Blogs", href: "/admin/blogs", icon: <FiUsers />, count: 12 },
    { name: "Projects", href: "/admin/projects", icon: <FiSettings /> },
  ];

  return (
    <>
      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 h-screen transition-all duration-300 ease-in-out border-r border-white/10 z-50 ${
          isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'
        } ${isMobile ? 'md:hidden' : 'md:translate-x-0'}`}
        style={{
          backgroundColor: "#111",
        }}
      >
        {/* Desktop Header */}
        <div className={`flex items-center justify-between p-6 border-b border-white/10`}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold">A</span>
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Admin
              </h2>
              <p className="text-xs text-gray-400">CreativeMark</p>
            </div>
          </div>
         
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item, index) => (
            <Link
              href={item.href}
              key={item.name}
              className="group relative flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-200 hover:bg-white/10 hover:scale-105 hover:shadow-lg"
              onClick={() => {
                if (isMobile) toggleSidebar();
              }}
            >
              <div className="relative p-2 bg-white/5 rounded-lg group-hover:bg-blue-500/20 transition-colors duration-200">
                <span className="text-lg text-gray-300 group-hover:text-blue-400 transition-colors duration-200">
                  {item.icon}
                </span>
              </div>
              <div className="flex-1 flex items-center justify-between">
                <span className="font-medium text-gray-200 group-hover:text-white transition-colors duration-200">
                  {item.name}
                </span>
                {item.count && (
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full font-semibold border border-blue-500/30">
                    {item.count}
                  </span>
                )}
              </div>
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-600 rounded-r-full scale-y-0 group-hover:scale-y-100 transition-transform duration-200 origin-center"></div>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}