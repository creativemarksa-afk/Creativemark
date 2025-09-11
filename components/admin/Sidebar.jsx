// src/components/AdminSidebar.jsx
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Feather,
  LayoutGrid,
  Settings,
  Menu,
  X,
  LogOut,
  Users,
  Briefcase,
} from 'lucide-react';

import LogoutButton from '../ui/LogoutButton';

const navItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: Home },
  { name: 'Blogs', href: '/admin/blogs', icon: Feather },
  { name: 'Projects', href: '/admin/projects', icon: Briefcase },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-4 z-70 p-2 text-[#ffd17a] rounded-lg md:hidden"
      >
        {isOpen ? <X size={35} /> : <Menu size={35} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-60 md:z-40 w-64 bg-[#2a2a2a] border-r border-[#ffd17a]/10 p-6 flex flex-col transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo and Title */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center space-x-3">
            <h1 className="text-xl py-2 px-10 font-bold text-white tracking-wide">
              CreativeMark
            </h1>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-4 px-4 py-3 rounded-lg transition-colors duration-200 group ${
                    pathname === item.href
                      ? 'bg-[#ffd17a] text-black font-semibold'
                      : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
                  }`}
                >
                  <item.icon
                    size={20}
                    className={pathname === item.href ? 'text-black' : 'text-gray-500 group-hover:text-white'}
                  />
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout Button */}
        <div className="mt-auto pt-6 border-t border-[#ffd17a]/10">
          <LogoutButton/>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;