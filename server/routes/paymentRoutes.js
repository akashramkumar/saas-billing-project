import express from "express";

import {
  makePayment,
  getMyPayments,
  getPaymentById,
  getAllPayments,
} from "../controllers/paymentController.js";

import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ======================================
// User Routes
// ======================================

// Make Payment
router.post("/", protect, makePayment);

// Logged-in User Payments
router.get("/", protect, getMyPayments);

// ======================================
// Admin Routes
// ======================================

// Get All Payments
router.get(
  "/all/payments",
  protect,
  isAdmin,
  getAllPayments
);

// ======================================
// Payment Details
// ======================================

// Get Payment by ID
router.get("/:id", protect, getPaymentById);

export default router;