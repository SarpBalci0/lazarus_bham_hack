import { useState } from 'react';
import { sendChat } from '../services/api';

export function useChat() {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hi! I'm your coding coach. Tell me your goal — for example: \"I want to get better at LeetCode in 30 days\" — and I'll build a personalised plan for you.",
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
