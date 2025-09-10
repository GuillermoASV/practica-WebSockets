import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = createServer(app);
const io = new Server(server);

const NUEVO_USUARIO_MENSAJE = "Un nuevo usuario a ingresado a la pagina";

let usuarios = 0;

app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

io.on("connection", (socket) => {
  usuarios++;
  io.emit("usuario_conectado", usuarios);

  socket.broadcast.emit("toast_conectado", NUEVO_USUARIO_MENSAJE);

  socket.on("disconnect", () => {
    usuarios--;
    io.emit("usuario_desconectado", usuarios);
  });
});

server.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
