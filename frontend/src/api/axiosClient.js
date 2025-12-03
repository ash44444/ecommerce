// src/api/axiosClient.js
import axios from "axios";

// Base URL from env → http://localhost:5000
const BASE = import.meta.env.VITE_API_BASE_URL;

// Add /api automatically
const axiosClient = axios.create({
  baseURL: `${BASE}/api`,    //  Now final becomes: http://localhost:5000/api
  withCredentials: true,
});

// Debug to check
console.log("AXIOS BASE URL:", axiosClient.defaults.baseURL);

export default axiosClient;
