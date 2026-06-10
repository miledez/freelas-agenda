# Agenda

Mobile-first **shared calendar** web app. Date-only events (title + description
per date), with **month** and **week** views. Everyone uses it through one
shared login (gatekeeping only — not per-user identity).

See [`CLAUDE.md`](./CLAUDE.md) for the full spec and design system, and
[`STATUS.md`](./STATUS.md) for the build plan / parity checklist. The approved
visual reference is [`resources/calendario-draft.html`](./resources/calendario-draft.html)
— the build must match it 1:1.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (gray-scale design system, Inter font)
- Supabase (Postgres + Auth) via `@supabase/supabase-js` + `@supabase/ssr`
- lucide-react icons
- Deploy: Vercel

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a dedicated Supabase project named `agenda` and run
   [`resources/schema.sql`](./resources/schema.sql) in the SQL editor (creates
   the `events` table + RLS policies).

3. In the Supabase dashboard:
   - **Auth → Users**: create the single shared user (email + strong password).
   - **Auth → Providers/Settings**: disable public sign-ups.

4. Configure environment variables — copy the example and fill in values from
   the Supabase project (Project Settings → API):

   ```bash
   cp .env.local.example .env.local
   ```

   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

   `.env.local` is git-ignored — never commit it.

5. Run the dev server:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000 — you'll be redirected to `/login` until you sign
   in with the shared credentials.

## Project structure

```
app/
  layout.tsx          Inter font + global shell
  page.tsx            calendar (protected) — month/week, sheets, CRUD wiring
  login/page.tsx      shared-credential login
components/
  Header, ViewToggle, MonthGrid, WeekList, DayPanel,
  EventCard, NewEventSheet, EventDetailSheet
lib/
  supabase/client.ts  browser client
  supabase/server.ts  server client (cookies)
  events.ts           CRUD: listByRange, create, remove
  dates.ts            date helpers + PT-BR labels
middleware.ts         redirects unauthenticated requests → /login
resources/            draft + schema (reference only, not shipped)
```

## Deploy (Supabase + Vercel)

See [`DEPLOY.md`](./DEPLOY.md) for the full click-by-click. In short: create the
Supabase project and run [`resources/setup.sql`](./resources/setup.sql), then
import the repo in Vercel → set `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_ANON_KEY` → deploy. Test on a real phone: both views,
create, detail, delete, and login persistence across refresh.

## Conventions

- **Code / comments / commits:** English.
- **User-facing strings:** PT-BR, exactly as in the draft.
- **Design:** Tailwind gray scale only, Inter only — see `CLAUDE.md`.
