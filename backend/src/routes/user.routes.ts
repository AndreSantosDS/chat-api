import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();
import { UserController } from "../controllers/user.controller";

const userController = new UserController();
const { getAllUsers, getProfile } = userController;

// Listar todos usuários
router.get("/", authMiddleware, getAllUsers);

// Perfil do usuário logado
router.get("/me", authMiddleware, getProfile);

export default router;