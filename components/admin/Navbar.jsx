// src/components/AdminNavbar.jsx
"use client";

import React, { useEffect, useState } from "react";
import { User } from "lucide-react";
import LogoutButton from "../ui/LogoutButton";
import { supabase } from "../../lib/supabase/client";

const Navbar = () => {
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    // Get current logged-in user
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) {
        setUserEmail(data.user.email);
      }
    });

    // Listen for login/logout changes
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        setUserEmail(session.user.email);
      } else {
        setUserEmail("");
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a1a1a] shadow-lg border-b border-[#ffd17a]/10 p-4 md:ml-64">
      <div className="flex items-center justify-between h-16 max-w-7xl mx-auto">
        {/* Left: Logo */}
        <div className="flex items-center space-x-3">
          <h1 className="hidden md:block text-xl py-2 px-10 font-bold text-white tracking-wide">
            CreativeMark
          </h1>
        </div>

        {/* Right: User and Logout */}
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 text-gray-400 hover:text-[#ffd17a] transition-colors">
            <User size={24} />
            <span className="hidden sm:inline">{userEmail || "Admin User"}</span>
          </button>

          {/* Logout Button */}
          <LogoutButton />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
