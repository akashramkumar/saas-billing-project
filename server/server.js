import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// =====================
// Load Environment Variables
// =====================
dotenv.config();

// =====================
// Database
// =====================
import connectDB from "./config/db.js";

// =====================
// Route Imports
// =====================
import authRoutes from "./routes/authRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import subscriptionRoutes from "./routes/subscriptionRoutes.js";
import userSubscriptionRoutes from "./routes/userSubscriptionRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import pdfRoutes from "./routes/pdfRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import companyRoutes from "./routes/companyRoutes.js"; // NEW

// =====================
// Connect MongoDB
// =====================
connectDB();

// =====================
// Initialize Express
// =====================
const app = express();

// =====================
// Middleware
// =====================
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// =====================
// Request Logger
// =====================
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// =====================
// API Routes
// =====================

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/companies", companyRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/subscriptions", subscriptionRoutes);

app.use("/api/user-subscriptions", userSubscriptionRoutes);

app.use("/api/invoices", invoiceRoutes);

app.use("/api/payments", paymentRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/reports", reportRoutes);

app.use("/api/pdf", pdfRoutes);

// =====================
// Home Route
// =====================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 SaaS Billing API Running...",
    version: "1.0.0",
  });
});

// =====================
// Health Check Route
// =====================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    serverTime: new Date(),
  });
});

// =====================
// Global Error Handler
// =====================

app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// =====================
// 404 Handler
// =====================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route Not Found : ${req.originalUrl}`,
  });
});

// =====================
// Start Server
// =====================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.clear();

  console.log("==========================================");
  console.log("🚀 SaaS Billing Portal API Started");
  console.log(`🌍 Server : http://localhost:${PORT}`);
  console.log(`📊 Health : http://localhost:${PORT}/api/health`);
  console.log("==========================================");
});