export default function FeedbackCard({ feedback }) {
  const { score, comment } = feedback;
  const scoreColor =
    score >= 80 ? 'text-green-400' : score >= 50 ? 'text-yellow-400' : 'text-red-400';

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 mt-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold">Feedback</h3>
        <span className={`text-2xl font-bold ${scoreColor}`}>{score}/100</span>
      </div>
      {/* Score bar */}
      <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
        <div
          className={`h-2 rounded-full transition-all duration-700 ${
            score >= 80 ? 'bg-green-500' : score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
          }`}
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="text-gray-300 text-sm leading-relaxed">{comment}</p>
    </div>
  );
}
