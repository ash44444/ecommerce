// src/components/Navbar.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔹 userName ko state me lao
  const [userName, setUserName] = useState(() => localStorage.getItem("userName"));

  const linkClasses = (path) =>
    `px-3 py-1 rounded-md text-sm font-medium ${
      location.pathname === path
        ? "bg-indigo-600 text-white"
        : "text-gray-700 hover:bg-gray-200"
    }`;

  // 🔹 Listen for login/logout updates
  useEffect(() => {
    const handleUpdate = () => {
      setUserName(localStorage.getItem("userName"));
    };

    window.addEventListener("userNameUpdated", handleUpdate);
    window.addEventListener("storage", handleUpdate);

    return () => {
      window.removeEventListener("userNameUpdated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  // 🔥 Logout from Navbar
  const handleLogout = async () => {
    try {
      await axiosClient.get("/auth/logout");

      // Remove user locally
      localStorage.removeItem("userName");
      setUserName(null);

      // Navbar ko update karo
      window.dispatchEvent(new Event("userNameUpdated"));

      // Redirect to Auth page
      navigate("/auth");
    } catch (err) {
      console.error("Logout error:", err);
      alert("Logout failed");
    }
  };

  return (
    <nav className="bg-white shadow mb-6">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* LEFT — Branding */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-indigo-600">ShopSmart</span>
        </div>

        {/* CENTER — Links (with Auth) */}
        <div className="flex items-center gap-2">
          <Link className={linkClasses("/")} to="/">
            Home
          </Link>
          <Link className={linkClasses("/products")} to="/products">
            Products
          </Link>
          <Link className={linkClasses("/about")} to="/about">
            About
          </Link>
          <Link className={linkClasses("/contact")} to="/contact">
            Contact
          </Link>
          <Link className={linkClasses("/auth")} to="/auth">
            Auth
          </Link>
        </div>

        {/* RIGHT — User + Logout */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-700">
            {userName ? `Welcome, ${userName}` : ""}
          </span>

          {userName && (
            <button
              onClick={handleLogout}
              className="px-3 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
