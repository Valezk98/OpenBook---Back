import express from "express";
import { getProfile, updateProfile, deleteProfile } from "../controllers/userController.mjs";
import authMiddleware from "../middleware/authMiddleware.mjs";

const router = express.Router();

router.get("/me", authMiddleware, getProfile);
router.patch("/me", authMiddleware, updateProfile)
router.delete("/me", authMiddleware, deleteProfile)

export default router