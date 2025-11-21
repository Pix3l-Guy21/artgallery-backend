import { Router } from "express";
import { addArtist, getAllArtists, getArtistById, updateArtist, deleteArtist } from "../controllers/artistController.js";
import { requireAuth, requireRole } from "../utils/auth.js";

const router = Router();

router.post("/artists/add", addArtist);
router.get("/artist/", getAllArtists);
router.get("/artist/:id", getArtistById);
router.patch("/artist/:id", updateArtist);
router.delete("/artist/:id", deleteArtist);

export default router;