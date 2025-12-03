// backend/routes/product.js
const express = require("express");
const { createProduct, getProducts } = require("../controllers/productController");
const { isAuthenticated, isAdmin } = require("../middlewares/auth");

const router = express.Router();

// Admin create product
router.post("/admin/products", isAuthenticated, isAdmin, createProduct);

// Public get all products
router.get("/products", getProducts);

module.exports = router;
