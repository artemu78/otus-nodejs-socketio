import { Server } from "socket.io";

export default function handler(req, res) {
  if (!res.socket.server.io) {
    const io = new Server(res.socket.server, {
      path: "/api/socket_io",
      addTrailingSlash: false,
    });

    res.socket.server.io = io;

    io.on("connection", (socket) => {
      console.log("Connection is successfull");

      socket.on("message", (text) => {
        io.emit("message", String(text ?? ""));
      });
    });
  }

  res.status(200).json({ ok: true });
}

