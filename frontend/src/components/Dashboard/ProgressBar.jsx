export default function ProgressBar({ percent }) {
  const clamped = Math.min(percent, 100);
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-400">Completion</span>
        <span className="text-white font-semibold">{clamped}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-3">
        <div
          className="h-3 rounded-full bg-indigo-600 transition-all duration-700"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
