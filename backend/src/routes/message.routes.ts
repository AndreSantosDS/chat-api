import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();
import { MessageController} from "../controllers/message.controller";

const messageController = new MessageController();
const { createMessage, getMessages } = messageController;

router.post("/", authMiddleware, createMessage);
router.get("/", authMiddleware, getMessages);

export default router;