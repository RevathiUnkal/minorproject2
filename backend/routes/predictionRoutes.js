// routes/predictRoutes.js
import express from "express";
import { predictDisease } from "../controllers/predictionController.js";

const router = express.Router();

// ✅ This will be POST /predict (not /predict/predict)
router.post("/", predictDisease);

export default router;
