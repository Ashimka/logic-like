import { Router } from "express";
import ideaRoutes from "./idea.routes.js";
import voteRoutes from "./vote.routes.js";

const router = Router();

router.use("/ideas", ideaRoutes);

router.use("/", voteRoutes);

export default router;
