// src/components/AdminLayout.jsx
import React from 'react';
import AdminSidebar from '../../../components/admin/Sidebar';
import AdminNavbar from '../../../components/admin/Navbar';

const AdminLayout = ({ children }) => {
  return (
 <div className="flex min-h-screen bg-[#1a1a1a] text-white">
      {/* Sidebar (fixed) */}
      <AdminSidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Navbar (fixed) */}
        <AdminNavbar />

        {/* This div adds top padding to prevent content from hiding under the fixed navbar */}
        <div className="pt-20"> 
          <main className="flex-1 p-2 md:p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
     
  );
};

export default AdminLayout;