# Enhancement recommendations

A self-review of the current app (post PR #3) covering UX, UI, layout,
accessibility, and a few optional minimal features. Everything here is
intentionally small and aligned with keeping this a **minimal shared agenda** —
no architectural changes.

Date: 2026-06-12 · Reviewer: build author (self-critique)

**Effort:** S = small (localized), M = medium (a component or two).
**Priority:** High / Med / Low.

---

## A. UX & flow

| # | Observation | Recommendation | Effort | Priority |
|---|---|---|---|---|
| 1 | **`Excluir` has the same visual weight as safe actions** (full-width, large, neutral outline). The lone dark confirm button is also inconsistent now that primaries are blue. | De-emphasize `Excluir` to a small ghost/text+icon button; introduce one restrained **danger red** used *only* on the confirm step's button. | S | **High** |
| 2 | **No "go to today."** Navigating a few months away has no quick return; `selected` also stays on an off-screen date, so no day is outlined in the new month. | Add a subtle **`Hoje`** button in the header; on month change, re-anchor selection sensibly. | S | **High** |
| 3 | **Silent states.** Nothing shows while events load; fetch/save/delete errors only `console.error`. On a flaky phone connection it can look "broken." | Add a light loading hint + a gentle inline error ("Não foi possível salvar."). | M | **High** |
| 4 | **Week view days aren't selectable**; only cards are tappable, and there's no per-day "add here." | Make the week's date square tap to select/jump; keep the FAB pre-fill. | S | Med |

## B. UI & visual design

| # | Observation | Recommendation | Effort | Priority |
|---|---|---|---|---|
| 5 | **Selected-day outline (`gray-300`) is easy to miss** next to the bold blue "today." | Strengthen to a `brand-200/300` ring so selection reads clearly. | S | Med |
| 6 | **Month cells only signal "has events" via a gray fill** — no sense of *how many*. | Add a tiny event **dot (or 2–3 dots)** under the number. Subtle, on-brand. | S–M | Med |
| 7 | **Long descriptions** can stretch cards unevenly. | `line-clamp-2` on card descriptions. | S | Low |

## C. Layout

| # | Observation | Recommendation | Effort | Priority |
|---|---|---|---|---|
| 8 | **`Sair` is a tiny link at the very bottom**, and the FAB floats over that corner — low discoverability + slight overlap. | Move `Sair` into a small header overflow (kebab) menu; keep the column clean. | S | Med |
| 9 | **Sheets don't respect the iOS home-indicator / safe area** — bottom buttons can sit under it on phones. | Add `padding-bottom: env(safe-area-inset-bottom)` to sheets + `viewport-fit=cover`. | S | Med |

## D. Accessibility

| # | Observation | Recommendation | Effort | Priority |
|---|---|---|---|---|
| 10 | **Closed sheets stay in the DOM and focusable** (`aria-hidden` + focusable children = a focus leak); no Esc-to-close; focus doesn't move into an opened sheet. | Gate closed sheets with `inert`; add an Esc handler; move focus to the sheet on open and restore on close. | M | Med |
| 11 | `gray-300` placeholders / `gray-400` labels are **borderline contrast**. | Nudge placeholders to `gray-400`; verify label ratios. | S | Low |

## E. Optional small features (still "minimal agenda")

| Idea | Why | Effort |
|---|---|---|
| **PWA install** (manifest + icons + `theme-color` brand blue) | Phone-first shared tool → "Add to home screen" feels like a real app | M |
| **`Hoje` button** (also #2) | Core calendar nav nicety | S |
| **Event count dots** (also #6) | At-a-glance density without clutter | S–M |

---

## Self-critique summary

**Solid:** faithful 1:1 port of the draft; consistent gray system with a tasteful
single-blue accent; clean component split; working auth gate + CRUD;
timezone-safe dates.

**Weakest area:** *feedback & affordances* — destructive-action hierarchy
(item #1), no loading/error states (#3), no "today" escape hatch (#2), and a few
a11y gaps (#10). None are architectural; all are small, localized fixes.

## Suggested first batch (fast, high-impact)

**#1** (delete hierarchy + danger color), **#2** (`Hoje` + selection re-anchor),
**#3** (loading/error feedback) — roughly half a day, and they remove the most
real friction.
