import { Router } from "express";
import { addNewLike, getAllLikes, removeLike } from "../controllers/likeController.js";
import { requireAuth } from "../utils/auth.js";

const router = Router();

router.post("/likes/add", requireAuth, addNewLike);
router.get("/likes", getAllLikes);
router.delete("/likes/:id", requireAuth, removeLike);

export default router;