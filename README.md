# JABNET NIGERIA FRONTIER LTD — Website

Landing page built with Vite + React 18 + TypeScript (strict), Tailwind CSS v4, React Router v6 and Zustand.

## Run
```bash
npm install
cp .env.example .env      # optional
npm run dev               # http://localhost:5173
npm run build && npm run preview
```

## Test (Playwright, desktop/tablet/mobile)
```bash
npx playwright install chromium   # first time only
npm run test:e2e                  # screenshots: test-results/screens/
```

## Editing content
- Company details, phones, email, social links: `src/lib/company.ts`
- Services, nav, process, copy: `src/features/landing/data/content.ts`
- Brand colours/fonts: `tailwind.config.js`
- Facebook: set `VITE_FACEBOOK_URL` in `.env` (until then the icon links to "#")

The enquiry form has no backend: it opens WhatsApp (0802 372 2940) or the visitor's email app with a pre-filled message.
