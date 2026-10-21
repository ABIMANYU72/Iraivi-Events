# Progress: footer links, Gallery, Testimonials and YouTube videos

This file is the working log for the gallery and testimonials build. If it exists, read it and resume at
the first unfinished part. Each part ends with a Conventional Commit.

| Part | Scope                                                             | Status      |
| ---- | ----------------------------------------------------------------- | ----------- |
| 1    | Footer links (all zones), `ENABLE_GALLERY`, `ENABLE_TESTIMONIALS` | done        |
| 2    | Data model, media workflow, videos, content checks, fixtures      | not started |
| 3    | Gallery pages (index, album, case-study links, SEO, sitemap)      | not started |
| 4    | Testimonials pages                                                | not started |
| 5    | Tests, axe, Lighthouse, screenshots, docs, the three-pass loop    | not started |

## Decisions and notes

- The brief names `docs/design-prompt.md`; the file in the repository is `docs/Design_Prompt.md`.
- Per-part log below: what was done, test results, issues.

## Log

### Part 1: footer links (done)

- `src/config/features.ts`: `ENABLE_GALLERY` and `ENABLE_TESTIMONIALS` (default true).
- `src/config/navigation.ts`: `footerNavigation` (own footer keys per zone), `getFooterLinks(zone, flags)`,
  `isGalleryEnabled`, `isTestimonialsEnabled`. COMPANY: Home, About, Contact, Projects, Gallery,
  Testimonials. RESOURCES: Blog, FAQs, Free Enquiry (`/contactus#enquiry`), and Back to Iraivi Events in
  Zones 2 and 3. Zone-aware hrefs; flags hide Blog, Gallery and Testimonials. The shared Footer is unchanged.
- `docs/Content.md` section 1.8 updated.
- Tests: `tests/unit/footerLinks.test.tsx` (9 tests). Full unit suite: 431 passing.
- Issue: the Gallery and Testimonials links point at routes that arrive in Parts 3 and 4, so they 404
  between these commits.
