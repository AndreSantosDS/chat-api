import { prisma } from "../prisma/client";

type CreateMessageDTO = {
  content: string;
  userId: string;
};

export class MessageService {
  // Criar mensagem
  async createMessage({ content, userId }: CreateMessageDTO) {
    return await prisma.message.create({
      data: {
        content,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  // Listar mensagens
  async getMessages() {
    return await prisma.message.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });
  }
}