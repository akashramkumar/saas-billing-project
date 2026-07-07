import express from "express";

import { getReports } from "../controllers/reportController.js";

import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

// ======================================
// Admin Reports
// GET /api/reports
// ======================================

router.get("/", protect, isAdmin, getReports);

export default router;