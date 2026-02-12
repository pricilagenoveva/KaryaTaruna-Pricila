import express from "express";
import { getTutorials, getTutorialById } from "../controllers/tutorialController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getTutorials);
router.get("/:id", protect, getTutorialById);

export default router;
