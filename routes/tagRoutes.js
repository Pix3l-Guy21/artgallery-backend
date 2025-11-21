import { Router } from "express";
import { addTag, getAllTags, getTagById, updateTag, deleteTag } from "../controllers/tagController.js";
import { requireAuth } from "../utils/auth.js";

const router = Router();

router.post("/tags/add", addTag);
router.get("/tags", getAllTags);
router.get("/tags/:id", getTagById);
router.patch("/tags/:id", updateTag);
router.delete("/tags/:id", deleteTag);

export default router;