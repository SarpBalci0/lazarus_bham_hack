import React, { useState } from 'react';
import ChatWindow from './components/Chat/ChatWindow';
import InputBar from './components/Chat/InputBar';

export default function App() {
  const [messages, setMessages] = useState([
    { text: "Hello! I’m your assistant.", sender: "ai" }
  ]);
const sendToBackend = async (text) => {
  try {
    const res = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });
    const data = await res.json();
    return data.reply;
  } catch (err) {
    console.error("Backend error:", err);
    return "Error contacting backend.";
  }
};

const handleSend = async (text) => {
  // Add user message
  setMessages((prev) => [...prev, { text, sender: "user" }]);

  // Get reply from Python
  const reply = await sendToBackend(text);

  // Add Python reply
  setMessages((prev) => [...prev, { text: reply, sender: "ai" }]);
};


  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Chat Demo</h1>
      <ChatWindow messages={messages} />
      <InputBar onSend={handleSend} />
    </div>
  );
}
