// src/components/AdminSidebar.jsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Feather,
  Briefcase,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import LogoutButton from "../ui/LogoutButton";

// Navigation items with translation keys
const navItems = [
  { key: "dashboard", href: "/admin/dashboard", icon: Home },
  { key: "blogs", href: "/admin/blogs", icon: Feather },
  { key: "projects", href: "/admin/projects", icon: Briefcase },
  { key: "settings", href: "/admin/settings", icon: Settings },
];

const Sidebar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isArabic = i18n.language === "ar";

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed top-6 ${
          isArabic ? "right-4" : "left-4"
        } z-60 p-2 text-[#ffd17a] rounded-lg md:hidden`}
      >
        {isOpen ? <X size={35} /> : <Menu size={35} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 ${
          isArabic ? "right-0" : "left-0"
        } z-40 w-64 bg-[#1a1a1a] border-r border-[#ffd17a]/10 p-6 flex flex-col transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen
            ? "translate-x-0"
            : isArabic
            ? "translate-x-full"
            : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-xl py-2 px-4 font-bold text-white tracking-wide text-center">
            {t("creative-mark")}
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 mt-10">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-4 px-4 py-3 rounded-lg transition-colors duration-200 group ${
                    pathname === item.href
                      ? "bg-[#ffd17a] text-black font-semibold"
                      : "text-gray-400 hover:bg-gray-700/50 hover:text-white"
                  }`}
                >
                  <item.icon
                    size={20}
                    className={
                      pathname === item.href
                        ? "text-black"
                        : "text-gray-500 group-hover:text-white"
                    }
                  />
                  <span>{t(item.key)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Button */}
        <div className="mt-auto pt-6 border-t border-[#ffd17a]/10">
          <LogoutButton />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
