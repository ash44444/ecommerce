// backend/validators/productValidators.js
const { z } = require("zod");

exports.productCreateSchema = z.object({
  name: z
    .string({
      required_error: "Product name is required",
      invalid_type_error: "Product name must be a string",
    })
    .trim()
    .min(2, "Product name must be at least 2 characters")
    .max(120, "Product name must be at most 120 characters"),

  price: z
    .number({
      required_error: "Price is required",
      invalid_type_error: "Price must be a number",
    })
    .nonnegative("Price must be positive or zero"),

  description: z
    .string({
      required_error: "Description is required",
      invalid_type_error: "Description must be a string",
    })
    .trim()
    .min(5, "Description must be at least 5 characters")
    .max(500, "Description must be at most 500 characters"),

  // Image URL (required)
  image: z
    .string({
      required_error: "Product image URL is required",
      invalid_type_error: "Image URL must be a string",
    })
    .trim()
    .url("Please provide a valid image URL"),
});
