// src/pages/Home.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { companyInfo, products } from "../api/data";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const userName = localStorage.getItem("userName");

  // 🔐 If not logged in, block access
  if (!userName) {
    return (
      <div className="bg-white shadow rounded-lg p-6 text-center">
        <h2 className="text-2xl font-bold mb-3">Welcome to ShopSmart</h2>
        <p className="text-gray-700 mb-4">
          Please login or register to view products and other pages.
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

  const deals = products.slice(0, 5);

  // ⭐ Open Product Details (scroll-to-details)
  const openProductDetails = (product) => {
    setSelectedProduct(product);
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }, 100);
  };

  // ⭐ Close Product Details
  const closeProductDetails = () => {
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-8">

      {/* 🟦 Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-400 rounded-lg shadow p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
        {/* Left text */}
        <div className="w-full md:w-1/2 text-white space-y-3">

          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
            {companyInfo.tagline}
          </h1>
          <p className="text-indigo-100 text-sm sm:text-base">
            Shop top deals on electronics, bags, accessories and more – all in one
            simple training ecommerce app built with MERN.
          </p>

          <div className="flex flex-wrap gap-3 mt-2">
            <Link
              to="/products"
              className="px-4 py-2 bg-white text-indigo-700 rounded-md text-sm font-semibold hover:bg-indigo-50"
            >
              Shop Products
            </Link>
            <Link
              to="/about"
              className="px-4 py-2 border border-indigo-200 text-white rounded-md text-sm hover:bg-indigo-500/40"
            >
              About {companyInfo.name}
            </Link>
          </div>
        </div>

        {/* Right collage */}
        <div className="w-full md:w-1/2 grid grid-cols-2 gap-3">
          {products.slice(0, 4).map((p) => (
            <div
              key={p.id}
              className="bg-white/10 rounded-lg overflow-hidden border border-white/20"
            >
              <div className="aspect-video bg-black/10">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔍 Search Bar */}
      <div className="flex justify-center">
        <input
          type="text"
          placeholder="Search for products (UI only)..."
          className="w-full sm:w-2/3 md:w-1/2 px-4 py-2 border rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* 🏬 Company Info Strip */}
      <div className="bg-white shadow rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">{companyInfo.name}</h2>
          <p className="text-indigo-600 font-semibold text-sm">
            {companyInfo.tagline}
          </p>
        </div>
        <p className="text-gray-600 text-sm sm:text-right max-w-xl">
          {companyInfo.about}
        </p>
      </div>

      {/* 🔥 Deals of the Day */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-bold">Deals of the Day</h3>
          <span className="text-xs text-gray-500">Static demo deals</span>
        </div>

        <div className="overflow-x-auto">
          <div className="flex gap-4 min-w-full">
            {deals.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => openProductDetails(product)}
                className="min-w-[220px] bg-white rounded-lg shadow border hover:shadow-md transition text-left"
              >
                <div className="w-full aspect-video bg-gray-100 rounded-t-lg overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-3 space-y-1">
                  <p className="text-sm font-semibold line-clamp-2">
                    {product.name}
                  </p>
                  <p className="text-indigo-600 font-bold text-lg">
                    ₹{product.price}
                  </p>
                  <p className="text-xs text-green-700 font-semibold">
                    Deal price • Limited
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 🧾 All Products Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">All Products</h3>
          <Link
            to="/products"
            className="text-sm text-indigo-600 hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => openProductDetails(product)}
              className="text-left bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition border focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <div className="w-full aspect-video bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-4 space-y-1">
                <h4 className="font-bold text-lg mb-1">{product.name}</h4>
                <p className="text-gray-600 text-sm mb-1 line-clamp-2">
                  {product.description}
                </p>
                <p className="text-indigo-600 font-bold text-lg">
                  ₹{product.price}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 🔎 Product Details Panel */}
      {selectedProduct && (
        <div className="bg-white shadow rounded-lg p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Product Details</h3>

            {/* CLOSE BUTTON FIXED 💥 */}
            <button
              type="button"
              onClick={closeProductDetails}
              className="text-xs px-2 py-1 border rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200"
            >
              Close ×
            </button>
          </div>

          {/* Body */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full md:w-1/2 aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-full md:w-1/2 space-y-3">
              <h4 className="text-2xl font-bold">{selectedProduct.name}</h4>
              <p className="text-gray-700">{selectedProduct.description}</p>
              <p className="text-indigo-600 font-bold text-2xl">
                ₹{selectedProduct.price}
              </p>

              <p className="text-sm text-gray-500">
                This is a demo product from <code>data.js</code>.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
