"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase/client";
import { FiMenu, FiUser, FiSearch, FiSettings, FiLogOut, FiChevronDown } from "react-icons/fi";

export default function Navbar({ toggleSidebar }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".dropdown-container")) {
        setShowNotifications(false);
        setShowUserMenu(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const formatTime = (date) =>
    date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Logout error:", error.message);
    } else {
      router.push("/login");
    }
  };

  return (
    <header
      style={{ backgroundColor: "#242021" }}
      className="sticky top-0 p-4 flex justify-between items-center shadow-2xl border-b border-white/10 backdrop-blur-sm z-50"
    >
      {/* Left Section */}
      <div className="flex items-center space-x-6">
        <button
          onClick={toggleSidebar}
          className="p-2 hover:bg-white/10 rounded-xl transition-colors duration-200"
        >
          <FiMenu className="text-xl" style={{ color: "#ffd17a" }} />
        </button>
        <div className="flex items-center space-x-4">
          <h1
            style={{ color: "#ffd17a" }}
            className="text-xl font-bold bg-gradient-to-r from-[#ffd17a] to-[#ffb347] bg-clip-text text-transparent"
          >
            Dashboard
          </h1>
          <div className="hidden md:flex items-center space-x-2 text-sm" style={{ color: "#ffd17a" }}>
            <span className="opacity-60">•</span>
            <span className="opacity-60">{formatTime(currentTime)}</span>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        <button className="lg:hidden p-2 hover:bg-white/10 rounded-xl transition-colors duration-200">
          <FiSearch className="text-xl" style={{ color: "#ffd17a" }} />
        </button>
        <div className="relative dropdown-container">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2 p-2 hover:bg-white/10 rounded-xl transition-all duration-200 hover:scale-105"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-[#ffd17a] to-[#ffb347] rounded-full flex items-center justify-center shadow-lg">
              <FiUser className="text-[#242021] text-sm" />
            </div>
            <span className="hidden sm:block font-medium" style={{ color: "#ffd17a" }}>
              Admin
            </span>
            <FiChevronDown
              className={`text-sm transition-transform duration-200 ${showUserMenu ? "rotate-180" : ""}`}
              style={{ color: "#ffd17a" }}
            />
          </button>

          {showUserMenu && (
            <div
              className="absolute right-0 mt-2 w-48 bg-[#242021] border border-white/20 rounded-xl shadow-2xl backdrop-blur-lg z-50"
              style={{ animation: "slideDown 0.3s ease-out forwards", transformOrigin: "top right" }}
            >
              <div className="p-4 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#ffd17a] to-[#ffb347] rounded-full flex items-center justify-center">
                    <FiUser className="text-[#242021]" />
                  </div>
                  <div>
                    <p className="font-medium" style={{ color: "#ffd17a" }}>Admin User</p>
                    <p className="text-xs opacity-60" style={{ color: "#ffd17a" }}>administrator</p>
                  </div>
                </div>
              </div>

              <div className="py-2">
                <button className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-white/10 transition-colors duration-200">
                  <FiSettings className="text-sm" style={{ color: "#ffd17a" }} />
                  <span style={{ color: "#ffd17a" }}>Settings</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-2 hover:bg-white/10 transition-colors duration-200"
                >
                  <FiLogOut className="text-sm" style={{ color: "#ffd17a" }} />
                  <span style={{ color: "#ffd17a" }}>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}