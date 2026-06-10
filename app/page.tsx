"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";

import Header from "@/components/Header";
import ViewToggle, { type View } from "@/components/ViewToggle";
import MonthGrid from "@/components/MonthGrid";
import WeekList from "@/components/WeekList";
import DayPanel from "@/components/DayPanel";
import NewEventSheet from "@/components/NewEventSheet";
import EventDetailSheet from "@/components/EventDetailSheet";

import { createClient } from "@/lib/supabase/client";
import {
  create,
  listByRange,
  remove,
  type CalendarEvent,
  type NewEvent,
} from "@/lib/events";
import {
  iso,
  monthGridDays,
  monthLabel,
  parseISO,
  startOfWeek,
  weekDays,
  weekRangeLabel,
} from "@/lib/dates";

function firstOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export default function CalendarPage() {
  const router = useRouter();

  // `today` is fixed for the lifetime of the page; everything else is state.
  const [today] = useState<Date>(() => new Date());
  const [view, setView] = useState<View>("month");
  const [current, setCurrent] = useState<Date>(() => firstOfMonth(new Date()));
  const [weekAnchor, setWeekAnchor] = useState<Date>(() =>
    startOfWeek(new Date()),
  );
  const [selected, setSelected] = useState<string>(() => iso(new Date()));

  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [reloadKey, setReloadKey] = useState(0);

  const [newOpen, setNewOpen] = useState(false);
  const [detailEvent, setDetailEvent] = useState<CalendarEvent | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Fetch the events visible in the current view/period.
  const load = useCallback(async () => {
    let start: string;
    let end: string;
    if (view === "month") {
      const days = monthGridDays(current);
      start = iso(days[0]);
      end = iso(days[41]);
    } else {
      const days = weekDays(weekAnchor);
      start = iso(days[0]);
      end = iso(days[6]);
    }
    try {
      const data = await listByRange(start, end);
      setEvents(data);
    } catch (err) {
      console.error("Failed to load events", err);
      setEvents([]);
    }
  }, [view, current, weekAnchor]);

  useEffect(() => {
    load();
  }, [load, reloadKey]);

  function navigate(dir: number) {
    if (view === "month") {
      setCurrent(new Date(current.getFullYear(), current.getMonth() + dir, 1));
    } else {
      const next = new Date(weekAnchor);
      next.setDate(weekAnchor.getDate() + dir * 7);
      setWeekAnchor(next);
    }
  }

  async function handleSave(event: NewEvent) {
    setSaving(true);
    try {
      await create(event);
      setSelected(event.date);
      // Move the active view to contain the new date so it is visible.
      const d = parseISO(event.date);
      if (view === "month") setCurrent(firstOfMonth(d));
      else setWeekAnchor(startOfWeek(d));
      setNewOpen(false);
      setReloadKey((k) => k + 1);
    } catch (err) {
      console.error("Failed to create event", err);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setDeleting(true);
    try {
      await remove(id);
      setDetailEvent(null);
      setReloadKey((k) => k + 1);
    } catch (err) {
      console.error("Failed to delete event", err);
    } finally {
      setDeleting(false);
    }
  }

  function dismissAll() {
    setNewOpen(false);
    setDetailEvent(null);
  }

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  const periodLabel =
    view === "month" ? monthLabel(current) : weekRangeLabel(weekAnchor);
  const overlayActive = newOpen || detailEvent !== null;

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white flex flex-col relative border-x border-gray-100">
      <header className="px-4 pt-6 pb-4">
        <Header
          periodLabel={periodLabel}
          onPrev={() => navigate(-1)}
          onNext={() => navigate(1)}
        />
        <ViewToggle view={view} onChange={setView} />
      </header>

      <main className="flex-1 pb-28">
        {view === "month" ? (
          <section className="px-4">
            <MonthGrid
              anchor={current}
              selected={selected}
              today={today}
              events={events}
              onSelect={setSelected}
            />
            <DayPanel
              selected={selected}
              events={events}
              onOpenDetail={setDetailEvent}
            />
          </section>
        ) : (
          <section className="px-4">
            <WeekList
              weekAnchor={weekAnchor}
              today={today}
              events={events}
              onOpenDetail={setDetailEvent}
            />
          </section>
        )}
      </main>

      <footer className="px-4 pb-6 pt-2 text-center">
        <button
          onClick={signOut}
          className="text-xs text-gray-400 hover:text-gray-600 focus:outline-none"
        >
          Sair
        </button>
      </footer>

      {/* FAB */}
      <button
        onClick={() => setNewOpen(true)}
        className="fixed bottom-6 right-6 md:absolute w-14 h-14 bg-gray-900 text-white rounded-lg flex items-center justify-center shadow-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400"
        aria-label="Novo evento"
      >
        <Plus className="w-5 h-5" />
      </button>

      {/* Overlay */}
      <div
        className={
          "overlay fixed inset-0 bg-gray-900/30 " +
          (overlayActive ? "opacity-100" : "opacity-0 pointer-events-none")
        }
        onClick={dismissAll}
      />

      <EventDetailSheet
        event={detailEvent}
        deleting={deleting}
        onClose={() => setDetailEvent(null)}
        onDelete={handleDelete}
      />

      <NewEventSheet
        open={newOpen}
        date={selected}
        saving={saving}
        onClose={() => setNewOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
