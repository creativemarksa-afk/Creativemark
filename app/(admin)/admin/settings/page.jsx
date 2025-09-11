"use client";

import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { supabase } from "../../../../lib/supabase/client";
import { useTranslation } from "react-i18next";

// Icons
const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6L6 18" />
    <path d="M6 6L18 18" />
  </svg>
);

export default function SettingsPage() {
  const { t } = useTranslation();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [passwordFormData, setPasswordFormData] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);

  // Get current user session
  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) setUser(session.user);
    };
    fetchUser();
  }, []);

  const closeModal = () => {
    setIsModalClosing(true);
    setTimeout(() => { setShowPasswordModal(false); setIsModalClosing(false); }, 200);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPasswordFormData({ ...passwordFormData, [name]: value });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!user) {
      Swal.fire({ title: t("error"), text: t("errorUserNotLoggedIn"), icon: "error", background: "#2a2a2a", color: "#fff" });
      setLoading(false);
      return;
    }

    const { currentPassword, newPassword, confirmPassword } = passwordFormData;
    if (newPassword !== confirmPassword) {
      setError(t("errorPasswordMismatch"));
      Swal.fire({ title: t("error"), text: t("errorPasswordMismatch"), icon: "error", background: "#2a2a2a", color: "#fff" });
      setLoading(false);
      return;
    }

    try {
      // Re-authenticate user
      const { error: signInError } = await supabase.auth.signInWithPassword({ email: user.email, password: currentPassword });
      if (signInError) throw new Error(t("errorPasswordMismatch"));

      // Update password
      const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
      if (updateError) throw new Error(updateError.message);

      Swal.fire({ title: t("successPasswordUpdated"), text: t("successPasswordUpdated"), icon: "success", background: "#2a2a2a", color: "#fff" });
      setPasswordFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      closeModal();
    } catch (err) {
      setError(err.message);
      Swal.fire({ title: t("error"), text: err.message, icon: "error", background: "#2a2a2a", color: "#fff" });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="flex flex-col items-center space-y-6">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-zinc-800 border-t-[#ffd17a] animate-spin"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-[#ffd17a] animate-spin animation-delay-150"></div>
          </div>
          <p className="text-2xl text-[#ffd17a] font-light tracking-wider">{t("loading")}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen px-4">
        <div className="text-center max-w-md">
          <p className="text-red-400 text-lg sm:text-xl mb-4">{t("error")}: {error}</p>
          <button onClick={() => window.location.reload()} className="px-6 py-3 bg-[#ffd17a] text-black font-semibold hover:bg-[#ffd17a]/90 transition-colors uppercase tracking-wider">{t("retry")}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="text-white min-h-screen font-mono">
      {/* Header */}
      <div className="bg-zinc-900 border-b-2 border-[#ffd17a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl lg:text-5xl font-light text-[#ffd17a] tracking-wider uppercase">{t("settings")}</h1>
            <p className="text-zinc-400 mt-2 font-light">{t("managementDashboard")}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-zinc-500 text-sm uppercase tracking-wider">{t("accountSettings")}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex justify-end">
        <button onClick={() => setShowPasswordModal(true)} className="flex items-center justify-center gap-3 h-12 px-8 bg-[#ffd17a] text-black hover:bg-[#ffd17a]/90 transition-colors duration-200 uppercase tracking-wider font-medium">
          <LockIcon /> <span className="hidden sm:inline">{t("changePassword")}</span>
        </button>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="bg-zinc-900 border-2 border-zinc-800 p-6">
          <h2 className="text-2xl font-light text-[#ffd17a] mb-4 uppercase tracking-wider">{t("accountSettings")}</h2>
          <p className="text-zinc-400 mb-4">{t("manageAccountSettings")}</p>
          <button onClick={() => setShowPasswordModal(true)} className="h-12 px-6 bg-[#ffd17a] text-black hover:bg-[#ffd17a]/90 transition-colors duration-200 uppercase tracking-wider font-medium">{t("changePassword")}</button>
        </div>
      </div>

      {/* Password Modal */}
      {showPasswordModal && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 transition-opacity duration-200 ${isModalClosing ? "opacity-0" : "opacity-100"}`}>
          <div className={`bg-zinc-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto border-2 border-[#ffd17a] transition-all duration-200 ${isModalClosing ? "scale-95" : "scale-100"}`}>
            <div className="border-b-2 border-zinc-800 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-light text-[#ffd17a] uppercase tracking-wider">{t("changePassword")}</h2>
              <button onClick={closeModal} className="text-zinc-400 hover:text-white transition-colors"><CloseIcon /></button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">{t("currentPassword")}</label>
                <input type="password" name="currentPassword" value={passwordFormData.currentPassword} onChange={handleInputChange} className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a]" required />
              </div>
              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">{t("newPassword")}</label>
                <input type="password" name="newPassword" value={passwordFormData.newPassword} onChange={handleInputChange} className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a]" required />
              </div>
              <div>
                <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">{t("confirmNewPassword")}</label>
                <input type="password" name="confirmPassword" value={passwordFormData.confirmPassword} onChange={handleInputChange} className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white focus:outline-none focus:border-[#ffd17a]" required />
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t-2 border-zinc-800">
                <button type="button" onClick={closeModal} className="h-12 px-8 border-2 border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white transition-colors uppercase tracking-wider">{t("cancel")}</button>
                <button type="submit" disabled={loading} className={`h-12 px-8 bg-[#ffd17a] text-black hover:bg-[#ffd17a]/90 transition-colors uppercase tracking-wider font-medium ${loading ? "opacity-50 cursor-not-allowed" : ""}`}>{t("saveChanges")}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
