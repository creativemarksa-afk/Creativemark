
"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Swal from "sweetalert2";
import { supabase } from "../../../lib/supabase/client";
import { useTranslation } from "react-i18next";

export default function LoginPage() {
  const {t} = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();

  // SweetAlert Theme
  const themedAlert = (options) => {
    return Swal.fire({
      background: "#2a2a2a",
      color: "#ffffff",
      confirmButtonColor: "#ffd17a",
      cancelButtonColor: "#666",
      customClass: {
        popup: "rounded-lg border-2 border-[#ffd17a] font-mono",
        title: "text-[#ffd17a] font-light uppercase tracking-wider",
        htmlContainer: "text-zinc-400",
      },
      ...options,
    });
  };

  useEffect(() => {
    const error = searchParams.get("error");
    const from = searchParams.get("from");
    if (error) {
      themedAlert({
        icon: "error",
        title: "Oops...",
        text: error + (from ? ` (from: ${from})` : ""),
      });
    }
  }, [searchParams]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        if (error.message.toLowerCase().includes("rate limit")) {
          themedAlert({
            icon: "warning",
            title: "Too Many Attempts",
            text: "You have tried to login too many times. Please wait a few minutes and try again.",
          });
        } else {
          themedAlert({
            icon: "error",
            title: "Login Failed",
            text: error.message,
          });
        }
      } else {
        themedAlert({
          icon: "success",
          title: "Welcome!",
          text: "Login successful.",
          timer: 1500,
          showConfirmButton: false,
        });
        setTimeout(() => {
          window.location.href = "/admin/dashboard";
        }, 1500);
      }
    } catch (err) {
      themedAlert({
        icon: "error",
        title: "Error",
        text: "Something went wrong. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen font-mono">
      <div className="bg-zinc-900 p-8 w-full max-w-md border-2 border-zinc-800">
        <div className="flex justify-center mb-6">
          <img
            src="/images/CreativeMark.png"
            alt="Logo"
            className="h-16 w-auto object-contain"
          />
        </div>
        <h2 className="text-3xl font-light text-[#ffd17a] mb-8 text-center uppercase tracking-wider">
          {t("admin-login")}
        </h2>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">{t("email")}</label>
            <input
              type="email"
              placeholder="ENTER EMAIL"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-[#ffd17a] transition-colors duration-200 "
              required
            />
          </div>
          <div>
            <label className="block text-zinc-400 text-sm mb-2 uppercase tracking-wider">{t('password')}</label>
            <input
              type="password"
              placeholder="ENTER PASSWORD"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-12 px-4 bg-black border-2 border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-[#ffd17a] transition-colors duration-200 "
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-[#ffd17a] text-black hover:bg-[#ffd17a]/90 transition-colors duration-200 uppercase tracking-wider font-medium"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-black border-t-transparent animate-spin"></div>
                Logging in...
              </div>
            ) : (
              t("login")
            )}
          </button>
        </form>
      </div>
    </div>
  );
}