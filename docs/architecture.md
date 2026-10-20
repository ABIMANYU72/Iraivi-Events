# Architecture

## Overview

One Next.js (App Router) codebase serves three zones. Only Zone 1 (the main site) exists today.

| Zone                  | Path                             | Status  |
| --------------------- | -------------------------------- | ------- |
| 1. Main site          | `/`                              | Built   |
| 2. Milestone Weddings | `/60th-wedding-thirukkadaiyur/*` | Planned |
| 3. Weddings           | `/weddings/*`                    | Planned |

Zone 1 lives in the route group `src/app/(main)/`. Future zones are sibling folders under `src/app/`.
Each zone layout sets `data-zone="<zone>"` on its root element, and `src/styles/tokens.css` overrides
CSS variables per zone. Components never know their zone: nav items, contact info and options are props.

## Decisions

- **Styling: CSS variables + CSS Modules, no Tailwind.** Colours are tokens only (`src/styles/tokens.css`,
  mirrored in `src/config/theme.ts`). Per-zone theming is a plain CSS-variable override, which keeps
  shared components zone-agnostic and avoids a utility-class build step.
- **Content separate from code.** All copy lives in `src/content` as typed TS (or MDX for blog posts).
  Strings use `LocalizedString = { en; ta? }` and the `t()` helper, so Tamil can be added without
  touching components.
- **Config.** Site, contact, navigation, SEO, features and theme live in `src/config`. Secrets only in
  `.env`, validated with zod in `src/lib/env.ts` (`instrumentation.ts` validates once at server start).
- **Logging.** `src/lib/logger.ts` (pino, daily rotation via pino-roll into `/logs`). Phone, email, name
  and message fields are redacted. `no-console` is enforced by ESLint.
- **Output.** `output: "standalone"` for Hostinger Node.js hosting.
- **Rate limiting** is in memory (single process). See the README for the limitation.
- **Blog: `next-mdx-remote/rsc` + `gray-matter`.** Posts are plain MDX files read from `src/content/blog/main` at build time. Frontmatter is validated with zod in `src/lib/blog.ts`; an invalid post throws during `generateStaticParams`, which fails the build with the file and field named. Compared with `@next/mdx`, this keeps posts as content (no route files per post) and lets us filter by `status`, sort, compute reading time and related posts. Posts are pre-rendered; no MDX compilation happens at request time.
- **Case studies** are typed TS files registered in `src/content/case-studies/index.ts`. Visibility rules (`consentGiven`, `isSample` + `SHOW_SAMPLE_CONTENT`) live in one place, `src/lib/caseStudies.ts`, and are used by pages, `generateStaticParams` and the sitemap.
- **Structured data** builders live in `src/lib/jsonld` and are rendered by `components/seo/JsonLd`: LocalBusiness (home, contact), FAQPage (/faqs, built from the same content as the page), Article (posts), BreadcrumbList (inner pages). No Review schema is emitted while testimonials are empty.
- **Sitemap and robots** are built by pure functions (`src/lib/sitemap.ts`, `src/lib/robots.ts`). Each zone adds a builder to `ZONE_BUILDERS` when it exists, so only real routes are listed. `SITE_INDEXABLE=false` makes every page `noindex` and `robots.txt` disallow all.
- **Theming of nested surfaces.** Buttons and focus rings read CSS variables (`--btn-*`, `--focus-color`) set by the global classes `.theme-default` and `.theme-on-primary`. Maroon sections and the footer use `.theme-on-primary`; the enquiry form card resets to `.theme-default`, so it stays readable inside the maroon CTA band.
- **Page chrome** (`SiteShell`) is zone-agnostic: it receives nav items, labels and footer data as props, and a zone layout supplies them and sets `data-zone`.
- **Testing.** Unit tests (Vitest + RTL) cover utilities, validators, the API route, components and content rules. Playwright runs against a production build, with a local SMTP sink (`tests/e2e/smtp-sink.mjs`) so enquiry emails can be asserted, on desktop and mobile viewports.

## Adding a zone

1. Create `src/app/<zone-path>/layout.tsx` that renders `SiteShell` with the zone nav and sets `data-zone`.
2. Add the zone palette override to `src/styles/tokens.css` (the `weddings` override is already stubbed).
3. Add the zone nav to `src/config/navigation.ts` and a builder to `ZONE_BUILDERS` in `src/lib/sitemap.ts`.
4. Put its copy in `src/content/<zone>/` and reuse the components in `src/components`.
