# Awesmart — marketing site

Static marketing site for Awesmart Premium Financial Services. No backend.

- **Stack:** Next.js (App Router, static export), TypeScript, Tailwind v4, Motion, Lenis, Radix.
- **Run:** `npm install && npm run dev` — **Build:** `npm run build` (output in `out/`) — **Test:** `npm test`

## Structure
- `src/content/` — all copy and config (site details, services, FAQs, testimonials, calculators). Edit text here, not in components.
- `src/lib/finance.ts` — pure finance maths (unit tested).
- `src/components/ui/` — primitives (Button, Section, Reveal, SliderField, GrowthChart, Accordion, Logo).
- `src/components/sections/` — page sections. `src/components/hero/` — the money-tree illustration.
- Calculators are config-driven: add an entry to `src/content/calculators.ts` and it gets a workspace tab, its own SEO page, sitemap entry and footer link.

## Calculator maths
Formulas follow the original Awesmart calculators (SIP at start of month with monthly compounding; goals use yearly inflation and lump-sum growth). `src/lib/finance.test.ts` pins results to values produced by the original code, so a refactor cannot silently change an answer.

## Deploy (GitHub Pages)
`.github/workflows/deploy.yml` typechecks, tests, builds and publishes `out/` on every push to `main` (or run it manually from the Actions tab).

One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.

- Default URL is `https://<owner>.github.io/<repo>/`. The workflow sets `NEXT_PUBLIC_BASE_PATH` (`/<repo>`) and `NEXT_PUBLIC_SITE_URL` for you.
- Custom domain: add a repository **variable** `SITE_URL` (e.g. `https://www.awesmart.com`), then set the domain under Settings → Pages. The base path is dropped automatically.
- Plain `<img src>` URLs must go through `asset()` from `src/lib/assets.ts` so they work under a sub-path. `<Link>` is handled by Next.

## Before launch
- Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`).
- Review the disclaimer text with your compliance adviser.
