import { useState } from 'react';

const DIFFICULTY_COLORS = {
  easy: 'text-green-400 bg-green-500/10 border-green-700',
  medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-700',
  hard: 'text-red-400 bg-red-500/10 border-red-700',
};

export default function ChallengePanel({ challenge }) {
  const difficulty = (challenge.difficulty || 'medium').toLowerCase();
  const [visibleHints, setVisibleHints] = useState(0);

  const hints = challenge.hints || [];
  const hasMoreHints = visibleHints < hints.length;

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-4">
      {/* Title + badge */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h2 className="text-xl font-bold text-white">{challenge.title}</h2>
          <span
            className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
              DIFFICULTY_COLORS[difficulty] || DIFFICULTY_COLORS.medium
            }`}
          >
            {difficulty}
          </span>
        </div>
        {challenge.topic && (
          <p className="text-indigo-400 text-sm">{challenge.topic}</p>
        )}
      </div>

      {/* Description */}
      <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
        {challenge.description}
      </div>

      {/* Hints */}
      {hints.length > 0 && (
        <div className="mt-2">
          {visibleHints > 0 && (
            <>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Hints
              </p>
              <ul className="space-y-2 mb-3">
                {hints.slice(0, visibleHints).map((hint, i) => (
                  <li key={i} className="text-sm text-gray-400 bg-gray-800 rounded-lg px-3 py-2">
                    {hint}
                  </li>
                ))}
              </ul>
            </>
          )}
          {hasMoreHints && (
            <button
              onClick={() => setVisibleHints((v) => v + 1)}
              className="text-sm text-purple-400 hover:text-purple-300 transition-colors font-medium"
            >
              {visibleHints === 0
                ? `Show Hint (${hints.length} available)`
                : `Show Next Hint (${hints.length - visibleHints} remaining)`}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
