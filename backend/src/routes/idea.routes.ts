import { Router } from "express";
import { IdeaController } from "../controllers/idea.controller.js";

const router = Router();
const ideaController = new IdeaController();

/**
 * @route GET /api/ideas
 * @desc Получить все идеи
 * @access Public
 */
router.get("/", ideaController.getAllIdeas.bind(ideaController));

export default router;
