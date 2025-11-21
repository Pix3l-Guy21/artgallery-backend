import { Router } from "express";
import { addCollection, deleteCollection, getAllCollection, getCollectionById, updateCollection } from "../controllers/collectionController.js";
import { requireAuth } from "../utils/auth.js";

const router = Router();

router.post("/collections/add", addCollection);
router.get("/collections", getAllCollection);
router.get("/collections/:id", getCollectionById);
router.patch("/collections/:id", updateCollection);
router.delete("/colletions/:id", deleteCollection);

export default router;