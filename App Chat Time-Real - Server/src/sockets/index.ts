import { Server, Socket } from "socket.io";

export function handleSocket(io: Server) {
  io.on("connection", (socket: Socket) => {
    console.log("✅ socket connected:", socket.id);

    // personal room (اختياري دلوقتي، لأنه مش مرتبط بيوزر)
    socket.join(`user:${socket.id}`);

    // لما يرسل رسالة
    socket.on("message:send", (payload) => {
      console.log("📩 Message received:", payload);

      // إرسال الرسالة للجميع
      io.emit("message", {
        sender: socket.id,
        text: payload.text || payload,
      });
    });

    // لما ينضم لمحادثة (اختياري)
    socket.on("conversation:join", (conversationId: string) => {
      console.log(`🔗 ${socket.id} joined conversation: ${conversationId}`);
      socket.join(`conversation:${conversationId}`);
    });

    // لما يفصل
    socket.on("disconnect", () => {
      console.log("❌ socket disconnected:", socket.id);
    });
  });
}
