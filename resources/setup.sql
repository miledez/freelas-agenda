-- Agenda — one-shot Supabase setup
-- Paste this entire file into the dedicated "agenda" project's SQL editor and Run.
-- Safe to re-run: uses IF NOT EXISTS / idempotent policy drops.

-- 1) Table -------------------------------------------------------------------
create table if not exists public.events (
  id          uuid primary key default gen_random_uuid(),
  date        date not null,
  title       text not null check (char_length(title) between 1 and 120),
  description text not null default '',
  created_at  timestamptz not null default now()
);

create index if not exists events_date_idx on public.events (date);

-- 2) Row Level Security ------------------------------------------------------
-- Only the authenticated (shared login) role can read/write. No public access.
alter table public.events enable row level security;

drop policy if exists "authenticated can select events" on public.events;
create policy "authenticated can select events"
  on public.events for select
  to authenticated
  using (true);

drop policy if exists "authenticated can insert events" on public.events;
create policy "authenticated can insert events"
  on public.events for insert
  to authenticated
  with check (true);

drop policy if exists "authenticated can delete events" on public.events;
create policy "authenticated can delete events"
  on public.events for delete
  to authenticated
  using (true);

drop policy if exists "authenticated can update events" on public.events;
create policy "authenticated can update events"
  on public.events for update
  to authenticated
  using (true)
  with check (true);

-- 3) Optional seed data ------------------------------------------------------
-- Uncomment to load the sample events from the draft for a quick smoke test.
-- Delete them later from the app (Excluir) or with: truncate public.events;
--
-- insert into public.events (date, title, description) values
--   ('2026-06-03', 'Pagamento aluguel',     'Transferência até 18h'),
--   ('2026-06-09', 'Consulta dentista',      'Clínica no centro, levar documentos'),
--   ('2026-06-09', 'Entrega relatório',      ''),
--   ('2026-06-12', 'Aniversário Ana',        'Comprar presente antes'),
--   ('2026-06-18', 'Manutenção carro',       'Revisão dos 30 mil km'),
--   ('2026-06-25', 'Viagem fim de semana',   'Saída às 7h');
