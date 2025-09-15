import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // غيّرها حسب البورت اللي الفرونت شغال عليه
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log("✅ socket connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ socket disconnected:", socket.id);
  });

  // مثال: استقبال رسالة من الكلينت
  socket.on("chat message", (msg: string) => {
    console.log("📩 message received:", msg);

    // نبعت الرسالة لكل الناس المتصلة
    io.emit("chat message", msg);
  });
});

server.listen(4000, () => {
  console.log("🚀 Server listening on http://localhost:4000");
});
