import { Router } from "express";
import { registerUser, loginUser, getAllUsers, getUserById, tokenRefresh, updateUser, deleteUser,updateUserToArtist } from "../controllers/userController.js";
import { requireAuth, requireRole } from "../utils/auth.js";

const router = Router();

router.post("/auth/register", registerUser);
router.post("/auth/login", loginUser);
router.post("/refresh", tokenRefresh);
router.get("/auth/status", requireAuth, (req, res) => {
    const { user_id, email, role } = req.user; 
    res.status(200).json({
        message: "Authenticated",
        user: { user_id, email, role }
    });
});
router.get("/users", requireRole(["ADMIN"]), getAllUsers);
router.get("/users/:id", requireAuth, getUserById);
router.patch("/users/:id", requireAuth, updateUser);
router.patch("/users/artist/:id", requireAuth, updateUserToArtist);
router.delete("/users/:id", requireRole(["ADMIN"]), deleteUser);

export default router;