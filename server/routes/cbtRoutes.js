import express from "express";
import { getCBTSuggestions } from "../controllers/cbtController.js";
import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

router.use(protectRoute);

router.get("/suggest", getCBTSuggestions);

export default router;
