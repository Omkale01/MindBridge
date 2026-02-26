import express from "express";
import {
  createEntry,
  getEntries,
  getEntry,
  deleteEntry,
} from "../controllers/journalController.js";
import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

// All journal routes are protected — must be logged in
router.use(protectRoute);

router.post("/", createEntry);
router.get("/", getEntries);
router.get("/:id", getEntry);
router.delete("/:id", deleteEntry);

export default router;
