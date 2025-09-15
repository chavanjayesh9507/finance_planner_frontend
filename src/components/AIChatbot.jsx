// AIChatbot.jsx
import React, { useState } from "react";
import "./css/AIChatbot.css";

export default function AIChatbot() {
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your AI Finance Assistant 💰", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMessage = { text: input, sender: "user" };
    setMessages([...messages, newMessage]);
    setInput("");
    // Simulate bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "Got it! Let’s discuss finance 💹", sender: "bot" }
      ]);
    }, 500);
  };

  return (
    <div className="chatbot-container">
      <div className="chat-header">💬 AI Finance Chat</div>
      <div className="chat-body">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`message ${msg.sender === "user" ? "user-msg" : "bot-msg"}`}
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
