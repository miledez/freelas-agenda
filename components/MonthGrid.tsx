import type { CalendarEvent } from "@/lib/events";
import { eventsOn } from "@/lib/events";
import { iso, monthGridDays, sameDay } from "@/lib/dates";

const WEEKDAY_LABELS = ["D", "S", "T", "Q", "Q", "S", "S"];

type MonthGridProps = {
  anchor: Date; // any date within the displayed month
  selected: string; // ISO date
  today: Date;
  events: CalendarEvent[];
  onSelect: (dateStr: string) => void;
};

export default function MonthGrid({
  anchor,
  selected,
  today,
  events,
  onSelect,
}: MonthGridProps) {
  const days = monthGridDays(anchor);

  return (
    <>
      <div className="grid grid-cols-7 text-center">
        {WEEKDAY_LABELS.map((label, i) => (
          <span
            key={i}
            className="text-[11px] uppercase tracking-[0.15em] font-semibold text-gray-400 py-2"
          >
            {label}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 border-t border-gray-100">
        {days.map((d, i) => {
          const inMonth = d.getMonth() === anchor.getMonth();
          const dStr = iso(d);
          const has = eventsOn(events, dStr).length > 0;
          const isToday = sameDay(d, today);
          const isSelected = dStr === selected;

          let bg = "";
          if (inMonth) bg = has ? "bg-gray-100 hover:bg-gray-200" : "hover:bg-gray-50";
          else if (has) bg = "bg-gray-50";

          let numClass: string;
          if (isToday) {
            numClass =
              "w-7 h-7 flex items-center justify-center rounded-lg bg-brand-600 text-white text-sm font-medium";
          } else if (isSelected) {
            numClass =
              "w-7 h-7 flex items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-900 text-sm font-medium";
          } else {
            numClass =
              "w-7 h-7 flex items-center justify-center text-sm " +
              (inMonth
                ? has
                  ? "text-gray-900 font-medium"
                  : "text-gray-900"
                : "text-gray-300");
          }

          return (
            <button
              key={i}
              onClick={() => onSelect(dStr)}
              className={
                "h-12 flex items-center justify-center border-b border-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-200 " +
                bg
              }
            >
              <span className={numClass}>{d.getDate()}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
