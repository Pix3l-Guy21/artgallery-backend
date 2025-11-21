import { Router } from "express";
import { tagArt, getAllArtworkTag, getArtworkTagById, updateArtworkInTag, deleteArtworkTagEntry } from "../controllers/artworkTagController.js";
import { requireAuth } from "../utils/auth.js";

const router = Router();

router.post("/tagart/add", tagArt);
router.get("/tagart/:id", getArtworkTagById);
router.get("/tagart", getAllArtworkTag);
router.patch("/tagart/:id", updateArtworkInTag);
router.delete("/tagart/:id", deleteArtworkTagEntry);

export default router;