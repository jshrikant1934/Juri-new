import express from "express";
import protect from "../middleware/authMiddleware.js";
import { generateSummary, getSummaryByCase } from "../controllers/summaryController.js";

const router = express.Router();

/*
Generate AI summary for a case
POST /api/summary/:caseId
*/
router.post("/:caseId", protect, generateSummary);

/*
Get summary for a case
GET /api/summary/:caseId
*/
router.get("/:caseId", protect, getSummaryByCase);

export default router;