import DayCard from './DayCard';

export default function CalendarGrid({ challenges }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
      {challenges.map((challenge, idx) => (
        <DayCard key={challenge.id || idx} challenge={challenge} day={idx + 1} />
      ))}
    </div>
  );
}
