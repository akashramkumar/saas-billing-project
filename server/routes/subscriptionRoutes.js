import express from "express";

import {
  createSubscription,
  getSubscriptions,
  updateSubscription,
  deleteSubscription,
} from "../controllers/subscriptionController.js";

import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ===============================
// Create Subscription Plan
// Admin Only
// ===============================
router.post("/", protect, isAdmin, createSubscription);

// ===============================
// Get All Subscription Plans
// Logged-in Users
// ===============================
router.get("/", protect, getSubscriptions);

// ===============================
// Update Subscription Plan
// Admin Only
// ===============================
router.put("/:id", protect, isAdmin, updateSubscription);

// ===============================
// Delete Subscription Plan
// Admin Only
// ===============================
router.delete("/:id", protect, isAdmin, deleteSubscription);

export default router;