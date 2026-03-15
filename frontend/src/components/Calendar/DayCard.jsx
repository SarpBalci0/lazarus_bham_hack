import { useNavigate } from 'react-router-dom';

const DIFFICULTY_COLORS = {
  easy: 'bg-green-500/20 text-green-400 border-green-700',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-700',
  hard: 'bg-red-500/20 text-red-400 border-red-700',
};

export default function DayCard({ challenge, day }) {
  const navigate = useNavigate();
  const difficulty = (challenge.difficulty || 'medium').toLowerCase();
  const isCompleted = challenge.status === 'completed';

  return (
    <button
      onClick={() => navigate(`/challenge/${challenge.id || day}`)}
      className={`relative flex flex-col gap-1 p-3 rounded-xl border text-left transition-all hover:scale-[1.03] hover:shadow-lg ${
        isCompleted
          ? 'bg-indigo-900/30 border-indigo-700'
          : 'bg-gray-800 border-gray-700 hover:border-indigo-600'
      }`}
    >
      {/* Day number */}
      <span className="text-xs text-gray-500 font-medium">Day {day}</span>

      {/* Topic */}
      <p className="text-white text-sm font-medium leading-snug line-clamp-2">
        {challenge.topic || challenge.title || 'Challenge'}
      </p>

      {/* Difficulty badge */}
      <span
        className={`mt-auto self-start text-xs px-2 py-0.5 rounded-full border ${
          DIFFICULTY_COLORS[difficulty] || DIFFICULTY_COLORS.medium
        }`}
      >
        {difficulty}
      </span>

      {/* Completed checkmark */}
      {isCompleted && (
        <span className="absolute top-2 right-2 text-indigo-400 text-sm">✓</span>
      )}
    </button>
  );
}
