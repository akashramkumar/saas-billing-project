import express from "express";

import {
  subscribePlan,
  getMySubscription,
  cancelSubscription,
} from "../controllers/userSubscriptionController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Subscribe to a Plan
router.post("/", protect, subscribePlan);

// Get Logged-in User Subscriptions
router.get("/", protect, getMySubscription);

// Cancel Subscription
router.put("/cancel/:id", protect, cancelSubscription);

export default router;