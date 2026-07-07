import express from "express";

import {
  createCompany,
  getCompanies,
  deleteCompany,
} from "../controllers/companyController.js";

import { protect } from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, isAdmin, createCompany);

router.get("/", protect, getCompanies);

router.delete("/:id", protect, isAdmin, deleteCompany);

export default router;