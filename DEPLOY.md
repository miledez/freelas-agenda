# Deploy — Agenda

Two services: **Supabase** (database + the shared login) and **Vercel** (hosting).
Do Supabase first — you need its two values for Vercel.

---

## 1. Supabase (database + auth)

1. Go to <https://supabase.com/dashboard> → **New project**.
   - **Name:** `agenda` (a dedicated project — do NOT reuse another one).
   - **Database Password:** generate a strong one and save it (you won't need it for the app, but keep it).
   - **Region:** pick the closest to your users (e.g. **South America (São Paulo)**).
   - Create the project and wait ~1–2 min for it to provision.

2. **Create the table + RLS.** Left sidebar → **SQL Editor** → **New query** →
   paste the entire contents of [`resources/setup.sql`](./resources/setup.sql) → **Run**.
   You should see "Success. No rows returned." (Optionally uncomment the seed
   block at the bottom first to load sample events.)

3. **Create the single shared user.** Left sidebar → **Authentication** →
   **Users** → **Add user** → **Create new user**.
   - Enter the shared **email** + a strong **password**.
   - ✅ Check **Auto Confirm User** (so it can log in immediately).
   - Everyone shares these credentials — there is no signup in the app.

4. **Disable public signups.** Left sidebar → **Authentication** → **Sign In / Providers**
   (or **Providers → Email**) → turn **Allow new users to sign up** **OFF**. Save.

5. **Grab the two values the app needs.** Left sidebar → **Project Settings** →
   **API keys** (and **Data API** for the URL):
   - **Project URL** → this is `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public** key → this is `NEXT_PUBLIC_SUPABASE_ANON_KEY`

   > Use the **anon/public** key, not the `service_role` key. The anon key is
   > meant to ship to the browser; RLS is what protects the data.

### (Optional) Test locally before deploying
```bash
cp .env.local.example .env.local   # then paste the two values
npm install
npm run dev                         # http://localhost:3000 → redirects to /login
```

---

## 2. Vercel (hosting)

1. Go to <https://vercel.com/new> → **Import Git Repository** → select
   **`miledez/freelas-agenda`** (authorize GitHub access if Vercel asks).

2. On the configure screen, Vercel auto-detects **Next.js** (the repo's
   [`vercel.json`](./vercel.json) confirms the framework + São Paulo `gru1`
   region). Leave build/output settings at their defaults.

3. **Add Environment Variables** (expand that section) — add both, for all
   environments (Production / Preview / Development):

   | Name | Value |
   |------|-------|
   | `NEXT_PUBLIC_SUPABASE_URL` | the Project URL from Supabase step 5 |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the anon/public key from Supabase step 5 |

4. Click **Deploy** and wait for the build (~1–2 min). You'll get a
   `https://<project>.vercel.app` URL.

5. **Smoke test on a real phone:** open the URL → you're redirected to
   `/login` → sign in with the shared credentials → check both **Mês** and
   **Semana** views, create an event (FAB **+**), open it, **Excluir** it, then
   refresh to confirm the session persists.

### Later changes
Every push to `main` auto-deploys to Production; pull requests get preview
deployments. If you change env vars in Vercel, redeploy for them to take effect.

---

## Quick reference

| What | Where |
|------|-------|
| Table + RLS SQL | `resources/setup.sql` |
| Env var names | `.env.local.example` |
| Supabase URL / anon key | Supabase → Project Settings → API |
| Vercel env vars | Vercel → Project → Settings → Environment Variables |

If you paste me the two Supabase values (or a deployed URL), I'll help verify
the wiring and run through the parity QA checklist in `STATUS.md`.
