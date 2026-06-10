# CLAUDE.md — Agenda (shared minimal calendar)

## What this project is
A mobile-first shared calendar web app. Date-only events (no times): title + description per date. Month view and week view. Multiple people use it through ONE shared login (gatekeeping only, not per-user identity).

## Source of truth
`resources/calendario-draft.html` is the approved visual + functional draft.
**The build must match it 1:1 in design and behavior.** When in doubt about spacing, color, copy, or interaction — open the draft and copy it. Do not redesign, do not add features beyond this file and STATUS.md.

## Tech stack (fixed)
- Next.js 14+ (App Router) + TypeScript
- Tailwind CSS
- Supabase (Postgres + Auth) — `@supabase/supabase-js` + `@supabase/ssr`
- lucide-react for icons
- Deploy: Vercel
- No component libraries (no shadcn, no MUI). UI is hand-built per the draft.

## Language rules
- English: all code, comments, internal docs, commit messages.
- PT-BR: ALL user-facing strings (exactly as in the draft: "Mês", "Semana", "Novo evento", "Cancelar", "Salvar", "Excluir", "Fechar", "Sem descrição.", "Nenhum evento nesta data.", weekday/month names).

## Design system (extracted from draft — strictly enforced)
- Font: Inter (300/400/500/600) via next/font or Google Fonts. No other fonts.
- Colors: Tailwind gray scale only. white bg, gray-50 page bg, gray-100/200 borders, gray-400 labels, gray-500 small text, gray-600 body, gray-900 headings/primary actions. No other colors.
- Labels: `text-[11px] uppercase tracking-[0.15em] font-semibold text-gray-400`
- Borders 1px; radius `rounded-sm` (buttons/inputs) and `rounded-lg` (cards/sheets/day squares); flat — `shadow-md` ONLY on bottom sheets and FAB.
- App shell: `max-w-md mx-auto` white column on gray-50, `border-x border-gray-100`.
- Key states: today = filled gray-900 square w/ white number; selected day = outlined white square; day with events = whole cell filled gray-100 (gray-50 if outside current month), number font-medium.
- Bottom sheets slide up from bottom with dark overlay (`bg-gray-900/30`), drag-handle bar, 0.25s ease transform.

## Architecture
```
app/
  layout.tsx          # Inter font, shell
  page.tsx            # calendar (protected)
  login/page.tsx      # shared-credential login
components/
  Header.tsx          # title block + prev/next nav
  ViewToggle.tsx      # Mês | Semana segmented control
  MonthGrid.tsx
  WeekList.tsx
  DayPanel.tsx        # framed selected-day list
  EventCard.tsx
  NewEventSheet.tsx
  EventDetailSheet.tsx
lib/
  supabase/client.ts  # browser client
  supabase/server.ts  # server client (cookies)
  events.ts           # CRUD: listByRange, create, remove
middleware.ts         # redirect unauthenticated → /login
resources/            # draft + schema (reference only, not shipped)
```
Client components for the calendar (interactive); server only where needed (auth/session). Keep it simple — no state library, React state is enough.

## Auth model (gatekeeping only)
- One Supabase auth user created manually in the dashboard (email + password). Everyone shares it.
- Login page: email + password fields (PT-BR labels), Supabase `signInWithPassword`, persistent session.
- No signup, no password reset UI, no profiles.
- `middleware.ts` protects everything except `/login`.

## Data model
See `resources/schema.sql`. Single table `events(id, date, title, description, created_at)`. RLS: authenticated role gets select/insert/delete. No update needed in v1 (no edit feature in draft).

## Environment
- Dev machine: WSL2 Ubuntu on Windows. Repo under `~/` like other projects.
- `.env.local`: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Never commit.
- New dedicated Supabase project (do NOT reuse the whatsapp-inbox project).

## Hard rules
1. Parity first: replicate the draft before proposing improvements.
2. Two approved additions beyond the draft (UX safety): inline validation message when saving with empty title, and a confirmation step on Excluir ("Excluir este evento?").
3. Refetch (or optimistically update) after create/delete so all views stay correct. Realtime sync between devices is OUT of v1 scope.
4. Keep STATUS.md updated after every work session.
