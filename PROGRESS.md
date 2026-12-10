# PROGRESS.md — living project log

> Every agent must read this at session start and update it during work (see AGENTS.md → "Progress logging").

## Current task
_None in progress._

## Next steps
1. Add the Facebook URL when the client provides it: set `VITE_FACEBOOK_URL` in `.env` and rebuild. Until then the icon is a clickable placeholder link (`#`, page doesn't jump).
2. Get the new CAC RC number for the LTD from the client. If they want it shown, add it to `lib/company.ts` and the footer.
3. Deploy to Vercel: `vercel.json` is ready (Vite preset, SPA rewrite for the 404 route, asset caching, security headers). Import the repo in Vercel and set `VITE_FACEBOOK_URL` there when available.
4. Optional: real photos of company projects to replace the two template images.

## Open items / waiting on client
- Facebook page URL.
- CAC number. The PDF's BN2050364 belongs to the old JABNET NIGERIA ENTERPRISES, so it's not shown.

## Decisions
- No auth/API/React Query: the site is a static landing page (client instruction).
- Enquiry form has no backend: it opens WhatsApp (08023722940) or a mailto with a pre-filled message.
- Services: the PDF's "Nature of Business" list (11 electrical + 2 mechanical items) is grouped into 6 cards.
- Tailwind v4 CSS-first, with the palette in `tailwind.config.js` loaded via `@config`. No PostCSS config needed.
- Hero and About use the 2 template photos. Capabilities uses 2 different free Unsplash photos (no reuse): transformer by American Public Power Association (photo-1509390144018), diesel engine by Ciprian Boiciuc (photo-1523559094051).
- Logo: `src/assets/brand/JNF_Logo_Full*.svg` = the horizontal wordmark with the Primary emblem (text inside the circle), built from the client's logo kit.
- Top contact bar removed at the client's request. Contact details stay in the Contact section and footer.
- Use hex values, not `var(--color-brand-*)`, in custom CSS. Tailwind v4 with `@config` doesn't emit those variables.
- Playwright: 2 workers and a 300s webServer timeout. This machine is slow, and more parallel workers make the scroll tests flaky.

## Completed
- 2026-12-10: Full site built from the client template (all sections, logo kit, PDF contact details,
  name → LTD, footer socials: Instagram/TikTok live, Facebook pending). Mobile-responsive.
  Playwright suite: 51 passing across desktop/tablet/Pixel 7/360px.

## Log
- 2026-12-10 [claude] Scaffolded Vite+React+TS+Tailwind v4+Router v6+Zustand; extracted template photos; copied logo kit — all files — build OK
- 2026-12-10 [claude] Built landing feature (Header, Hero, BrandStrip, About, Services, Capabilities, Approach, Process, CTA, Contact/EnquiryForm, Footer/SocialLinks, FloatingActions) + 404 — src/features/* — tsc clean
- 2026-12-10 [claude] Added Playwright e2e (4 viewports) — e2e/, playwright.config.ts — passing
- 2026-12-10 [claude] Fixed mobile header CTA showing <640px (Button inline-flex overrode hidden; wrapped in span) — Header.tsx — 51 passed
- 2026-12-10 [claude] Added AGENTS.md, CLAUDE.md, PROGRESS.md for agent handoff
- 2026-12-10 [claude] Logo emblem now carries JABNET/NIGERIA FRONTIER text (header + footer + 404); removed top bar; Facebook = clickable dead link; new Unsplash photos in Capabilities; fixed arc colours (var → hex) — Header, Footer, SocialLinks, content.ts, index.css, e2e — 51 passed
- 2026-12-10 [claude] Added vercel.json (SPA rewrite, immutable asset cache, security headers) — vercel.json — JSON valid
