import { useNavigate } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress';
import ProgressBar from '../components/Dashboard/ProgressBar';
import ScoreChart from '../components/Dashboard/ScoreChart';

function StatCard({ label, value }) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl px-5 py-4">
      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">{label}</p>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { progress, loading, error } = useProgress();

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <button onClick={() => navigate('/')} className="text-xl font-bold tracking-tight hover:opacity-80 transition-opacity">
          <span className="text-white">re</span><span className="text-purple-400">code</span>
        </button>
        <button
          onClick={() => navigate('/calendar')}
          className="text-gray-400 hover:text-white text-sm transition-colors"
        >
          ← Calendar
        </button>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8 space-y-8">
        <h2 className="text-2xl font-bold">Your Progress</h2>

        {loading && (
          <div className="flex items-center justify-center h-48">
            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {error && (
          <div className="bg-red-900/20 border border-red-800 rounded-xl px-4 py-3 text-red-400">
            {error}
          </div>
        )}

        {progress && (
          <>
            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-4">
              <StatCard label="Completed" value={`${progress.completion_pct ?? 0}%`} />
              <StatCard label="Avg Score" value={progress.avg_score != null ? Number(progress.avg_score).toFixed(2) : '—'} />
              <StatCard label="Streak" value={`${progress.streak ?? 0}d`} />
            </div>

            {/* Completion bar */}
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
              <ProgressBar percent={progress.completion_pct ?? 0} />
            </div>

            {/* Score chart */}
            {progress.score_history && progress.score_history.length > 0 && (
              <div className="bg-gray-800 border border-gray-700 rounded-xl p-5">
                <ScoreChart data={progress.score_history} />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
