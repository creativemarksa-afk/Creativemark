"use client";

import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Star } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative w-full py-16 px-6 bg-[#0e0e0e] text-white overflow-hidden">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="grid grid-cols-12 h-full">
          {Array.from({ length: 120 }, (_, i) => (
            <div
              key={i}
              className="border-r border-b border-white/10"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-700 pb-12">
          {/* Logo and About Section */}
          <div className="col-span-1">
            <h2 className="text-3xl font-bold uppercase" style={{ color: '#ffd17a' }}>
              Company
            </h2>
            <p className="mt-4 text-gray-400 max-w-xs">
              Crafting exceptional digital experiences with a focus on design, quality, and user satisfaction.
            </p>
            <div className="flex mt-6 space-x-4">
              <a href="#" aria-label="Facebook" className="p-2 rounded-full border border-gray-600 hover:border-[#ffd17a] transition-colors duration-300 text-gray-400 hover:text-[#ffd17a]">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="p-2 rounded-full border border-gray-600 hover:border-[#ffd17a] transition-colors duration-300 text-gray-400 hover:text-[#ffd17a]">
                <Twitter size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="p-2 rounded-full border border-gray-600 hover:border-[#ffd17a] transition-colors duration-300 text-gray-400 hover:text-[#ffd17a]">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" className="p-2 rounded-full border border-gray-600 hover:border-[#ffd17a] transition-colors duration-300 text-gray-400 hover:text-[#ffd17a]">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold mb-4 uppercase text-[#ffd17a]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Home</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Services</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">About Us</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Blog</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Contact</a>
              </li>
            </ul>
          </div>

          {/* Reviews Section */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold mb-4 uppercase text-[#ffd17a]">
              Customer Reviews
            </h3>
            <div className="mt-4 border-t border-gray-700 pt-6">
              <div className="flex items-center mb-2">
                <Star size={20} className="text-[#ffd17a] fill-[#ffd17a]" />
                <Star size={20} className="text-[#ffd17a] fill-[#ffd17a]" />
                <Star size={20} className="text-[#ffd17a] fill-[#ffd17a]" />
                <Star size={20} className="text-[#ffd17a] fill-[#ffd17a]" />
                <Star size={20} className="text-[#ffd17a] fill-[#ffd17a]" />
              </div>
              <p className="text-gray-400 text-sm">
                Based on 500+ reviews.
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-[#ffd17a] hover:text-white transition-colors duration-300 font-semibold uppercase tracking-wider text-sm"
              >
                Read All Reviews &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Company Name. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;