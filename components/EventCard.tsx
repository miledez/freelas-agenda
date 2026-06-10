import type { CalendarEvent } from "@/lib/events";

type EventCardProps = {
  event: CalendarEvent;
  onClick: () => void;
};

export default function EventCard({ event, onClick }: EventCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white border border-gray-100 rounded-lg p-4 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200"
    >
      <p className="text-base font-medium text-gray-900 leading-[1.4]">
        {event.title}
      </p>
      {event.description ? (
        <p className="text-sm text-gray-500 leading-[1.6] mt-1">
          {event.description}
        </p>
      ) : null}
    </button>
  );
}
