# STATUS.md — Agenda

## Current state (2026-06-10)
- Visual draft APPROVED: `resources/calendario-draft.html` (v3).
  Includes: month view (event days = filled cells), week view, framed day panel, new-event sheet (Cancelar/Salvar), event detail sheet (Excluir/Fechar), FAB, overlay dismiss.
- **Scaffold + full code build DONE** (this session):
  - Next.js 14.2 (App Router) + TypeScript + Tailwind v3 + Inter via `next/font`. `npm run build` and `npm run lint` both pass clean.
  - Draft ported 1:1 into the components from CLAUDE.md (Header, ViewToggle, MonthGrid, WeekList, DayPanel, EventCard, NewEventSheet, EventDetailSheet). Same Tailwind classes, same PT-BR copy, same bottom-sheet/overlay behavior.
  - Supabase wired: `lib/supabase/{client,server}.ts` (`@supabase/ssr`), `lib/events.ts` (`listByRange` / `create` / `remove`), `lib/dates.ts` (timezone-safe ISO + PT-BR labels). Calendar fetches per view/period and refetches after create/delete.
  - Auth gate: `/login` (PT-BR, same tokens) + `middleware.ts` (redirects unauthenticated → `/login`, authenticated away from `/login`). Discreet "Sair" logout in the calendar footer.
  - Both approved UX additions in: empty-title inline validation ("Informe um título."), delete confirmation ("Excluir este evento?").
- **Supabase project NOT created yet** — code reads `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` from `.env.local` (see `.env.local.example`). App runs but has no data until the project is created and env filled.

## Next actions (to make it live)
1. Create dedicated Supabase project `agenda`; run `resources/schema.sql`.
2. Auth → create the single shared user; disable public sign-ups.
3. Fill `.env.local`, then `npm run dev` and run the Parity QA checklist below at 375px against the draft.
4. Deploy to Vercel (set the two env vars).

### Note on dependencies
Pinned to Next 14.2.35 (latest patched 14.x). Remaining `npm audit` highs only clear by force-upgrading to Next 16 (breaking) — deferred; out of scope for a "Next.js 14+" build.

## Build plan (execute in order)

### 1. Scaffold
- `npx create-next-app@latest agenda --typescript --tailwind --app --eslint`
- Add `lucide-react`, `@supabase/supabase-js`, `@supabase/ssr`
- Configure Inter via `next/font`; set gray-50 body bg; verify mobile viewport

### 2. Port UI from draft (mock data, no backend)
- Translate the draft's HTML/JS into the components listed in CLAUDE.md
- Keep the draft's mock events array in a temp module to validate parity
- Checkpoint: side-by-side with the draft at 375px — must be visually identical

### 3. Supabase setup
- Create new Supabase project (dedicated; name: `agenda`)
- Run `resources/schema.sql` in SQL editor (table + RLS)
- Dashboard → Auth: create the single shared user (email + strong password)
- Disable public signups (Auth settings)
- Fill `.env.local`

### 4. Wire data
- `lib/events.ts`: listByRange(start, end), create(event), remove(id)
- Replace mock array; fetch on view/period change; update UI after create/delete
- Add the two approved UX additions (empty-title validation, delete confirmation)

### 5. Auth gate
- `/login` page (PT-BR, same design tokens)
- `middleware.ts` session check → redirect to `/login`
- Logout: small "Sair" action (header overflow or footer link — keep discreet)

### 6. Deploy
- Push to GitHub → import to Vercel → set env vars → deploy
- Test on phone (real device): both views, create, detail, delete, login persistence

## Parity QA checklist (final gate)
- [ ] Month grid: 7 cols, D S T Q Q S S labels, 6 rows, h-12 cells
- [ ] Today = dark filled square; selected = outlined; event days = gray-filled cell
- [ ] Day panel framed (border gray-200, rounded-lg), label + cards, empty state text
- [ ] Week view: 7 rows, weekday abbrev + date square, "—" for empty days
- [ ] View toggle + period label updates (month name / week range format)
- [ ] FAB opens new-event sheet pre-filled with selected date
- [ ] Cancelar clears + closes; overlay tap dismisses; Salvar requires title
- [ ] Tapping event card opens detail sheet (date label, title, desc / "Sem descrição.")
- [ ] Excluir asks confirmation, deletes, view refreshes
- [ ] Editar opens the form pre-filled, saves changes, view refreshes
- [ ] All copy PT-BR, identical to draft
- [ ] Login gate works; session survives refresh; direct URL access redirects

## Post-launch additions (2026-06-12)
- Edit event: "Editar" in the detail sheet reuses the event form sheet in edit
  mode; backed by `update()` in `lib/events.ts` + an UPDATE RLS policy
  (`resources/schema.sql` / `setup.sql` — run the policy on the live DB).
- Subtle brand-blue accent from the Freelas App logo on CTAs / active states /
  FAB / today marker; backgrounds stay white. See `tailwind.config.ts`.

## Out of scope (v1)
Times, realtime multi-device sync, per-user accounts, notifications, recurring events.
