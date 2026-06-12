import type { CalendarEvent } from "@/lib/events";
import { eventsOn } from "@/lib/events";
import { iso, sameDay, weekDays, WEEKDAYS } from "@/lib/dates";
import EventCard from "@/components/EventCard";

type WeekListProps = {
  weekAnchor: Date; // Sunday that starts the week
  today: Date;
  events: CalendarEvent[];
  onOpenDetail: (event: CalendarEvent) => void;
};

export default function WeekList({
  weekAnchor,
  today,
  events,
  onOpenDetail,
}: WeekListProps) {
  return (
    <div className="flex flex-col">
      {weekDays(weekAnchor).map((d, i) => {
        const dStr = iso(d);
        const dayEvents = eventsOn(events, dStr);
        const isToday = sameDay(d, today);

        return (
          <div key={i} className="flex gap-4 py-4 border-b border-gray-100">
            <div className="w-12 shrink-0 text-center pt-0.5">
              <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-gray-400">
                {WEEKDAYS[d.getDay()].slice(0, 3)}
              </p>
              <p
                className={
                  "mt-1 mx-auto w-8 h-8 flex items-center justify-center text-base " +
                  (isToday
                    ? "bg-brand-600 text-white rounded-lg font-medium"
                    : "text-gray-900")
                }
              >
                {d.getDate()}
              </p>
            </div>
            <div className="flex-1 flex flex-col gap-2 min-w-0">
              {dayEvents.length === 0 ? (
                <p className="text-sm text-gray-400 leading-[1.6] pt-2">—</p>
              ) : (
                dayEvents.map((e) => (
                  <EventCard
                    key={e.id}
                    event={e}
                    onClick={() => onOpenDetail(e)}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
