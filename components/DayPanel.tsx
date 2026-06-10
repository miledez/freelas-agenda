import type { CalendarEvent } from "@/lib/events";
import { eventsOn } from "@/lib/events";
import { dayPanelLabel } from "@/lib/dates";
import EventCard from "@/components/EventCard";

type DayPanelProps = {
  selected: string; // ISO date
  events: CalendarEvent[];
  onOpenDetail: (event: CalendarEvent) => void;
};

export default function DayPanel({
  selected,
  events,
  onOpenDetail,
}: DayPanelProps) {
  const dayEvents = eventsOn(events, selected);

  return (
    <div className="mt-6 border border-gray-200 rounded-lg p-4">
      <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-gray-400">
        {dayPanelLabel(selected)}
      </p>
      <div className="mt-3 flex flex-col gap-3">
        {dayEvents.length === 0 ? (
          <p className="text-sm text-gray-500 leading-[1.6]">
            Nenhum evento nesta data.
          </p>
        ) : (
          dayEvents.map((e) => (
            <EventCard key={e.id} event={e} onClick={() => onOpenDetail(e)} />
          ))
        )}
      </div>
    </div>
  );
}
