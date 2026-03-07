import express from "express";
const router = express.Router();
import protect from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';
import { uploadDocument, deleteDocument } from '../controllers/documentController.js';

router.post("/", protect, upload.single("file"), uploadDocument);
router.delete("/:id", protect, deleteDocument);

export default router;