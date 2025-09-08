// components/frontend/Header.jsx
"use client";

import Navbar from "./Navbar";

export default function Header() {
  return (
    <div>
      <Navbar />
      <div className="fixed top-4 right-4 z-50">
      </div>
    </div>
  );
}
