import { Router } from "express";
import { VoteController } from "../controllers/vote.controller.js";
import {
  ipMiddleware,
  validateIPMiddleware,
} from "../middleware/ip.middleware.js";

const router = Router();
const voteController = new VoteController();

router.use(ipMiddleware);
router.use(validateIPMiddleware);

/**
 * @route POST /api/ideas/:id/vote
 * @desc Проголосовать за идею
 * @access Public
 */
router.post("/ideas/:id/vote", voteController.voteForIdea.bind(voteController));

/**
 * @route GET /api/votes/my
 * @desc Получить информацию о голосах с текущего IP
 * @access Public
 */
router.get("/votes/my", voteController.getMyVotes.bind(voteController));

export default router;
