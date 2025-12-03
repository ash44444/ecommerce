// src/App.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";

function ProtectedRoute({ children, isLoggedIn }) {
  if (!isLoggedIn) {
    return <Navigate to="/auth" replace />;
  }
  return children;
}

function App() {
  // 🔥 Track login state
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("userName")
  );

  // 🔥 Listen to login/logout update events
  useEffect(() => {
    const updateLoginState = () => {
      setIsLoggedIn(!!localStorage.getItem("userName"));
    };

    window.addEventListener("userNameUpdated", updateLoginState);

    return () => {
      window.removeEventListener("userNameUpdated", updateLoginState);
    };
  }, []);

  return (
    <Router>
      <div className="min-h-screen">

        {/* 🔥 NAVBAR ONLY AFTER LOGIN */}
        {isLoggedIn && <Navbar />}

        <main className="max-w-5xl mx-auto px-4 pb-8">
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Home />
                </ProtectedRoute>
              }
            />

            <Route
              path="/products"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Products />
                </ProtectedRoute>
              }
            />

            <Route
              path="/about"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <About />
                </ProtectedRoute>
              }
            />

            <Route
              path="/contact"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Contact />
                </ProtectedRoute>
              }
            />

            {/* 🔓 PUBLIC PAGE */}
            <Route path="/auth" element={<Auth />} />

            <Route
              path="*"
              element={
                isLoggedIn ? (
                  <Navigate to="/" replace />
                ) : (
                  <Navigate to="/auth" replace />
                )
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
