import express from "express";
import { addArtwork, getAllArtwork, getArtworkById, getAllArtworkOfArtist, updateArtwork, deleteArtwork } from "../controllers/artworkController.js";
import { requireAuth } from "../utils/auth.js";

const router = express.Router();

router.post("/artworks/add", requireAuth, addArtwork);
router.get("/artworks", getAllArtwork);
router.get("/artworks/:id", getArtworkById);
router.get("/artworks/artist/:id", getAllArtworkOfArtist);
router.patch("/artwork/:id", updateArtwork);
router.delete("/artwork/:id", deleteArtwork);

export default router;