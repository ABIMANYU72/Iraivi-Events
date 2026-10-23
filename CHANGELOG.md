# Changelog

All notable changes to this project are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/) and commits follow Conventional Commits.

## [Unreleased]

### Changed (zone switcher)

- The golden "Back to Iraivi Events" button is removed from the navbar and the mobile menu (the footer link stays in Zones
  2 and 3). The navbar is now identical in every zone, with one hamburger breakpoint, 1100px.
- A `ZoneSwitcher` sits beside the logo: a golden chevron button that opens a disclosure panel with the three sites
  (Iraivi Events, Milestone Weddings, Weddings), "You are here" on the current one. The sites are in `src/config/zones.ts`.
  The mobile menu gets a "Switch site" section with the same three rows as cards, above "Call us".

### Changed (navbar, home hero and button effects)

- **Navbar:** "Send an Enquiry" is gone from the desktop navbar and the mobile menu in all three zones (Zone 1 keeps
  "Call us"; Zones 2 and 3 keep the golden "Back to Iraivi Events" and "Call us"; the mobile menu is the links, then "Call us",
  then the golden button). "Testimonials" is added between Gallery and Blog and hidden when `ENABLE_TESTIMONIALS` is false.
  The links stay at 15px: the padding tightens first. The hamburger still takes over below 1100px (Zone 1) and 1200px
  (Zones 2 and 3).
- **Home hero:** each zone's hero has one "Send an Enquiry" button (to that zone's `/contactus#enquiry`) under the subline.
- **Button effects:** every button gets an automatic white glow sweep on a 2-second loop through one shared utility,
  `.btn-shine` (`src/styles/motion.css`, tokens `--shine-white` and `--shine-glow`); the old first-view sweep on primary
  buttons and the golden button's own shine are replaced by it. `data-no-shine` opts a `Button` out.
- **CTA banner:** its gold sweep and the gold fill of its button now loop automatically while the banner is on screen
  (`useInView`); hover and focus make the sweep run without a rest. The touch-only "once when scrolled into view" is gone.

### Changed (Gallery redesign: services and carousels)

- **The Gallery is now tied to services.** Each zone has one Gallery page with the zone's services as subtitles and a
  carousel of photos and videos under each; Zone 1 shows Zone 2's and Zone 3's galleries as two groups, drawn by the same
  components from the same data. This replaces the album index, album cards, album pages, filters and masonry; old
  `/gallery/<slug>` addresses redirect (301) to the zone's Gallery, and the sitemap lists only the three `/gallery` routes.
- **Carousel** (`GalleryCarousel`, movement in `src/lib/carousel/engine.ts`): three slides at once with the centre one
  largest, autoplay right to left (one second in the centre, a 700ms ease), cursor scrub with settle and resume, swipe on
  touch, Previous, Next and Pause buttons, arrow keys, the shared Lightbox (now also for videos), and reduced-motion
  behaviour. Only five slides are in the DOM and only `transform` and `opacity` animate.
- **Navbar:** "Gallery" after Projects and before Blog in every zone (desktop and mobile menu), hidden when `ENABLE_GALLERY`
  is false; the tighter link sizing now lasts up to 1536px so seven links fit with air from 1280px up.
- **Data:** `src/content/gallery/services.ts` (the services, editable), one file per service and zone
  (`src/content/gallery/<zone>/<service-id>.ts`), photos dropped in `public/images/gallery/<zone>/<service-id>/` are added
  automatically. The 35 Zone 2 Basic and Premium photos moved into these services with their live-site captions (the Our
  Works tabs are unchanged). `content:check` validates services, files and photo paths.
- Case study pages show "View the gallery" (to the zone's Gallery) instead of "View the full gallery", only when there is
  something to show.

### Added (Gallery, Testimonials and YouTube videos)

- Gallery and Testimonials pages in all three zones, with album pages in Zones 2 and 3, a masonry of album cards, filters
  in the URL, a sticky mini navigation, a lightbox, previous and next album and a shared YouTube player (cover with a
  play button, privacy player after the click, one video at a time). Zone 1 lists the albums and testimonials of both zones.
- Footer: COMPANY is Home, About, Contact, Projects, Gallery, Testimonials; RESOURCES adds Free Enquiry. `ENABLE_GALLERY`
  and `ENABLE_TESTIMONIALS` switch the routes, footer links and sitemap entries.
- Content model: one typed, zod-validated file per album and testimonial, photos discovered from folders, YouTube-only
  videos, covers resolved from the owner's file, a locally cached thumbnail or an ornamental panel.
- Scripts: `npm run media:build`, `npm run media:covers`, `npm run content:check`, `npm run test:e2e:fixtures`.
- The four Zone 2 testimonials moved into the new model (wording unchanged) and the Basic and Premium photos became two
  albums; `src/content/milestone/testimonials.ts` is gone.
- Dev fixtures behind `SHOW_DEV_FIXTURES` (development only), a `frame-src` Content-Security-Policy header, and the
  `--color-video-play` token.
- `@axe-core/playwright` runs on every new page.

### Fixed

- The footer's large faint wordmark and the video duration chip are drawn from CSS `content`, so axe no longer reports
  colour-contrast and label-mismatch violations for decoration.

### Changed (navigation, call to action and enquiry form)

- Navbar and mobile menu in every zone: Home, About, Services, Projects (the `/ourworks` route), Blog, FAQs,
  then `Call us` and `Send an Enquiry` (the zone's `/contactus#enquiry`). The Contact link and the WhatsApp
  button are gone from the bar (the floating WhatsApp button and the mobile call bar stay). Zones 2 and 3 add
  a golden `Back to Iraivi Events` button before `Call us`. The bar turns into the hamburger below 1100px
  (Zone 1) or 1200px (Zones 2 and 3). New tokens: `--color-gold-light`, `--color-gold`, `--color-gold-deep`.
- Heroes in all three zones have no buttons.
- The enquiry form is on the three Contact pages only. Every other page ends with one shared
  `CtaBanner` above the footer (`Book a Free Enquiry Call`, copy in `src/content/<zone>/shared-cta.ts`). The
  "Plan this", "Plan this ceremony" and "Ask about this arrangement" buttons link to the Contact page with
  query parameters, which the form checks against allowed values before filling fields.
- Removed `Zone1Cta`, `MilestoneCta`, `WeddingsCta`, `PrefillButton`, `lib/enquiryPrefill` and the content
  strings that only they used.

### Changed

- All page and section copy in Zones 1, 2 and 3 now matches `docs/Content.md`, with that file's section IDs
  as `data-section` markers. New sections: Zone 1 promise strip, approach, "everything in one place",
  compare, journey, promises and the contact "What happens next" panel; Zone 2 moments, Basic and Premium
  comparison, distance, care, stay and values; Zone 3 styles, planning modes, planning notes, guests,
  "what you can expect" and family. Sections that depend on owner content (team, testimonials, real case
  studies, wedding photos) hide themselves when empty.
- Enquiry form: a thank-you state replaces the form after a successful send, with short helper text under
  the phone and message fields. The thank-you wording is the same in every zone.
- 404 and error pages use the new wording. Blog posts have a lead line, an "In this article" list, one
  shared "Ready to plan?" closing line and "Keep reading" (two related posts). Our Works cards open with
  "Read the story", and case study pages use the new section headings.
- Zone 2 arrangement selector: the result card says "Your selection" and explains that inclusions and cost
  are shared on the call; the price line only shows when the "from" price flag is on.
- A top announcement bar for each zone (empty text hides it).

### Changed (final polish, Phase 5 of `docs/Design_Prompt.md`)

- Print stylesheet; Zone 3 "Sample" ribbon now meets AA contrast (`/weddings` accessibility 96 to 100).
- Removed unused components, styles and tests (`InfoBand`, `CtaBand`, `ProcessSteps`, `ValuesGrid`, `StoryBlock`,
  `TestimonialsStrip`, `WorksPreview`, `ContactDetails`, `MapEmbed`, `NextSteps`) and the unused
  `embla-carousel-react` dependency.
- The Zone 2 hero's slow photo zoom runs on wide screens only.
- Tests: `tests/e2e/phase5.spec.ts` (smoke, navigation, enquiry form in every zone, 320px and 200% zoom, print,
  structure checks).

### Changed (Zone 3 pages, Phase 4 of `docs/Design_Prompt.md`)

- Home, Services, Our Works, About, Contact, Blog and FAQs of the Weddings zone redesigned per section 8, with
  the exact `docs/Content.md` copy and section IDs; one teal contrast band per page.
- New `src/components/weddings/` parts and opt-in variants on shared components; the services-of-interest
  checkboxes in the enquiry form are now toggle chips; `Stagger` accepts per-item delays.
- Tests: `tests/unit/phase4.test.tsx`, `tests/e2e/phase4.spec.ts`; Zone 3 specs updated for the new teal bands.

### Changed (Zone 2 pages, Phase 3 of `docs/Design_Prompt.md`)

- Home, Services, Our Works (gallery), About, Contact, Blog and FAQs of the Milestone Weddings zone redesigned with
  the per-section layouts, real-photo treatments and slow, light-based motion from section 7. Copy, routes, config
  and env are unchanged; every Zone 2 section ID in `docs/Content.md` is present.
- New `src/components/milestone/` parts, `CurtainWipe`, `useScrollProgress` (moved to `motion`), a `tilt` Reveal
  direction and opt-in variants on shared components (medallion "why us", masonry gallery with a richer lightbox,
  counting stats, slide-in testimonials with photos, drop-cap post lead, diya post band, icon sets for FAQ
  categories). The services page gained an FAQ teaser (`z2.services.faq`).
- Priority photos use `fetchPriority="high"` with eager loading (Next 16's recommendation); Zone 2 pages use
  `content-visibility: auto` for sections far below the first screen.
- Tests: `tests/unit/phase3.test.tsx` and `tests/e2e/phase3.spec.ts`; older specs updated for counting stat figures,
  the large phone number on Contact and the new trust-photo frame structure.

### Changed (Zone 1 pages, Phase 2 of `docs/Design_Prompt.md`)

- Home, Services, Our Works (and case study pages), About, Contact, Blog (and posts) and FAQs redesigned with
  per-section layouts, illustrations and motion from `docs/Design_Prompt.md` section 6. Copy, routes, config and
  env are unchanged; every `docs/Content.md` Zone 1 section ID is present as a component or `data-section`.
- New `src/components/zone1/` parts, `PageHero`, and the graphics `TamilNaduMap`, `PinGlow`, `NotebookLotus` and
  `SparkleDots`. Existing components gained opt-in variants only, so Zones 2 and 3 are unaffected.
- Carousels are dependency-free scroll-snap components with pause/play; their button labels are new UI strings in
  `src/content/main/layout.ts`.
- Tests: `tests/unit/phase2.test.tsx` and `tests/e2e/phase2.spec.ts` (section IDs, no horizontal scroll, layout
  shift under 0.05, reduced motion shows everything and loops nothing).

### Changed (global components, Phase 1 of `docs/Design_Prompt.md`)

- Announcement bar (dismissible, deep maroon with gold text), sticky blurred navbar with a sliding active
  underline and a 72 to 56 px shrink that does not shift the page, full-height mobile menu sheet with zone
  cards, restyled buttons (lift, arrow, light sweep), shared card surface with corner ornament, hover lift and
  tilt, section headings with a drawn rule, floating WhatsApp with tooltip and three session pulses, mobile call
  bar that hides over forms, back-to-top button, footer with a drifting lotus watermark, enquiry form with
  floating labels and a drawn thank-you tick (confetti in Zone 3 only), framed images with a Zone 2 scalloped
  crop and a blur-up preview on the hero photo, and a 200 ms page fade.
- New `npm run assets:blur`; `viewportFit: "cover"` so the call bar clears the home indicator on notched phones.

### Added (design foundations, Phase 0 of `docs/Design_Prompt.md`)

- Motion tokens (`src/styles/motion.css`, mirrored in `src/config/motion.ts`), plus radius and shadow tokens.
- Motion primitives in `src/components/motion`: `Reveal`, `Stagger`, `SplitHeading`, `Counter`, `Parallax`,
  `Tilt`, `Marquee`, `DrawPath`, `GlowPulse`, `FloatLoop` and `ScrollProgress`. Content is visible without
  JavaScript, nothing is hidden with reduced motion, loops exist only for people who allow motion and pause
  off screen.
- Graphics kit in `src/components/graphics`: shared lotus, kolam, gradient and grain pieces; the Zone 2 skyline,
  diya, petals, bell, lotus, kalash, mandala and photo frames; the Zone 3 sprig corner, garland, confetti, rings
  and glow; and three illustration scenes. `WaveBand` has soft, scalloped and diagonal variants and
  `ArchFrame` a window variant.
- `/design-lab`: every primitive and graphic on one page (development only, `noindex`, 404 in production).
- Dependencies `motion` and `embla-carousel-react`.
- `docs/owner-checklist.md`: every claim to confirm and every piece of content only the owner can supply.

- Zone 3 (Weddings, `/weddings`):
  - Phase 1: zone shell and navigation, rose gold and deep teal tokens with a maroon fallback for
    `--color-secondary`, a WCAG contrast test for both palettes, sprig and arch ornaments, `ServiceGrid`,
    numbered teal `StepList`, and venue status and service interest fields in the shared enquiry form
    and API.
  - Phase 2: home page with stage cards that prefill the form, service grid, steps, why us, works preview,
    FAQ teaser, teal contrast band and enquiry form.
  - Phase 3: services page (planning modes and Engagement, Wedding and Reception sections).
  - Phase 4: Our Works with two new sample case studies, detail pages, optional gallery, noindex when empty.
  - Phase 5: About and Contact pages with LocalBusiness structured data.
  - Phase 6: Zone 3 blog (four posts) and 15 FAQs with FAQPage data.
  - Phase 7: Zone 3 sitemap routes, config-driven cross-zone links (`src/config/crossZone.ts`) in every
    footer and About page, e2e coverage across all three zones, a Lighthouse run of every page,
    `docs/launch-checklist.md`, and a "Three zones" overview in the README.

- Zone 2 (Milestone Weddings, `/60th-wedding-thirukkadaiyur`):
  - Phase 1: zone shell and navigation, `zoneHref`, flags in `src/config/milestone.ts`, real address and
    social links in the shared contact config, guest-count field in the enquiry form and API,
    `OrnamentHeading`, `StatsStrip`, social icons, asset fetch script and committed images with a
    manifest, and the shared `/privacy-policy` page.
  - Phase 2: home page with the arrangement selector (radio groups, live summary, pricing flag,
    enquiry prefill), gallery preview, testimonials with photos and FAQ teaser.
  - Phase 3: services page with ceremony sections and anchors.
  - Phase 4: Our Works with accessible Basic / Premium tabs (URL state), captioned lazy gallery with
    lightbox, testimonials and a case studies block that stays hidden until real ones exist.
  - Phase 5: About and Contact pages, click-to-load map, LocalBusiness data with the real address.
  - Phase 6: Zone 2 blog (four posts, per-zone blog library) and 15 FAQs with FAQPage data.
  - Phase 7: sitemap and structured data for Zone 2, e2e coverage, Lighthouse report, README and
    architecture notes.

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
