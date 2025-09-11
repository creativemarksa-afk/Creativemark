// src/components/AdminLayout.jsx
"use client";

import React from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import i18n from "../../../lib/i18n"; // adjust path if needed
import AdminSidebar from "../../../components/admin/Sidebar";
import AdminNavbar from "../../../components/admin/Navbar";

const AdminLayout = ({ children }) => {
  const isArabic = i18n.language === "ar";

  return (
    <I18nextProvider i18n={i18n}>
      <div className={`flex min-h-screen text-white ${isArabic ? "rtl" : "ltr"}`}>
        {/* Sidebar */}
        <AdminSidebar />

        {/* Main Content Area */}
        <div className={`flex-1 flex flex-col ${isArabic ? "md:mr-64" : "md:ml-64"}`}>
          {/* Navbar */}
          <AdminNavbar />

          {/* Padding so content isn’t hidden behind navbar */}
          <div className="pt-20">
            <main className="flex-1 p-2 md:p-8">{children}</main>
          </div>
        </div>
      </div>
    </I18nextProvider>
  );
};

export default AdminLayout;
