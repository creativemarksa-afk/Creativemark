// src/app/admin/layout.js

"use client";
import React, { useState } from "react";
import "../globals.css";

import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";


export default function AdminLayout({ children }) {
   const { t, i18n } = useTranslation();
    const isArabic = i18n.language === "ar";
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin";



  return (
    <html lang="en">
      <body className="bg-[#1a1a1a] text-white min-h-screen flex flex-row">
        {/* Main content area */}
        <div className="flex-1 flex flex-col bg-[#242021]">
          <main className={`flex-1 overflow-y-auto ${isLoginPage ? "" : "p-4"}`}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}