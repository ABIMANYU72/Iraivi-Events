# Iraivi Events

Website for **Iraivi Events**, an event management company in Mayiladuthurai / Thirukkadaiyur,
Tamil Nadu (milestone wedding ceremonies and weddings). Domain: iraivievents.in.

This repository currently contains **Zone 1, the main site**. Zone 2 (Milestone Weddings,
`/60th-wedding-thirukkadaiyur/*`) and Zone 3 (Weddings, `/weddings/*`) plug into the same codebase
later. Until they exist, links to those routes return 404, which is expected. See
[docs/architecture.md](docs/architecture.md).

| Route                           | Page                                               |
| ------------------------------- | -------------------------------------------------- |
| `/`                             | Home                                               |
| `/services`                     | Services (two cards: Milestone Weddings, Weddings) |
| `/ourworks`, `/ourworks/[slug]` | Case studies, filter by zone                       |
| `/aboutus`                      | About                                              |
| `/contactus`                    | Contact and enquiry form                           |
| `/blog`, `/blog/[slug]`         | Blog (can be switched off)                         |
| `/faqs`                         | FAQs                                               |

## Stack

- Next.js (App Router), React, TypeScript (strict), `output: "standalone"`
- CSS variables + CSS Modules (no Tailwind), `lucide-react` icons, `next/font`
- zod (validation), pino + pino-roll (logging), nodemailer (enquiry email)
- MDX blog via `next-mdx-remote` + `gray-matter`
- Vitest + React Testing Library, Playwright
- ESLint, Prettier, EditorConfig, Husky, lint-staged, commitlint (Conventional Commits)

## Folder structure

```
src/app/(main)/        Zone 1 routes and layout (data-zone="main")
src/app/api/enquiry/   Enquiry API route
src/app/               root layout, 404/error/global-error, sitemap.ts, robots.ts
src/components/ui/     Button, Container, Section, Heading, Card, Accordion, Gallery, Logo, ornaments/ ...
src/components/layout/ Navbar, MobileMenu, Footer, FloatingWhatsApp, StickyCallBar, TrackingScripts, SiteShell
src/components/sections/ page sections (Hero, ZoneCards, ProcessSteps, WhyUs, CtaBand, ...)
src/components/forms/  EnquiryForm
src/components/seo/    JsonLd
src/content/main/      page copy (home, services, about, contact, faqs, ourworks, blog, enquiry, layout)
src/content/case-studies/  one typed file per case study + index.ts registry
src/content/blog/main/ MDX posts
src/content/media.ts   image slots
src/config/            site, contact, navigation, seo, theme, features
src/lib/               env, logger, seo (buildMetadata), validators, rateLimit, mailer, blog, caseStudies, sitemap, robots, jsonld/
src/styles/            tokens.css (design tokens), globals.css
tests/unit/            Vitest
tests/e2e/             Playwright (runs against a production build)
docs/                  architecture.md, performance.md, zone1-build-pack.md
scripts/               brand asset generator, Lighthouse runner, standalone asset copy
logs/                  runtime logs (gitignored)
```

## Setup

Requires Node.js 22.9 or newer.

```bash
npm install
cp .env.example .env     # then edit the values
npm run dev              # http://localhost:3000
```

In development, with no SMTP settings, submitting the enquiry form succeeds without sending email
(the API logs `enquiry.dev_skip`). Tracking scripts never load in development.

## Scripts

| Script                                      | Purpose                                                                                                                                             |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                               | Dev server                                                                                                                                          |
| `npm run build`                             | Production build (standalone output, then copies static assets into it)                                                                             |
| `npm start`                                 | Run the standalone production server (`.env` is loaded if present)                                                                                  |
| `npm run start:next`                        | Alternative: `next start`                                                                                                                           |
| `npm run lint`                              | ESLint                                                                                                                                              |
| `npm run typecheck`                         | TypeScript check                                                                                                                                    |
| `npm test`                                  | Unit tests (Vitest)                                                                                                                                 |
| `npm run test:e2e`                          | Playwright; builds the app and runs it with a local SMTP sink                                                                                       |
| `npm run lighthouse -- <baseUrl> <path>...` | Lighthouse (mobile) against a running production server                                                                                             |
| `npm run assets:fetch-milestone`            | Download the Zone 2 photos and ornaments from the live site into `public/images/milestone/` and rewrite `src/content/milestone/image-manifest.json` |
| `npm run assets:brand`                      | Regenerate `public/og-default.png` and `src/app/icon.png` from the colour tokens                                                                    |
| `npm run format`                            | Prettier                                                                                                                                            |

For e2e, if Playwright's bundled Chromium is not installed or cannot be downloaded, use an installed
browser: `PLAYWRIGHT_CHANNEL=msedge npm run test:e2e` (or `chrome`).

## Zone 2 (Milestone Weddings)

Lives under `/60th-wedding-thirukkadaiyur` with its own navigation, footer and content. Settings and
flags are in `src/config/milestone.ts`, copy in `src/content/milestone/`. The full guide ("Zone 2:
editing content") is added as the zone is built. The downloaded photos are **committed** to the repo
(`public/images/milestone/`) so builds never depend on the live site; re-run
`npm run assets:fetch-milestone` only to refresh them.

The shared `/privacy-policy` page (`src/content/main/privacy.ts`) is general text; **the owner should
review it before launch**.

## Environment variables

Documented line by line in [.env.example](.env.example). Never commit `.env`. The environment is
validated with zod when the server starts (`src/lib/env.ts`, via `src/instrumentation.ts`); a missing
or malformed value stops the server with a readable message.

| Variable                                                          | Notes                                                                                                                        |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                            | Canonical URLs, sitemap, Open Graph. **Read at build time.**                                                                 |
| `SITE_INDEXABLE`                                                  | `false` (default): every page is `noindex` and `robots.txt` disallows all. Set `true` at deployment. **Read at build time.** |
| `NEXT_PUBLIC_GTM_ID`                                              | Google Tag Manager. GA4 and Clarity are configured inside GTM. Loads in production only.                                     |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_CLARITY_ID`                    | Only used if `DIRECT_GA4` / `DIRECT_CLARITY` are switched on in `src/config/features.ts`                                     |
| `NEXT_PUBLIC_GSC_VERIFICATION`                                    | Search Console verification token                                                                                            |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE` | Required in production (host, user, pass)                                                                                    |
| `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`                          | Where enquiries go, and the sender address                                                                                   |
| `LOG_LEVEL`                                                       | `error`, `warn`, `info` (default), `debug` ...                                                                               |

Variables starting with `NEXT_PUBLIC_` and `SITE_INDEXABLE` are baked in when you run
`npm run build`, so set them before building.

## How to edit content

All copy lives in `src/content`, never in components. Every user-facing string is a
`LocalizedString` (`{ en: "...", ta?: "..." }`); only `en` is filled today and `t()` falls back to
English, so Tamil can be added later without touching components.

| To change                               | Edit this file                                                                                              |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Home page text                          | `src/content/main/home.ts`                                                                                  |
| Services text                           | `src/content/main/services.ts`                                                                              |
| About text                              | `src/content/main/about.ts`                                                                                 |
| Contact page text                       | `src/content/main/contact.ts`                                                                               |
| FAQs                                    | `src/content/main/faqs.ts`                                                                                  |
| Case studies                            | `src/content/case-studies/*.ts` (copy a sample file, set `isSample: false`, register it in `index.ts`)      |
| Blog posts                              | `src/content/blog/main/*.mdx` (copy an existing post)                                                       |
| Testimonials                            | add entries to the `testimonials.items` array in `src/content/main/home.ts` (section appears automatically) |
| Team members                            | add entries to `team.members` in `src/content/main/about.ts` (section appears automatically)                |
| Phone, email, address, hours, map       | `src/config/contact.ts`                                                                                     |
| Navigation                              | `src/config/navigation.ts`                                                                                  |
| Feature switches (blog, sample content) | `src/config/features.ts`                                                                                    |
| Colours and fonts                       | `src/config/theme.ts` and `src/styles/tokens.css` (keep the two in step)                                    |
| Photos                                  | put files in `public/images/` and set the path in `src/content/media.ts`                                    |
| Tracking IDs, SMTP, indexing            | `.env` (see `.env.example`)                                                                                 |

### Blog posts

Each `.mdx` file starts with frontmatter validated at build time:

```yaml
---
title: "..."
description: "..."
date: "2026-10-02" # YYYY-MM-DD
author: "Iraivi Events Team"
tags: ["planning"]
status: "confirmed" # only "confirmed" posts are published
---
```

A post with missing or invalid frontmatter fails `npm run build` with a message naming the file and
the field. Set `ENABLE_BLOG: false` in `src/config/features.ts` to hide the blog completely (routes
404, no nav link, no sitemap entries).

### Case studies

Entries with `consentGiven: false` are never shown or put in the sitemap. Entries with
`isSample: true` show a "Sample" badge and disappear when `SHOW_SAMPLE_CONTENT` is `false`.

## How to add photos

Until photos exist, image slots show an ornamental fallback (no broken images).

1. Copy the file into `public/images/`, for example `public/images/hero.jpg`.
2. Set it in `src/content/media.ts`: `hero: { src: "/images/hero.jpg", alt: "Describe the photo" }`.
3. For a case study gallery, add `images: [{ src: "/images/case-1.jpg", alt: en("...") }]` to the
   case study file. The first image is also used on its card; the gallery section appears
   automatically.

Always write real `alt` text. Images are served through `next/image` and lazy-loaded below the fold.

## Enquiry form and API

`POST /api/enquiry` receives enquiries from the shared `EnquiryForm`. It validates with the same zod
schema as the browser (`src/lib/validators.ts`), sanitises the text, checks a hidden honeypot field
(a filled honeypot gets a silent success and no email), rate limits and then emails the enquiry
through SMTP (`src/lib/mailer.ts`).

- **SMTP.** `SMTP_*` and `ENQUIRY_*` variables. Required when `NODE_ENV=production`.
- **Rate limiting.** 5 submissions per IP per 10 minutes, held in process memory
  (`src/lib/enquiryLimiter.ts`). **Limitation:** counters reset when the server restarts and are not
  shared between processes, so this only protects a single-process Node deployment (which is how
  Hostinger runs the app). Behind a proxy the client IP is read from `X-Forwarded-For`.
- **Logging.** Only the outcome and the form `source` are logged. Phone, email, name and message
  fields are also redacted by the logger as a safety net.

## Logging

`src/lib/logger.ts` (pino). Logs go to `logs/app.<date>.log` and `logs/error.<date>.log`, rotated
daily, keeping 14 files, and also to the console outside production. `logs/` is gitignored. There is
an ESLint `no-console` rule; use the logger instead. Never log personal data.

## Testing

```bash
npm run typecheck && npm run lint && npm test
npm run test:e2e
```

Unit tests cover utilities, validators, the API route (mailer mocked), UI components and content
rules. The Playwright suite runs on desktop and mobile viewports against a production build with a
local SMTP sink, and covers navigation, the enquiry form, SEO tags and the 404 page. Lighthouse
results are in [docs/performance.md](docs/performance.md).

## Deploy to Hostinger (Node.js hosting)

1. Set the environment variables in the Hostinger panel (or create `.env` next to the app). Set
   `NEXT_PUBLIC_SITE_URL=https://iraivievents.in` and `SITE_INDEXABLE=true` **before building**, plus
   the SMTP variables.
2. Install and build on the server (or build locally and upload the result):

   ```bash
   npm ci
   npm run build
   ```

   `output: "standalone"` produces a self-contained server in `.next/standalone`; the `postbuild`
   script copies `.next/static` and `public/` into it.

3. Start command (from the project root, so `logs/` is created there): `npm start`, which runs
   `node --env-file-if-exists=.env .next/standalone/server.js`. Set the app's Node version to 22.9 or
   newer. The port comes from the `PORT` environment variable that Hostinger provides.
4. Check `https://iraivievents.in/robots.txt` and `/sitemap.xml`, submit the sitemap in Search
   Console, and place a test enquiry.

If you upload only the standalone folder, upload `.next/standalone` (which now includes `.next/static`
and `public`) and run `node .next/standalone/server.js` from its parent directory with the same
environment variables.

## Troubleshooting

| Problem                                                        | Fix                                                                                                                                                                                                              |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Server stops at start with "Invalid environment configuration" | Read the listed variables and fix `.env` (SMTP host, user and password are required in production)                                                                                                               |
| Styles or images missing on the standalone server              | Run `npm run build` (the `postbuild` step copies assets), or copy `.next/static` and `public` into `.next/standalone`                                                                                            |
| Pages still say `noindex` after setting `SITE_INDEXABLE=true`  | The value is read at build time; rebuild                                                                                                                                                                         |
| Enquiries do not arrive                                        | Check the SMTP variables, port and `SMTP_SECURE` (`true` for 465, `false` for 587), and `logs/error.*.log` (`enquiry.failed`)                                                                                    |
| "Too many attempts" while testing                              | The limit is 5 per 10 minutes per IP; restart the server to reset it                                                                                                                                             |
| Build fails with "Invalid blog frontmatter"                    | Fix the field named in the message in that `.mdx` file                                                                                                                                                           |
| `/60th-wedding-thirukkadaiyur` or `/weddings` shows 404        | Expected until Zones 2 and 3 are built                                                                                                                                                                           |
| Build fails with "Module not found ... font/google"            | `next/font/google` downloads the fonts during `npm run build`, so the build needs internet access. It is usually a transient network failure: run the build again (downloaded fonts are cached in `.next/cache`) |
| Playwright cannot download Chromium                            | Use `PLAYWRIGHT_CHANNEL=msedge` (or `chrome`)                                                                                                                                                                    |
| `git commit` rejected                                          | Commit messages must follow Conventional Commits, for example `feat: add x`                                                                                                                                      |
