// Events data access. Thin CRUD over the Supabase `events` table.
// v1 has no edit (see schema.sql / CLAUDE.md), so only list / create / remove.
import { createClient } from "@/lib/supabase/client";

export type CalendarEvent = {
  id: string;
  date: string; // "YYYY-MM-DD"
  title: string;
  description: string;
  created_at: string;
};

export type NewEvent = {
  date: string;
  title: string;
  description: string;
};

/** All events with `date` within [start, end] inclusive, in display order. */
export async function listByRange(
  start: string,
  end: string,
): Promise<CalendarEvent[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .gte("date", start)
    .lte("date", end)
    .order("date", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as CalendarEvent[];
}

export async function create(event: NewEvent): Promise<CalendarEvent> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("events")
    .insert({
      date: event.date,
      title: event.title,
      description: event.description,
    })
    .select()
    .single();
  if (error) throw error;
  return data as CalendarEvent;
}

export async function update(id: string, event: NewEvent): Promise<CalendarEvent> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("events")
    .update({
      date: event.date,
      title: event.title,
      description: event.description,
    })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as CalendarEvent;
}

export async function remove(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw error;
}

/** Events on a single ISO date, from an already-fetched list. */
export function eventsOn(
  events: CalendarEvent[],
  dateStr: string,
): CalendarEvent[] {
  return events.filter((e) => e.date === dateStr);
}
