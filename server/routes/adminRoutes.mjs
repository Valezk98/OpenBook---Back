import express from "express";
import authMiddleware from "../middleware/authMiddleware.mjs";
import adminMiddleware from "../middleware/adminMiddleware.mjs";
import { getUsers, getUserBooks, deleteUser } from "../controllers/adminController.mjs";

const router = express.Router();

router.get("/users", authMiddleware, adminMiddleware, getUsers);
router.get("/users/:userId/books",authMiddleware, adminMiddleware, getUserBooks);
router.delete("/users/:userId", authMiddleware, adminMiddleware, deleteUser);

export default router;