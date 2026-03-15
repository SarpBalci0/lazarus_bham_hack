import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlan } from '../hooks/usePlan';
import CalendarGrid from '../components/Calendar/CalendarGrid';

export default function CalendarPage() {
  const navigate = useNavigate();
  const { plan, loading, error } = usePlan();

  useEffect(() => {
    if (plan?.language) {
      localStorage.setItem('plan_language', plan.language);
    }
  }, [plan]);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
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

      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Title */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            Your {plan?.duration || 30}-Day Plan
          </h2>
          {plan?.goal && (
            <p className="text-gray-400 mt-1 text-sm">Goal: {plan.goal}</p>
          )}
        </div>

        {loading && (
          <div className="flex items-center justify-center h-64">
            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="bg-red-900/20 border border-red-800 rounded-xl px-4 py-3 text-red-400">
            {error}
          </div>
        )}

        {plan && plan.challenges && (
          <CalendarGrid challenges={plan.challenges} />
        )}
      </main>
    </div>
  );
}
