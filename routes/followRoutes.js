import { Router } from "express";
import { addFollow, getAllFollow, getFollowById, deleteFollow } from "../controllers/followController.js";
import {requireAuth} from "../utils/auth.js";

const router = Router();

router.post("/follows/add", requireAuth, addFollow);
router.get("/follows", requireAuth, getAllFollow);
router.get("/follows/:id", requireAuth, getFollowById);
router.delete("/follow/:id", requireAuth, deleteFollow);

export default router;