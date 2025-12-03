// src/pages/Products.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { products as staticProducts } from "../api/data";
import axiosClient from "../api/axiosClient";

export default function Products() {
  const [products, setProducts] = useState(staticProducts);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const userName = localStorage.getItem("userName");

  // 🔥 useEffect ALWAYS runs — cannot be inside condition
  useEffect(() => {
    const fetchDynamicProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axiosClient.get("/products");
        if (res.data.success && Array.isArray(res.data.products)) {
          const dynamicProducts = res.data.products.map((p) => ({
            id: p._id,
            name: p.name,
            price: p.price,
            description: p.description,
            image: p.image,
            source: "backend",
          }));

          const staticWithSource = staticProducts.map((p) => ({
            ...p,
            source: "datajs",
          }));

          setProducts([...staticWithSource, ...dynamicProducts]);
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load dynamic products from server"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDynamicProducts();
  }, []);

  // 🔐 CONDITIONAL UI below hooks — correct way
  if (!userName) {
    return (
      <div className="bg-white shadow rounded-lg p-6 text-center">
        <h2 className="text-2xl font-bold mb-3">Products</h2>
        <p className="text-gray-700 mb-4">
          Please login to view products.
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

  // 🔽 Normal return
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">Products</h2>

      {loading && <p className="text-sm text-gray-500 mb-3">Loading...</p>}
      {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg overflow-hidden flex flex-col bg-white"
          >
            {product.image && (
              <div className="w-full aspect-video bg-gray-100 overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            )}

            <div className="p-4 flex flex-col justify-between flex-1">
              <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-2">{product.description}</p>

              <div className="flex items-center justify-between mt-2">
                <p className="text-indigo-600 font-bold text-lg">
                  ₹{product.price}
                </p>
                <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-500">
                  {product.source === "datajs" ? "data.js" : "backend"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
