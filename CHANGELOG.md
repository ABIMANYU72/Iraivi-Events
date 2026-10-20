# Changelog

All notable changes to this project are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/) and commits follow Conventional Commits.

## [Unreleased]

### Added

- Phase 1, foundation: Next.js App Router with TypeScript strict and standalone output, design
  tokens, UI primitives and original SVG ornaments, typed config, zod-validated environment, pino
  logging with rotation and redaction, `t()` / `LocalizedString`, `buildMetadata()`, 404 / error /
  global-error pages, ESLint, Prettier, Husky, commitlint, Vitest, Playwright.
- Phase 2, layout: navbar, accessible mobile menu, footer, floating WhatsApp button, mobile sticky
  call bar, skip link and GTM / Search Console tracking that only loads in production with IDs set.
- Phase 3, enquiry: shared `EnquiryForm`, shared zod schema, rate-limited `/api/enquiry` with
  honeypot and SMTP mailer.
- Phase 4, home page with content-driven sections that hide when empty.
- Phase 5, services page with breadcrumb structured data.
- Phase 6, Our Works: index with zone filter, case study pages, keyboard-accessible gallery,
  consent and sample-content rules.
- Phase 7, About and Contact pages, click-to-load map, LocalBusiness structured data.
- Phase 8, MDX blog with build-time frontmatter validation (four launch posts) and the FAQs page
  with FAQPage structured data and deep links.
- Phase 9, sitemap and robots (`SITE_INDEXABLE`), Playwright e2e suite on desktop and mobile,
  Lighthouse report (`docs/performance.md`), finished README and architecture notes,
  `postbuild` step for the standalone output.
