import "dotenv/config";
import { app } from "./app";
import http from "http";
import { Server } from "socket.io";
import { chatSocket } from "./sockets/chat.socket";

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

chatSocket(io);

server.listen(3000, () => {
  console.log("Server rodando na porta 3000");
});