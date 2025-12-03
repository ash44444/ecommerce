# MERN Ecommerce Auth (Training Project)

This project is a **training-level ecommerce demo** built using the **MERN stack**.

It contains two main parts:

1. **Authentication Backend (Node.js + Express + MongoDB)**

   - Signup / Signin using **JWT**
   - Token stored in **httpOnly cookies** (secure)
   - **Zod validation** for input
   - Security middlewares: **helmet, rate limiting, CORS, cookie-parser**

2. **Frontend (React)**
   - 4–5 ecommerce pages (Home, Products, About, Contact, Auth)
   - Page data stored only in **`data.js`** (as required in training task)
   - Auth page calls backend APIs for signup/signin

> This README focuses on the **backend** and **API testing (Postman)**.

---

## ✅ Training Tasks (as per requirement)

1. **Signup / Signin app with MERN stack**

   - User data stored in **MongoDB**
   - Passwords are **hashed** using bcrypt
   - Login returns **JWT** and sets it in **httpOnly cookie**
   - Protected route `/api/auth/profile` only accessible with valid cookie

2. **4–5 React pages with data in frontend files**
   - All product / company / contact data stored inside `data.js`
   - Pages read from `data.js`, do not hit any backend for this data

---

# Ecommerce Auth Backend (Training Project)

This is a simple **training-level authentication backend** for an ecommerce demo built with **Node.js, Express, MongoDB**.

It supports:

- `POST /api/auth/register` – User Signup
- `POST /api/auth/login` – User Login
- `GET  /api/auth/logout` – Logout (clear token cookie)
- `GET  /api/auth/me` – Get logged-in user profile (requires login)

---

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (JSON Web Token)
- bcrypt (password hashing)
- Zod (input validation)
- Security middlewares:
  - helmet
  - express-rate-limit
  - express-mongo-sanitize
  - xss-clean
  - hpp
- CORS + HTTP-only cookies
- Winston + Morgan (logging)

---

## ⚙️ Setup Instructions

### 1. Clone & Install

```bash
cd backend
npm install


```

admin password-Stoic#123

{
id: 10,
name: "Gaming Headset",
price: 1899,
description: "Surround sound gaming headset for immersive gameplay.",
image:
"https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=600",
},

{
id: 11,
name: "Smartphone Tripod",
price: 499,
description: "Flexible tripod stand compatible with all smartphones.",
image:
"https://images.pexels.com/photos/167832/pexels-photo-167832.jpeg?auto=compress&cs=tinysrgb&w=600",
},

{
id: 12,
name: "Laptop Stand",
price: 849,
description: "Ergonomic laptop stand for comfortable posture and airflow.",
image:
"https://images.pexels.com/photos/1181371/pexels-photo-1181371.jpeg?auto=compress&cs=tinysrgb&w=600",
},
