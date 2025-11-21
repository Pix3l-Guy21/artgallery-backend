import { Router } from "express";
import { addArtToCollection, getAllCollectionArtwork, getCollectionArtworkById, deleteArtworkCollectionEntry, updateArtworkInCollection } from "../controllers/collectionArtworkController.js";
import { requireAuth } from "../utils/auth.js";

const router = Router();

router.post("/artcollection/add", addArtToCollection);
router.get("/artcollection/:id", getCollectionArtworkById);
router.get("/artcollection", getAllCollectionArtwork);
router.patch("/artcollection/:id", updateArtworkInCollection);
router.delete("/artcollection/:id", deleteArtworkCollectionEntry);

export default router;