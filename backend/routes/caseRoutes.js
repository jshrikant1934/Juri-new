import express from "express";
const router = express.Router();
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

import{
  createCase,
  getCases,
  getCaseById,
  updateCase,
  deleteCase,
  uploadDocument 
} from '../controllers/caseController.js';

router.post("/", protect, createCase);
router.get("/", protect, getCases);
router.get("/:id", protect, getCaseById);
router.put("/:id", protect, updateCase);
router.delete("/:id", protect, deleteCase);

router.post("/:id/documents", protect, upload.single("document"), uploadDocument);

export default router;