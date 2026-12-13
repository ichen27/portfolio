import calendar from "@/lib/activity.json";

const dateLabel = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const start = Date.parse(calendar.start);

export function Activity() {
  return (
    <div className="calendar">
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
