# PROGRESS.md — living project log

> Every agent must read this at session start and update it during work (see AGENTS.md → "Progress logging").

## Current task
_None in progress._

## Next steps
1. Add the Facebook URL when the client provides it: set `VITE_FACEBOOK_URL` in `.env` and rebuild. Until then the icon is a clickable placeholder link (`#`, page doesn't jump).
2. Get the new CAC RC number for the LTD from the client. If they want it shown, add it to `lib/company.ts` and the footer.
3. Deploy to Vercel: `vercel.json` is ready (Vite preset, SPA rewrite for the 404 route, asset caching, security headers). Import the repo in Vercel and set `VITE_FACEBOOK_URL` there when available.
4. Optional: replace the two graded template photos with real photos of company projects when available.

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
- The navbar uses its own lockup with 34% larger lettering beside the original emblem. The 404 and footer use the standard lockups.
- Superseded 2026-12-11: Top contact bar removed at the client's request. Contact details stay in the Contact section and footer.
- Restored a compact contact bar above the sticky primary nav, using the existing primary phone, email and maps link. The bar scrolls away to leave room on mobile.
- Applied separate CSS color grades to the two template photos to deepen contrast and preserve the supplied photo assets.
- Use hex values, not `var(--color-brand-*)`, in custom CSS. Tailwind v4 with `@config` doesn't emit those variables.
- Playwright: 2 workers and a 300s webServer timeout. This machine is slow, and more parallel workers make the scroll tests flaky.

## Completed
- 2026-12-11: Spaced out the mobile contact bar with phone and email on the first row and the right-aligned address below a divider. Verified all four Chrome projects and visually checked the 360px header.
- 2026-12-11: Moved the slim contact bar address to the right edge, including on its own row at 360px. Verified in all Chrome viewport projects and visually checked the 360px screenshot.
- 2026-12-11: Enlarged both lines of the navbar wordmark beside the emblem. Verified all four viewport projects in Chrome and visually checked the desktop and 360px headers.
- 2026-12-11: Enlarged the navbar logo, restored the contact bar, removed the location from the post-hero strip and About copy, graded both template photos, and required all six enquiry fields for email and WhatsApp drafts. Verified the build, four viewport projects, focused Google Chrome checks, and mobile screenshots.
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
- 2026-12-11 [codex] Confirmed clean typecheck baseline and updated navbar, post-hero copy and photo presentation — landing components, content.ts, index.css — browser verification pending
- 2026-12-11 [codex] Required all six enquiry fields in both channels, with inline errors, first-invalid focus and draft instructions — EnquiryForm, useEnquiryForm, enquiryService, content.ts — automated coverage pending
- 2026-12-11 [codex] Added checks for contact bar, photo grades, six required fields and full drafts in both channels — e2e/landing.spec.ts — ready to run
- 2026-12-11 [codex] Passed production build with workspace access and started the Chromium suite — vite build, Playwright — Claude in Chrome is unavailable through the browser connection
- 2026-12-11 [codex] Full Playwright run passed 63 tests with one desktop-only skip for the mobile menu case. Checked desktop and Pixel 7 screenshots. Found link wrapping at 900px in Chrome and tightened nav gaps — Header.tsx, e2e/landing.spec.ts — rerun pending
- 2026-12-11 [codex] Visually checked the contact bar and validation messages at 360px, and confirmed the final 900px nav stays on one line in Google Chrome — Chrome screenshots and breakpoint smoke check — passed
- 2026-12-11 [codex] Diagnosed a footer-test scroll race under load and disabled motion for that test before measuring the placeholder click — e2e/landing.spec.ts — production code unaffected
- 2026-12-11 [codex] Final build passed. Chromium rerun passed 62 tests with one expected skip and one footer timing failure. The stabilized footer test passed in all four projects on rerun. Google Chrome passed all 28 focused checks — Playwright and production build — done
- 2026-12-11 [codex] Passed the baseline typecheck and enlarged both lines of the navbar wordmark by 34% using the original vector lettering — JNF_Logo_Header.svg, Header.tsx, e2e/landing.spec.ts — verification pending
- 2026-12-11 [codex] The first Chrome run picked up an older preview on port 4173. Restarted verification with a fresh build and dedicated preview port — Playwright — rerun pending
- 2026-12-11 [codex] Production build passed, the 900px desktop nav fits on one line, and the desktop screenshot shows the larger wordmark — Google Chrome — mobile verification running
- 2026-12-11 [codex] Verified the 360px header screenshot and completed the Chrome suite with 63 passing and one expected skip — Playwright, test-results — done
- 2026-12-11 [codex] Confirmed a clean baseline and aligned the address to the right of the contact bar, including a wrapped mobile row — Header.tsx, e2e/landing.spec.ts — verification pending
- 2026-12-11 [codex] Production build and desktop/tablet right-edge assertions passed — Google Chrome Playwright — mobile checks running
- 2026-12-11 [codex] Visually confirmed the right-aligned address at 360px; Chrome suite finished with 63 passing and one expected skip — Playwright, test-results — done
- 2026-12-11 [codex] Passed baseline typecheck, then replaced the mobile contact bar's automatic wrapping with spaced phone/email columns, a divider and a dedicated address row — Header.tsx, e2e/landing.spec.ts — verification pending
- 2026-12-11 [codex] Production build passed and the 360px Chrome screenshot shows separate, readable contact rows — test-results/contact-bar-mobile-spaced.png — full suite running
- 2026-12-11 [codex] Verified mobile link spacing and no overflow; Chrome suite completed with 63 passing and one expected skip — Playwright — done
