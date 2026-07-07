import express from "express";
import { downloadInvoicePDF } from "../controllers/pdfController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ===============================
// Download Invoice PDF
// GET /api/pdf/invoice/:id
// ===============================
router.get("/invoice/:id", protect, downloadInvoicePDF);

export default router;