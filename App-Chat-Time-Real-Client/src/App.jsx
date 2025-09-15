import { io } from "socket.io-client";
import { useState, useEffect } from "react";

const socket = io("http://localhost:4000");

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  useEffect(() => {
    socket.on("message", (msg) => {
      setChat((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("message");
    };
  }, []);

  const sendMessage = () => {
    if (message.trim() === "") return;
    socket.emit("message", message);
    setMessage("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>💬 Real-Time Chat</h2>
      <div
        style={{
          border: "1px solid gray",
          height: "200px",
          overflowY: "auto",
          marginBottom: "10px",
          padding: "10px",
          background: "#111",
          color: "white",
        }}
      >
        {chat.map((m, i) => (
          <p key={i}>{m}</p>
        ))}
      </div>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="اكتب رسالة..."
      />
      <button onClick={sendMessage}>إرسال</button>
    </div>
  );
}

export default App;
