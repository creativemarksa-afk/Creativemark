// src/app/admin/layout.js
"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { I18nextProvider } from "react-i18next";
import i18n from "../../lib/i18n"; // same i18n you used in frontend
import "../globals.css";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin";

  return (
    <I18nextProvider i18n={i18n}>
      <div className="bg-[#1a1a1a] text-white min-h-screen flex flex-row">
        {/* Main content area */}
        <div className="flex-1 flex flex-col bg-[#242021]">
          <main className={`flex-1 overflow-y-auto ${isLoginPage ? "" : "p-4"}`}>
            {children}
          </main>
        </div>
      </div>
    </I18nextProvider>
  );
}
