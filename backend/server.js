// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const logger = require("./utils/logger");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
//const mongoSanitize = require("express-mongo-sanitize");
//const xss = require("xss-clean");
const hpp = require("hpp");
require("dotenv").config();

const authRoutes = require("./routes/auth");

const productRoutes = require("./routes/product");


const app = express();

// --------------- Basic Security ---------------
app.disable("x-powered-by");
app.use(helmet());
//app.use(mongoSanitize());
// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests from this IP, please try again later.",
  },
});
app.use("/api", apiLimiter);



// XSS protection
//app.use(xss());

// HTTP parameter pollution protection
app.use(hpp());

// --------------- CORS ---------------
const allowedOrigin = process.env.FRONTEND_URL || "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);


// --------------- Body & Cookies ---------------
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// --------------- HTTP Logger ---------------
app.use(
  morgan("combined", {
    stream: logger.stream,
  })
);

// --------------- Routes ---------------
app.get("/", (req, res) => {
  res.send("Ecommerce Auth Backend Running");
});

app.use("/api", authRoutes);
app.use("/api", productRoutes);

// --------------- Global Error Handler ---------------
app.use((err, req, res, next) => {
  logger.error("Unhandled error: %s", err.message, { stack: err.stack });
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// --------------- MongoDB + Server Start ---------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    logger.info("✅ MongoDB connected");
    app.listen(process.env.PORT, () => {
      logger.info(`✅ Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    logger.error("MongoDB connection error: %s", err.message);
    process.exit(1);
  });
