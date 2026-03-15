import { useNavigate } from 'react-router-dom';
import { useChat } from '../hooks/useChat';
import ChatWindow from '../components/Chat/ChatWindow';
import InputBar from '../components/Chat/InputBar';

export default function ChatPage() {
  const navigate = useNavigate();
  const { messages, sendMessage, loading } = useChat();

  const handleSend = async (text) => {
    const planId = await sendMessage(text);
    if (planId) {
      localStorage.setItem('plan_id', planId);
      // Small delay so user sees the AI response before redirect
      setTimeout(() => navigate('/calendar'), 1200);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <button onClick={() => navigate('/')} className="text-xl font-bold tracking-tight hover:opacity-80 transition-opacity">
          <span className="text-white">re</span><span className="text-purple-400">code</span>
        </button>
        <button
          onClick={() => navigate('/dashboard')}
          className="text-gray-400 hover:text-white text-sm transition-colors"
        >
          Dashboard →
        </button>
      </header>

      {/* Chat area */}
      <div className="flex-1 flex flex-col max-w-2xl w-full mx-auto">
        <div className="flex-1 flex flex-col min-h-0">
          <ChatWindow messages={messages} />
        </div>

        {loading && (
          <div className="px-6 pb-2 flex items-center gap-2 text-gray-500 text-sm">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.15s]" />
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.3s]" />
          </div>
        )}

        <InputBar onSend={handleSend} disabled={loading} />
      </div>
    </div>
  );
}
