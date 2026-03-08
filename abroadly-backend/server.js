const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

// Load env variables
dotenv.config();

// Initialize app
const app = express();

// Connect Database
connectDB();


// ============================================
// Middleware
// ============================================

// Enable CORS
app.use(
  cors({
    origin: "*", // In production change to frontend domain
    credentials: true
  })
);

// Parse JSON
app.use(express.json());

// Parse form data
app.use(express.urlencoded({ extended: true }));


// Development request logger
if (process.env.NODE_ENV === "development") {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
  });
}


// ============================================
// Import Routes
// ============================================

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const universityRoutes = require("./routes/universityRoutes");


// ============================================
// API Routes
// ============================================


// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Abroadly API is running successfully 🚀",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      users: "/api/users",
      universities: "/api/universities"
    }
  });
});


// Authentication APIs
app.use("/api/auth", authRoutes);


// User APIs
app.use("/api/users", userRoutes);


// University APIs
app.use("/api/universities", universityRoutes);


// ============================================
// 404 Route Handler
// ============================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});


// ============================================
// Global Error Handler
// ============================================

app.use((err, req, res, next) => {

  console.error("Server Error:", err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    error:
      process.env.NODE_ENV === "development"
        ? err.stack
        : "Server error"
  });

});


// ============================================
// Start Server
// ============================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log("========================================");
  console.log("🚀 Abroadly Backend Server Started");
  console.log("========================================");
  console.log(`📡 Server running on port: ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`🔗 API URL: http://localhost:${PORT}`);
  console.log("========================================");

});