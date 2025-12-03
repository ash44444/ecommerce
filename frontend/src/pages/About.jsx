// src/pages/About.jsx
import { companyInfo } from "../api/data";
import { Link } from "react-router-dom";

export default function About() {
  const userName = localStorage.getItem("userName");

  // 🔐 If not logged in, show login prompt
  if (!userName) {
    return (
      <div className="bg-white shadow rounded-lg p-6 text-center">
        <h2 className="text-2xl font-bold mb-3">About</h2>
        <p className="text-gray-700 mb-4">
          Please login to view about information.
        </p>
        <Link
          to="/auth"
          className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          Go to Login / Register
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-3">About Us</h2>
      <p className="text-gray-700">{companyInfo.about}</p>
    </div>
  );
}
