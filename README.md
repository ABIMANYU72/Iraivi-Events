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

## Enquiry form and API

`POST /api/enquiry` receives enquiries from the shared `EnquiryForm`. It validates with the same zod
schema as the browser (`src/lib/validators.ts`), sanitises the text, checks a hidden honeypot field
(a filled honeypot gets a silent success and no email), rate limits and then emails the enquiry
through SMTP (`src/lib/mailer.ts`).

- **SMTP.** `SMTP_*` and `ENQUIRY_*` variables in `.env` (see `.env.example`). They are required when
  `NODE_ENV=production`. In development with no SMTP the API skips sending, logs `enquiry.dev_skip`
  (no personal data) and returns success.
- **Rate limiting.** 5 submissions per IP per 10 minutes, held in process memory
  (`src/lib/enquiryLimiter.ts`). **Limitation:** the counters reset when the server restarts and are
  not shared between processes, so this only protects a single-process Node deployment (which is how
  Hostinger runs the app). Behind a proxy the client IP is read from `X-Forwarded-For`.
- **Logging.** Only the outcome and the form `source` are logged. Phone, email, name and message
  fields are also redacted by the logger as a safety net.
