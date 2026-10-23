# Progress: footer links, Gallery, Testimonials and YouTube videos

This file is the working log for the gallery and testimonials build. If it exists, read it and resume at
the first unfinished part. Each part ends with a Conventional Commit.

| Part | Scope                                                             | Status                        |
| ---- | ----------------------------------------------------------------- | ----------------------------- |
| 1    | Footer links (all zones), `ENABLE_GALLERY`, `ENABLE_TESTIMONIALS` | done                          |
| 2    | Data model, media workflow, videos, content checks, fixtures      | done                          |
| 3    | Gallery pages (index, album, case-study links, SEO, sitemap)      | done                          |
| 4    | Testimonials pages                                                | done                          |
| 5    | Tests, axe, Lighthouse, screenshots, docs, the three-pass loop    | done, with one recorded issue |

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

### Part 2: data model, media workflow, videos (done)

- Content model: `src/lib/media/schemas.ts` (zod: albums, videos, testimonials; `defineAlbum`,
  `defineTestimonial`), `src/lib/youtube.ts` (parser: watch, youtu.be, embed, shorts = portrait, live, plain ID,
  everything else rejected), `src/lib/media/{albums,testimonials,covers,manifest,fixtures}.ts` (resolve, visibility,
  sort, filters, counters, workSlug resolver, cover resolution order own -> cached YouTube -> ornamental).
- Albums: one file each in `src/content/gallery/`; `_template.ts` documents every field. Testimonials: one file each
  in `src/content/testimonials/`; `_template.ts` too. The two `*.generated.ts` index files are written by
  `npm run media:build`, so adding a file is enough. I added an optional `order` field to testimonials so the four
  migrated ones keep their original order; and an optional `folder` field to albums, so migrated albums keep their
  existing image paths.
- Scripts: `scripts/build-media-manifest.ts` (`npm run media:build`, runs in `predev` and `prebuild`),
  `scripts/fetch-video-covers.ts` (`npm run media:covers`, by hand, refuses in production, only contacts
  i.ytimg.com), `scripts/content-check.ts` (`npm run content:check`, runs in `prebuild` with `--production`).
- Migration: the four Zone 2 testimonials are in `src/content/testimonials/` with their wording unchanged
  (checked programmatically against the old file); the old `src/content/milestone/testimonials.ts` is deleted;
  the photos moved to `public/images/testimonials/milestone/`; Zone 2 home and Our Works read the new source and
  render the same (`ManifestPicture` now accepts an already-resolved image). The Basic and Premium photos are two
  albums that read the existing paths and captions; the Our Works tabs are untouched.
- Video player: `src/components/gallery/VideoPlayer.tsx` (cover button, red play button drawn as SVG, title and
  duration, iframe from youtube-nocookie only after the click, one video at a time, Watch on YouTube link).
  `--color-video-play` is in `tokens.css` only. CSP header (`frame-src`) in `next.config.ts`.
- Dev fixtures: `src/content/_dev-fixtures/` plus a `/dev-fixtures/[name]` route that draws token-coloured SVGs;
  both answer only in development with `SHOW_DEV_FIXTURES=true`. `parseEnv` rejects `true` in production and
  `content:check --production` fails on it. `.env.example` documents it.
- Tests added: youtube (parser), schemas, covers, media scripts (manifest builder, covers fetch with fetch mocked),
  content check, albums/testimonials logic, VideoPlayer, env. Unit suite: 567 passing (53 files).
- **Discrepancy to report:** the brief says the Basic album has 19 photos and the Premium album 25. The repository
  has 15 and 20 photo files (captions exist for 19 and 25; the missing files never downloaded). The albums list
  the files that exist, exactly as the Our Works tabs already do. I did not invent photos.

### Part 3: Gallery pages (done)

- Routes: `/gallery` (Zone 1, albums of both zones, each card linking to the owning zone's album page),
  `/60th-wedding-thirukkadaiyur/gallery`, `.../gallery/[slug]`, `/weddings/gallery`, `/weddings/gallery/[slug]`.
  `ENABLE_GALLERY=false` gives a 404 on all of them, removes the footer link and the sitemap entries.
- Shared components in `src/components/gallery/`: `GalleryIndexView` (hero, filter pills reusing the sliding-pill
  `CaseStudyFilter`, masonry of `AlbumCard`s, empty state), `AlbumPageView` (breadcrumb, header, "View the project"
  only when the work is visible, sticky `AlbumSubnav` with a sliding underline, videos, photos, previous/next
  album, back to gallery), `PhotoGrid` + `Lightbox` (arrows, Esc, swipe, focus trap and return, counter, caption,
  next photo fetched ahead, grows out of the thumbnail), `MediaImage`, `Breadcrumb`, `CaseStudyMediaLinks`.
- Filters live in the URL (`?type=`, `?event=`, `?zone=` for Zone 1); the canonical stays on the plain path. The pages
  therefore render per request, like Zone 1 Our Works.
- Section IDs (`z1/z2/z3.gallery.*`) are in each zone's `galleryPage.ts`; copy is in `src/content/gallery-copy.ts`.
- SEO: titles and descriptions as specified; album titles are "<album>: Photos and Videos"; BreadcrumbList JSON-LD;
  an empty gallery is noindex. Sitemap: the index plus every visible album, never no-consent, hidden samples or fixtures.
- Case studies (all three zones) show "View the full gallery" and "Read their testimonial" when an album or
  testimonial with that workSlug exists and is visible.
- Checks: typecheck, ESLint and the 567-test unit suite pass. Looked at the pages with the dev fixtures on
  (dev server on a copy of the project, port 3200) at 1440 and 390: fixed a portrait video frame that was wider than
  its player and the arch card's badge position. The thorough tests are in Part 5.

### Part 4: Testimonials pages (done)

- Routes: `/testimonials` (Zone 1, both zones' testimonials), `/60th-wedding-thirukkadaiyur/testimonials`,
  `/weddings/testimonials`. `ENABLE_TESTIMONIALS=false` gives 404 and removes the footer link and sitemap entry.
- `TestimonialsView` + `TestimonialCard`: one large split card each, alternating sides on wide screens, media on
  top on phones. Variants: video (cover and play button, 9:16 frame centred for portrait videos), photo (with a
  quote badge) and none (ornamental panel: lotus in Zones 1 and 2, sprig in Zone 3). Zone frames: rounded (Zone 1),
  arched with a gold border (Zone 2), arched in the rose-gold accent (Zone 3).
- Quote mark outline draws in, cards slide in from alternating sides, the play button pulses once on first view, and
  "View their experience" fills with gold on hover. "View their experience" appears only when the work is visible.
  "Read more" reveals the longer story; "Show more" reveals cards after the sixth without moving anything above it, and
  a `#id` link to a hidden card opens the list and scrolls to it. `scroll-margin` keeps `#id` below the sticky header.
- Filters: event type (and service in Zone 1) in the URL; the event pills hide when there is only one event type
  (the four real Zone 2 testimonials share one). No ratings, counts or Review markup; breadcrumb JSON-LD only.
- Zone 2 shows the four migrated testimonials, with their photos and wording, on the new page.
- Checks: typecheck, ESLint, unit suite. Looked at all three pages at 1440 and 390 with the dev fixtures.

### Part 5: tests, verification and docs (done, one issue recorded)

- Tests added: unit tests for the YouTube parser, schemas, covers, media scripts, content check, album helpers,
  VideoPlayer, env, gallery and testimonial components, sitemap and footer links; Playwright on the production build
  (`tests/e2e/galleryTestimonials.spec.ts`); Playwright against `next dev` with the dev fixtures
  (`tests/e2e-fixtures`, including axe on every new page and state, 1440 and 390).
- Pass 3 (clean clone, `npm ci`, clean `.next`, clean production build, full suite): typecheck and ESLint clean;
  613 unit tests in 56 files pass; `media:build` and `content:check --production` pass; no dev fixture text in the
  production build; 781 production e2e tests pass (23 skipped by design: project-specific desktop or mobile only);
  88 fixtures e2e tests pass (axe: no violations).
- Screenshots reviewed at 1440, 1100, 768 and 390: footer, Gallery index in all three zones, album pages (photos plus
  videos, videos only, photos only), lightbox, Testimonials in all three zones (video, photo and text-only cards),
  empty states (Zone 3 pages as they ship; Zone 1 filtered to a zone with no content), video hover and after-click
  with a landscape and a portrait video. Nothing needed changing after the review.
- Lighthouse: see `docs/performance.md`. Open issue: `/testimonials` (88), Zone 2 gallery (89), both Zone 2 albums (88, 89) and Zone 2 testimonials (89) are 1 to 2 points under the 90 mobile target. Zone 3 pages (94), the contact pages
  (91 to 92) and `/gallery` (90) pass. CLS is 0 everywhere. I did not lower the threshold and did not weaken a test.
  Fixing it needs a CSS-inlining config change that is outside this task.
- Discrepancy to know about: the Basic and Premium Zone 2 albums hold 15 and 20 photos (not 19 and 25): only that many
  files exist in `public/images/milestone/`. The captions for the missing ones exist in the old data; I did not invent
  photos.
- Docs updated: README (adding an album, a testimonial and a YouTube video), Content.md, Design_Prompt.md,
  architecture.md, CHANGELOG.md, owner-checklist.md, `.env.example`, performance.md.

### Redesign: the Gallery tied to services, with carousels (done)

Replaces the album-based Gallery of Parts 2, 3 and 5 above (index, album cards, album pages, filters, masonry). Testimonials,
the video player and cover logic, the footers, heroes, the shared CTA banner and env are unchanged.

- Data: `src/content/gallery/services.ts` (services per zone), one file per service (`src/content/gallery/<zone>/<id>.ts`),
  folder photos discovered by `npm run media:build`; the 35 Zone 2 photos migrated by their live-site captions
  (hall-and-decoration 9, pooja-and-rituals 10, procession-and-temple 6, stay-and-rooms 6, music-and-portraits 4, dining 0).
- Pages: one Gallery per zone; Zone 1 renders the two zones' galleries as groups with the same components. Old album
  addresses redirect with a 301. The navbar has "Gallery" between Projects and Blog in every zone.
- Carousel engine in `src/lib/carousel/engine.ts`, drawn by `GalleryCarousel`; sticky scroll-spy `GalleryNav`.
- Found and fixed while testing: the `html` scroll-padding (5rem) added to the sections' scroll-margin so a followed anchor
  landed too low and the nav picked the section before; slides as `li role="group"` broke the list rule (the slide is now a
  `div role="group"` inside the `li`); slide buttons are named by their content so the visible caption is in the name;
  the dimmed side slides need dark chip text; the "Watch on YouTube" link needed a light colour on the dark viewer.
