-- Agenda — Supabase schema (run in SQL editor of the dedicated project)

create table public.events (
  id          uuid primary key default gen_random_uuid(),
  date        date not null,
  title       text not null check (char_length(title) between 1 and 120),
  description text not null default '',
  created_at  timestamptz not null default now()
);

create index events_date_idx on public.events (date);

-- RLS: only authenticated (shared login) can read/write. No public access.
alter table public.events enable row level security;

create policy "authenticated can select events"
  on public.events for select
  to authenticated
  using (true);

create policy "authenticated can insert events"
  on public.events for insert
  to authenticated
  with check (true);

create policy "authenticated can delete events"
  on public.events for delete
  to authenticated
  using (true);

create policy "authenticated can update events"
  on public.events for update
  to authenticated
  using (true)
  with check (true);
