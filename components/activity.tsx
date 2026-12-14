import calendar from "@/lib/activity.json";

const dateLabel = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const start = Date.parse(calendar.start);
const monthLabel = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const weeks = Math.ceil(calendar.days.length / 7);
const months = calendar.days.flatMap((_, index) => {
  const date = new Date(start + index * 86400000);
  const week = Math.floor(index / 7);
  // Only show a label when the first of the month fits with room for its name.
  if (date.getUTCDate() !== 1 || week > weeks - 3) return [];
  return [{ week, label: monthLabel.format(date) }];
});

export function Activity() {
  return (
    <div className="calendar">
      <div className="months" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}>
        {months.map(({ week, label }) => (
          <span key={week} style={{ gridColumn: `${week + 1} / span 3` }}>{label}</span>
        ))}
      </div>
      <div className="contributions" role="img" aria-label={`${calendar.total} GitHub contributions between ${calendar.start} and ${calendar.end}`}>
        {calendar.days.map(([count, level], index) => {
          const date = dateLabel.format(start + index * 86400000);
          return <span data-level={level} key={date} title={`${date} · ${count} contribution${count === 1 ? "" : "s"}`} />;
        })}
      </div>
      <div className="calendar-caption"><span>{calendar.total.toLocaleString("en-US")} contributions</span>
        <span>{dateLabel.format(start)} – {dateLabel.format(Date.parse(calendar.end))}</span></div>
    </div>
  );
}
