import express from "express";
import { register, login, profile } from "../controllers/auth-controller.js";
import authenticateToken from "../middleware/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authenticateToken, profile);

export default router;
