import express from "express";
import { protect } from "../middlewares/protect.js";
import { login, logout, register, forgotPassword, resetPassword, updatePassword } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);

router.post("/login", login);

router.post("/logout", protect, logout);

router.post("/forgot-password", forgotPassword);

router.post("/reset-password/:token", resetPassword);

router.patch("/update-password", protect, updatePassword);

export default router;