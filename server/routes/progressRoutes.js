import express from "express";
import {
  getProgress,
  getWeeklyReport,
} from "../controllers/progressController.js";
import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

router.use(protectRoute);

router.get("/", getProgress);
router.get("/report", getWeeklyReport);

export default router;
