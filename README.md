# Michal Kopčil · portfolio

Three short pages: **Work** (intro, featured project, experience), **UTB Assistant** (case study of my master's thesis, a Czech RAG chatbot) and **About**.

**Stack:** React 19, TypeScript, Vite 8, Tailwind CSS 4 and shadcn/ui-style components (class-variance-authority, Radix Slot, lucide-react), the same setup as the thesis frontend. Each page is prerendered to static HTML at build time and hydrated, so it paints before any JavaScript runs. Switching pages uses a small History API router with the View Transitions API.

## Scripts

| Command           | What it does                                                              |
| ----------------- | ------------------------------------------------------------------------- |
| `npm install`     | Install dependencies (Node 22.12+).                                       |
| `npm run dev`     | Dev server on http://localhost:5173.                                      |
| `npm run build`   | Type-check, build to `dist/` and prerender every page.                    |
| `npm run preview` | Serve the production build on http://localhost:4173.                      |
| `npm run lint`    | ESLint (typescript-eslint, react-hooks, react-refresh).                   |
| `npm run format`  | Prettier with Tailwind class sorting.                                     |
| `npm run deploy`  | Deploy to Vercel production (see `NAVOD.md`).                             |

## Structure

```
src/
  content.ts              All copy, data and page metadata. Edit text here, not in components.
  pages/                  home, case-study, about, not-found
  components/             hero (broadcast frame + ticker), flow (architecture walkthrough),
                          nav, router, demo-media, contact-band, footer, ...
  ui/                     shadcn/ui-style primitives: button, badge
  lib/                    cn (clsx + tailwind-merge), router context and path helpers
  index.css               Tailwind theme tokens, display type, ticker and page-switch motion
  entry-server.tsx        Render-to-string entry used by scripts/prerender.mjs
public/cv/                CV PDFs (EN, CZ)
vercel.json               Build settings, clean URLs, cache and security headers
```

Build output: `dist/index.html`, `dist/utb-assistant.html`, `dist/about.html`, `dist/404.html`. Vercel's `cleanUrls` serves them at `/`, `/utb-assistant` and `/about`.

## Notes

- Motion: one load sequence in the hero (name strap wipes in, ticker rises), the ticker crawl (pauses on hover, focus or its button) and the page switch. All of it is off under `prefers-reduced-motion`.
- The architecture walkthrough follows the WAI-ARIA tabs pattern (arrow keys, Home, End).
- The Content-Security-Policy in `vercel.json` allows only same-origin scripts. Adding analytics or other third-party scripts needs a CSP change.
- Thesis numbers come from the `utb-assistant` repo (`README.md`, `backend/docs/Architecture.md`, `backend/docs/EVAL_RESULTS.md`).
