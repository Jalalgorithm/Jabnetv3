# AGENTS.md — JABNET NIGERIA FRONTIER LTD website

Shared instructions for any AI coding agent (Claude Code, Codex, Cursor, Gemini, etc.).
`CLAUDE.md` imports this file. **This file plus `PROGRESS.md` are the source of truth.**

## Start of every session (mandatory)
1. Read this file, then read `PROGRESS.md` from top to bottom.
2. Continue from **"Current task"** / **"Next steps"** in `PROGRESS.md`. Don't restart finished work.
3. Run `npm install` if `node_modules` is missing, then `npx tsc -b` to confirm a clean baseline.

## Progress logging (mandatory, as you work, not only at the end)
Usage limits can stop a session at any moment, so the log must always be current enough to resume from.
- **Before starting a task**, set "Current task" in `PROGRESS.md` (goal, plan, files to touch).
- **After each meaningful step** (a file or component done, a test run, a decision), append one line to the
  log: `- YYYY-MM-DD [agent] what changed — files — result`.
- **When a task finishes**, move it to "Completed", clear "Current task", and update "Next steps".
- Record decisions and their reasons under "Decisions". Record anything blocked or waiting on the client under "Open items".
- Keep entries short and factual. Never delete history; mark wrong entries as superseded.

## Project
Static marketing site (no backend, no auth, no API) for an electrical and mechanical engineering company in Sango Ota, Ogun State.
- Stack: Vite 6, React 18, TypeScript (strict), Tailwind CSS v4 (`@tailwindcss/vite`), React Router v6, Zustand, Playwright.
- Design source: the client's HTML template (rebuilt here). Logo kit, colours: Power Blue `#2957A4`, Frontier Red `#E93338`.
- The registered name is **JABNET NIGERIA FRONTIER LTD**. Never use "LIMITED" or "ENTERPRISES".

## Commands
| Task | Command |
|---|---|
| Dev server | `npm run dev` (http://localhost:5173) |
| Typecheck | `npx tsc -b` |
| Build | `npm run build` |
| E2E tests (desktop/tablet/2× mobile) | `npm run test:e2e` → screenshots in `test-results/screens/` |

**Definition of done:** `npx tsc -b` is clean, `npm run build` succeeds, `npm run test:e2e` passes in all projects,
and the mobile screenshot has been checked visually. Add or adjust e2e tests for any behaviour you change.

## Structure and rules
```
src/
  assets/{brand,images,styles}   logos, photos, index.css (Tailwind import + small custom CSS)
  components/ui                  Button, SectionHeading, Icons (presentational)
  components/shared              ErrorBoundary, Loading, Reveal (scroll animation)
  features/landing/              {components,hooks,services,types,data} + index.ts (public API)
  features/not-found/            404 page
  hooks/                         useScrollY, useMediaQuery, useInView
  lib/company.ts                 ALL company details + social links (single source of truth)
  providers/ routes/ stores/ types/ utils/
e2e/landing.spec.ts              Playwright tests
```
- `.tsx` for components, `.ts` for everything else. **Named exports only.** Config files (vite, playwright, tailwind) are the only exceptions.
- Every route lives in `features/`. There is no `pages/` folder. A feature exposes only what's needed through its `index.ts`.
- Content and copy go in `features/landing/data/content.ts`. Contact details go in `lib/company.ts`. Don't hard-code them in components.
- Style with Tailwind utilities and brand colours from `tailwind.config.js` (`brand-blue`, `brand-red`, `brand-navy` …).
- Gotcha: don't pass `hidden` / `sm:hidden` to `ButtonLink`/`Button`. Their base `inline-flex` wins. Wrap them in a span that has the visibility classes.
- Mobile first. The 900px breakpoint switches to the desktop nav (`min-[900px]:`). Check for no horizontal overflow at 360px.
- Accessibility: keep aria labels and roles. The e2e tests query by role and label.
