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
