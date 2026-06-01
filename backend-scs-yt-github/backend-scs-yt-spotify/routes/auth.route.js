import { Router } from "express";
import { login, logout, register } from "../controllers/auth.controller.js";
import { registerValidationRules } from "../middlewares/validation.middleware.js";

const router = Router();

router.post("/register", registerValidationRules, register);
router.post("/login", login);
router.post("/logout", logout);

export default router;
