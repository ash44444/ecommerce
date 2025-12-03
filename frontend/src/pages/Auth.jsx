// src/pages/Auth.jsx
import { useState } from "react";
import axiosClient from "../api/axiosClient";

export default function Auth() {
  const [mode, setMode] = useState("register"); // "register" | "login"
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [me, setMe] = useState(null);

  // 🔹 isLoggedIn: buttons sirf login ke baad dikhane ke liye
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("userName")
  );

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await axiosClient.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      setMessage(res.data.message || "Registered successfully");
      if (res.data.user?.name) {
        localStorage.setItem("userName", res.data.user.name);
        setIsLoggedIn(true); // ✅ ab logged in
        // Navbar ko batao userName change ho gaya
        window.dispatchEvent(new Event("userNameUpdated"));
      }
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Something went wrong in register"
      );
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await axiosClient.post("/auth/login", {
        email: form.email,
        password: form.password,
      });
      setMessage(res.data.message || "Login successful");
      if (res.data.user?.name) {
        localStorage.setItem("userName", res.data.user.name);
        setIsLoggedIn(true); // ✅ login ke baad true
        // Navbar ko batao userName change ho gaya
        window.dispatchEvent(new Event("userNameUpdated"));
      }
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Something went wrong in login"
      );
    }
  };

  const handleLogout = async () => {
    setMessage("");
    try {
      const res = await axiosClient.get("/auth/logout");
      setMessage(res.data.message || "Logged out");
      localStorage.removeItem("userName");
      setMe(null);
      setIsLoggedIn(false); // ✅ logout ke baad false
      // Logout ke baad bhi Navbar ko update karo
      window.dispatchEvent(new Event("userNameUpdated"));
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Something went wrong in logout"
      );
    }
  };

  const fetchMe = async () => {
    setMessage("");
    try {
      const res = await axiosClient.get("/auth/me");
      setMe(res.data.user);
      setMessage("Fetched profile successfully");
    } catch (err) {
      setMe(null);
      setIsLoggedIn(false); // agar token expire / not logged in
      setMessage(
        err.response?.data?.message || "Unable to fetch profile, login first"
      );
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">
        {mode === "register" ? "Register" : "Login"}
      </h2>

      <div className="flex justify-center gap-2 mb-4">
        <button
          className={`px-3 py-1 rounded-md text-sm ${
            mode === "register"
              ? "bg-indigo-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setMode("register")}
        >
          Register
        </button>
        <button
          className={`px-3 py-1 rounded-md text-sm ${
            mode === "login"
              ? "bg-indigo-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
          onClick={() => setMode("login")}
        >
          Login
        </button>
      </div>

      <form
        onSubmit={mode === "register" ? handleRegister : handleLogin}
        className="space-y-3"
      >
        {mode === "register" && (
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              name="name"
              type="text"
              className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={form.name}
              onChange={handleChange}
              required={mode === "register"}
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            name="email"
            type="email"
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            name="password"
            type="password"
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          {mode === "register" ? "Create Account" : "Login"}
        </button>
      </form>

      {/* 🔹 Ye buttons sirf jab user login ho tab dikhेंगे */}
      {isLoggedIn && (
        <div className="mt-4 flex flex-col gap-2">
          <button
            onClick={fetchMe}
            className="w-full bg-gray-100 text-gray-800 py-2 rounded-md text-sm hover:bg-gray-200"
          >
            Get My Profile (/auth/me)
          </button>
          <button
            onClick={handleLogout}
            className="w-full bg-red-100 text-red-700 py-2 rounded-md text-sm hover:bg-red-200"
          >
            Logout
          </button>
        </div>
      )}

      {message && (
        <p className="mt-3 text-center text-sm text-gray-700">{message}</p>
      )}

      {me && (
        <div className="mt-4 text-sm bg-gray-50 rounded-md p-3">
          <p className="font-semibold mb-1">Current User:</p>
          <p>Name: {me.name}</p>
          <p>Email: {me.email}</p>
        </div>
      )}
    </div>
  );
}
