import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./css/AIInvestmentAdvisor.css"; // We'll style it separately

const AIInvestmentAdvisor = () => {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi! 👋 I’m your AI Investment Advisor. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: "user", text: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/get_investment_advice", {
        query: input
      });

      setMessages(prev => [
        ...prev,
        { sender: "ai", text: res.data?.advice || "Sorry, I couldn't process that." }
      ]);
    } catch (error) {
      console.error("Error fetching advice:", error);
      setMessages(prev => [
        ...prev,
        { sender: "ai", text: "⚠️ Something went wrong. Please try again." }
      ]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="ai-chat-container">
      <div className="chat-window">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-bubble ${msg.sender === "user" ? "user" : "ai"}`}
          >
            {msg.text}
          </div>
        ))}

        {loading && <div className="chat-bubble ai">💭 Thinking...</div>}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Ask about investments..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default AIInvestmentAdvisor;
