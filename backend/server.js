import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import User from "./models/User.js";
import protect from "./middleware/authMiddleware.js";

import authRoutes from "./routes/authRoutes.js";
import caseRoutes from "./routes/caseRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";
import summaryRoutes from "./routes/summaryRoutes.js";
import translateRoute from "./routes/translateRoute.js";

dotenv.config();
connectDB();

const app = express();

/* Fix __dirname for ES Modules */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* Middleware */
app.use(cors());
app.use(express.json());

/* Static uploads */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* Update Settings Route */
app.patch("/api/users/settings", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user)
      return res.status(404).json({ message: "User not found" });

    user.aiSettings = {
      modelPreference: req.body.modelPreference,
      analysisDepth: req.body.analysisDepth,
      simulationMode: req.body.simulationMode
    };

    await user.save();

    res.json({
      message: "Settings Updated",
      settings: user.aiSettings
    });

  } catch (error) {
    console.error("Settings Update Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

/* Protected Route Test */
app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "Protected route working",
    user: req.user
  });
});

/* Routes */
app.use("/api/auth", authRoutes);
app.use("/api/cases", caseRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/summary", summaryRoutes);   // FIXED
app.use("/api", translateRoute);

/* Test Routes */
app.get("/test", (req, res) => {
  res.send("Test route working");
});

app.get("/", (req, res) => {
  res.send("Jurisynth Backend Running");
});

/* Server */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});