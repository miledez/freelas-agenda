// Date helpers and PT-BR labels. All formatting is date-only (no times),
// matching the approved draft. We intentionally derive the ISO string from
// local Y/M/D components instead of Date.toISOString() so a date never shifts
// across a day boundary depending on the device timezone.

export const MONTHS = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

export const WEEKDAYS = [
  "Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado",
];

/** Format a Date as a local "YYYY-MM-DD" string. */
export function iso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Parse a "YYYY-MM-DD" string to a local Date at noon (avoids DST edge shifts). */
export function parseISO(dateStr: string): Date {
  return new Date(`${dateStr}T12:00:00`);
}

export function sameDay(a: Date, b: Date): boolean {
  return iso(a) === iso(b);
}

/** Sunday that starts the week containing `d`. */
export function startOfWeek(d: Date): Date {
  const s = new Date(d);
  s.setDate(d.getDate() - d.getDay());
  s.setHours(0, 0, 0, 0);
  return s;
}

/** The 42 days (6 weeks) rendered by the month grid, starting on Sunday. */
export function monthGridDays(anchor: Date): Date[] {
  const first = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
  const start = new Date(first);
  start.setDate(1 - first.getDay());
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

/** The 7 days of the week starting at `weekAnchor` (a Sunday). */
export function weekDays(weekAnchor: Date): Date[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekAnchor);
    d.setDate(weekAnchor.getDate() + i);
    return d;
  });
}

/** "Junho 2026" */
export function monthLabel(anchor: Date): string {
  return `${MONTHS[anchor.getMonth()]} ${anchor.getFullYear()}`;
}

/** "7–13 Jun" or "29 Jun – 5 Jul" */
export function weekRangeLabel(weekAnchor: Date): string {
  const end = new Date(weekAnchor);
  end.setDate(weekAnchor.getDate() + 6);
  const sameMonth = weekAnchor.getMonth() === end.getMonth();
  if (sameMonth) {
    return `${weekAnchor.getDate()}–${end.getDate()} ${MONTHS[end.getMonth()].slice(0, 3)}`;
  }
  return `${weekAnchor.getDate()} ${MONTHS[weekAnchor.getMonth()].slice(0, 3)} – ${end.getDate()} ${MONTHS[end.getMonth()].slice(0, 3)}`;
}

/** "Terça, 9 de junho" (day-panel label) */
export function dayPanelLabel(dateStr: string): string {
  const d = parseISO(dateStr);
  return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()].toLowerCase()}`;
}

/** "Terça, 9 de junho de 2026" (event-detail label, includes year) */
export function detailDateLabel(dateStr: string): string {
  const d = parseISO(dateStr);
  return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()].toLowerCase()} de ${d.getFullYear()}`;
}
