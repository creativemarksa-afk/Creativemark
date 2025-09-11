"use client";
import { supabase } from "../../lib/supabase/client";
import Swal from "sweetalert2";
import { useTranslation } from "react-i18next";

export default function LogoutButton() {
  const { t, i18n } = useTranslation();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      Swal.fire({
        icon: "error",
        title: t("logout-failed"),
        text: error.message,
      });
    } else {
      Swal.fire({
        icon: "success",
        title: t("logged-out"),
        text: t("logout-success-message"),
        timer: 1500,
        showConfirmButton: false,
      });
      window.location.href = "/login";
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="    
      px-6 ml-2 py-2 
          bg-red-600/70 
          backdrop-blur-sm 
          text-[#ffd17a] 
          text-sm font-bold 
          mt-2
          shadow-lg 
          hover:bg-[#ffd17a] 
          hover:text-white
          transition-all 
          duration-300
        "
    >
      {t("logout")}
    </button>
  );
}
