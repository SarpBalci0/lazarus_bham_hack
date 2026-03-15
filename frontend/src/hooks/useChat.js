import { useState } from 'react';
import { sendChat } from '../services/api';

export function useChat() {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text:
        "Hi! Tell me what you'd like to learn, how many days you have, and how many hours per day you can dedicate. Example: \"I want to learn C# with Unity, 20 days and 2 hours per day\".",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    setMessages((prev) => [...prev, { sender: 'user', text }]);
    setLoading(true);
    try {
      const userId = localStorage.getItem('user_id');
      const res = await sendChat({ message: text, user_id: userId });
      const { reply, plan_id } = res.data;
      setMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
      return plan_id || null;
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: 'Something went wrong. Please try again.' },
      ]);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { messages, sendMessage, loading };
}
