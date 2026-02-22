// frontend/src/components/Chat.tsx
import React, { useState } from "react";

type Message = { user: string; bot: string };

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input) return;
    setMessages([...messages, { user: input, bot: "" }]);
    const response = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });
    const data = await response.json();
    setMessages((prev) => [...prev.slice(0, -1), { user: input, bot: data.reply }]);
    setInput("");
  };

  return (
    <div>
      <div style={{ height: 300, overflowY: "scroll", border: "1px solid #ccc", padding: 10 }}>
        {messages.map((m, i) => (
          <div key={i}>
            <b>You:</b> {m.user} <br />
            <b>AI:</b> {m.bot}
            <hr />
          </div>
        ))}
      </div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        placeholder="Ask something about my resume..."
        style={{ width: "80%", padding: 5 }}
      />
      <button onClick={sendMessage} style={{ padding: 5 }}>
        Send
      </button>
    </div>
  );
};

export default Chat;