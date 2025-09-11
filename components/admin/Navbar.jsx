// src/components/AdminNavbar.jsx
"use client";

import React, { useEffect, useState } from "react";
import { User } from "lucide-react";
import LogoutButton from "../ui/LogoutButton";
import { supabase } from "../../lib/supabase/client";
import { useTranslation } from "react-i18next";
import AdminLanguageSwitcher from "../ui/AdminLanguageSwitcher";

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [userEmail, setUserEmail] = useState("");
  const isArabic = i18n.language === "ar";

  useEffect(() => {
    // Get current logged-in user
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) setUserEmail(data.user.email);
    });

    // Listen for login/logout changes
    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) setUserEmail(session.user.email);
        else setUserEmail("");
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 ${
        isArabic ? "right-0" : "left-0"
      } w-full z-50 bg-[#1a1a1a] shadow-lg border-b border-[#ffd17a]/10 p-4 md:ml-0`}
      dir={isArabic ? "rtl" : "ltr"} // important for RTL support
    >
      <div className="flex items-center justify-between h-16 max-w-7xl mx-auto">
        {/* Left: Logo + Language Switcher */}
        <div className={`flex items-center ${isArabic ? "space-x-reverse" : "space-x-3"}`}>
          <h1 className="hidden md:block text-xl py-2 px-4 font-bold text-white tracking-wide">
            {t("creative-mark")}
          </h1>
        </div>

        {/* Right: User and Logout */}
        <div className={`flex items-center ${isArabic ? "space-x-reverse" : "space-x-4"}`}>
          <button className="hidden md:block mt-2 ml-6 flex items-center space-x-2 text-gray-400 hover:text-[#ffd17a] transition-colors">
            <span className="hidden sm:inline">{userEmail || t("admin-user")}</span>
          </button>

          <LogoutButton />
          <AdminLanguageSwitcher />

        </div>
      </div>
    </header>
  );
};

export default Navbar;
