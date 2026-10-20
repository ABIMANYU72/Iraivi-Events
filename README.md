# Iraivi Events

Website for Iraivi Events (event management, Mayiladuthurai / Thirukkadaiyur, Tamil Nadu).
This repository currently contains **Zone 1, the main site**. See `docs/architecture.md`.

## Stack

Next.js (App Router), TypeScript strict, CSS variables + CSS Modules, zod, pino, nodemailer,
Vitest + React Testing Library, Playwright.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Scripts

| Script                 | Purpose                                                                   |
| ---------------------- | ------------------------------------------------------------------------- |
| `npm run dev`          | Start the dev server                                                      |
| `npm run build`        | Production build (standalone output)                                      |
| `npm start`            | Run the standalone production server                                      |
| `npm run lint`         | ESLint                                                                    |
| `npm run typecheck`    | TypeScript check                                                          |
| `npm test`             | Unit tests (Vitest)                                                       |
| `npm run test:e2e`     | End-to-end tests (Playwright)                                             |
| `npm run assets:brand` | Regenerate `public/og-default.png` and the favicon from the colour tokens |

## Environment variables

See `.env.example`; every variable is documented there.

_(More sections are added as the build progresses.)_
