import express from "express";

import {
  createInvoice,
  getMyInvoices,
  payInvoice,
  deleteInvoice,
} from "../controllers/invoiceController.js";

import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Create Invoice
router.post("/", protect, createInvoice);

// Get My Invoices
router.get("/", protect, getMyInvoices);

// Pay Invoice
router.put("/pay/:id", protect, payInvoice);

// Delete Invoice (Admin Only)
router.delete("/:id", protect, isAdmin, deleteInvoice);

export default router;