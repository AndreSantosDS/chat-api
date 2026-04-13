import { Request, Response } from "express";
import { MessageService } from "../services/message.service";

type AuthRequest = Request & {
  user?: {
    id: string;
  };
};

export class MessageController {
  private messageService = new MessageService();

  // Criar mensagem
  createMessage = async (req: Request, res: Response) => {
    const authReq = req as AuthRequest;

    if (!authReq.user) {
      return res.status(401).json({ message: "Usuário não autenticado" });
    }

    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Conteúdo é obrigatório" });
    }

    try {
      const message = await this.messageService.createMessage({
        content,
        userId: authReq.user.id,
      });

      return res.status(201).json(message);
    } catch (error) {
      console.error("Erro ao criar mensagem:", error);
      return res.status(500).json({ message: "Erro ao criar mensagem" });
    }
  };

  // Listar mensagens
  getMessages = async (req: Request, res: Response) => {
    try {
      const messages = await this.messageService.getMessages();

      return res.json(messages);
    } catch (error) {
      console.error("Erro ao buscar mensagens:", error);
      return res.status(500).json({ message: "Erro ao buscar mensagens" });
    }
  };
}