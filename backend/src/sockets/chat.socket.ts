import { Server } from "socket.io";
import { prisma } from "../prisma/client";

export function chatSocket(io: Server) {
  io.on("connection", (socket) => {
    console.log("Usuário conectado:", socket.id);

    socket.on("send_message", async (data) => {
      const message = await prisma.message.create({
        data: {
          content: data.content,
          userId: data.userId,
        },
      });

      io.emit("receive_message", message);
    });

    socket.on("disconnect", () => {
      console.log("Usuário desconectado");
    });
  });
}