import { Router } from "express";

const router = Router();
import { AuthController } from "../controllers/auth.controller";

const authController = new AuthController();
const { login, register } = authController;

router.post("/register", register);
router.post("/login", login);

export default router;