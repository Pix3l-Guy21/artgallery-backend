import { Router } from "express";
import { addNewComment, getAllComments, getCommentById, updateComment, deleteComment } from "../controllers/commentController.js";
import { requireAuth } from "../utils/auth.js";

const router = Router();

router.post("/comments/add", requireAuth, addNewComment);
router.get("/comments/artwork/:artworkId", getAllComments);
router.get("/comments", getAllComments);
router.get("/comments/:id", getCommentById);
router.patch("/comments/:id", requireAuth, updateComment);
router.delete("/comments/:id", requireAuth, deleteComment);

export default router;