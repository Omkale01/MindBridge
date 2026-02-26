import express from "express";
import {
  checkIn,
  getTodayMood,
  getMoodHistory,
} from "../controllers/moodController.js";
import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

router.use(protectRoute);

router.post("/", checkIn);
router.get("/today", getTodayMood);
router.get("/history", getMoodHistory);

export default router;
