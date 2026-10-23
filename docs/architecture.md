# Architecture

## Overview

One Next.js (App Router) codebase serves three zones.

| Zone                  | Path                             | Status |
| --------------------- | -------------------------------- | ------ |
| 1. Main site          | `/`                              | Built  |
| 2. Milestone Weddings | `/60th-wedding-thirukkadaiyur/*` | Built  |
| 3. Weddings           | `/weddings/*`                    | Built  |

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

## Content and design layers

- **Content.** `docs/Content.md` is the source of truth for copy. Each section has an ID (for example
  `z2.home.distance`) that is also its `data-section` attribute. New text-led sections are rendered by
  the page-specific components in `src/components/zone1`, `milestone` and `weddings`, which hide themselves when they have nothing to show;
  `FormSplit` and `NextStepper` place the "What happens next" panel beside forms, and `PostParts` holds the lead
  line, table of contents and closing line of blog posts.
- **Design foundations.** Motion tokens are CSS variables in `src/styles/motion.css` (mirrored in
  `src/config/motion.ts`). `src/components/motion` holds the primitives and `src/components/graphics` the
  illustration kit; both use tokens only. Rules: animate only `transform` and `opacity`, declare loops inside
  `(prefers-reduced-motion: no-preference)`, render content visible without JavaScript, pause loops off
  screen. `/design-lab` shows everything and is development only.
- **Shared surfaces.** `src/styles/surfaces.css` holds the global `.card-surface` and `.image-frame`
  classes; components add the class and keep only layout in their own CSS Module. `MotionEnhancer` (mounted in
  `SiteShell`) adds the one-time button sweep and a single delegated listener for card tilt.
- **Header.** `HeaderShell` keeps the sticky frame at a constant 72 px and shrinks only its background and
  contents with transforms (`data-scrolled`), so the page never shifts. The mobile menu wrapper is not
  transformed because it holds a fixed panel.
- **Lazy `motion`.** The `motion` library is imported dynamically by `Counter` and `Parallax`, so it never
  loads on first paint or on touch devices.

## Adding a zone

1. Create `src/app/<zone-path>/layout.tsx` that renders `SiteShell` with the zone nav and sets `data-zone`.
2. Add the zone palette override to `src/styles/tokens.css` (the `weddings` override is already stubbed).
3. Add the zone nav to `src/config/navigation.ts` and a builder to `ZONE_BUILDERS` in `src/lib/sitemap.ts`.
4. Put its copy in `src/content/<zone>/` and reuse the components in `src/components`.

## Zone 2: Milestone Weddings

Zone 2 lives in `src/app/60th-wedding-thirukkadaiyur/` with its own layout (`data-zone="milestone"`,
same palette as Zone 1, so no token overrides). It reuses `SiteShell`, the enquiry API and the shared
UI; everything zone specific arrives through props.

- **Base path.** `MILESTONE_BASE` (`src/config/milestone.ts`) and `zoneHref(zone, path)`
  (`src/lib/zoneHref.ts`) are the only places that know the path. Components never hardcode it.
- **Navigation.** `src/config/navigation.ts` is keyed by zone. `getNavItems(zone)` and
  `isBlogEnabled(zone)` apply the global and the zone blog flags; `backLinks.milestone` is the
  "Back to Iraivi Events" link, passed to the `Navbar`, `MobileMenu` and `Footer` as a prop.
- **Shared component changes** (all optional props, Zone 1 unchanged): `Footer` takes `backLink`,
  `legalLinks`, `description`, `followHeading`, `showHours` and `copyright`, and shows social icons
  from `contact.social`; `EnquiryForm` takes `showGuestCount`, `prefill` and `copy` overrides;
  `SectionHeader` and `WhyUs` take `ornament` and `subheading`; `Gallery` takes captions and `eagerCount`.
- **Enquiry prefill.** `src/lib/enquiryPrefill.ts` dispatches a window event that the form listens
  for, so the arrangement selector and the "Plan this ceremony" buttons can fill the form (ceremony,
  guest count, message), scroll to it and focus it, without sharing React state across server-rendered
  sections. `onlyIfEmpty` stops the selector overwriting a ceremony the visitor already chose.
- **Guest count.** An optional field in the shared zod schema (`guestCount`, one of four options),
  sanitised, included in the email, never logged.
- **Images.** `scripts/fetch-milestone-assets.ts` downloads the live-site images and writes
  `image-manifest.json` (width and height). `ManifestPicture` renders `next/image` from the manifest
  and falls back to an ornament if a file is missing. Files are committed so builds do not depend on
  the live site.
- **Blog.** `getAllPosts(zone)` reads `src/content/blog/<zone>/`; each zone has its own index and
  post pages and its own flag. Posts end with a call-to-action rendered by the page (not written in
  the MDX), so the link is built with `zoneHref`.
- **Case studies.** Zone 2 shows only real (non-sample), consented `milestone` case studies. The
  Zone 1 samples are placeholders for the main site, so none appear in Zone 2 and no detail pages are
  generated until real ones exist.
- **Structured data.** `milestoneBusiness` (LocalBusiness with the real street address, no hours, no
  rating), `milestoneBreadcrumb` (Home, Milestone Weddings, page), FAQPage and Article reuse the
  shared builders, and `milestoneReviews` is gated by `ENABLE_REVIEW_SCHEMA` (off).
- **Sitemap.** `buildMilestoneZoneEntries` is registered in `ZONE_BUILDERS`; it lists the zone pages,
  real case studies and posts, and respects the zone and global blog flags.

## Zone 3: Weddings

Zone 3 lives in `src/app/weddings/` with its own layout (`data-zone="weddings"`). It follows the same
pattern as Zone 2: `WEDDINGS_BASE` and `zoneHref("weddings", ...)` are the only places that know the path,
`getNavItems("weddings")` and `backLinks.weddings` feed the shell, and copy lives in
`src/content/weddings/`.

- **Theme.** `tokens.css` defines a default `--color-secondary` (maroon) and `--color-on-secondary` on
  `:root`, and the `[data-zone="weddings"]` block overrides only accent, accent-text and secondary. A
  `secondary` section variant is the single teal contrast band per page (maroon elsewhere). A Vitest
  contrast test guards both palettes.
- **Decoration.** `SprigDivider`, `SprigMark` and `ArchFrame` (with `ArchFallback`) replace the temple and
  kolam ornaments here. `MediaSlot shape="arch"` renders the arch frame and falls back to the sprig motif
  when a slot has no photo. `SectionHeader` and the sections that use it take a `divider` prop
  (`"ornament"` or `"sprig"`).
- **Shared components with new optional props.** `EnquiryForm` (`showVenueStatus`,
  `showServiceInterest`, plus `copy` and `prefill` for the new fields),
  `OtherServicesBlock` (text optional) and the new `ServiceGrid`.
- **Enquiry fields.** `venueStatus` and `serviceInterest` live in the shared zod schema. Allowed values
  come from `src/content/main/enquiry.ts`; unknown values are rejected; they appear in the email and
  never in the logs.
- **Case studies.** `getWeddingsCaseStudies()` returns consented `weddings` entries, with samples only
  while `SHOW_SAMPLE_CONTENT` is on. The Our Works page is `noindex` (and left out of the sitemap) when it
  has nothing to show.
- **Blog.** `getAllPosts("weddings")` reads `src/content/blog/weddings/`; the global `ENABLE_BLOG` flag
  controls it.
- **Cross-zone links.** `src/config/crossZone.ts` lists, per zone, the footer column ("Our services" in
  Zone 1, "Other services" in Zones 2 and 3) and the "Looking for ..." About block. Layouts and About pages
  read it, so there is no zone-specific logic in components.
- **Sitemap.** `buildWeddingsZoneEntries` is registered in `ZONE_BUILDERS`.

## Zone 1 page design (Phase 2)

The main site's pages are composed from `src/components/zone1/` (page-specific parts) and
`src/components/sections/` (shared ones). Rules that keep the structure predictable:

- **One component per section ID.** Each `z1.*` ID in `docs/Content.md` is rendered by a component that takes
  a `section` prop and writes it to `data-section` (through `Section`'s `dataSection`, or directly). A unit
  test reads `Content.md` and fails if a Zone 1 ID is missing from the source.
- **Variants are opt-in.** Shared components (`ZoneCards`, `WhyUs`, `ServiceGrid`, `FaqTeaser`, `Accordion`,
  `CaseStudyGrid`, `PostCard`, `PostList`, `PostLead`, `PostEndBand`, `CaseStudyFilter`) gained props such as
  `layout="arch"`, `layout="masonry"` or `rich`. Their defaults are unchanged, so Zones 2 and 3 render as before.
- **Server by default.** Pages are server components. Client components are small and only where state or
  observers are needed: the carousels, the filter pill, the scroll-progress lines (`useScrollProgress`), the
  table-of-contents highlighters, the contact stepper and the map card. Import motion and graphics files
  directly, never their index files (see `docs/performance.md`).
- **Motion safety.** Loops and entrance animations are declared only inside
  `@media (prefers-reduced-motion: no-preference)`; reveal-on-scroll never hides content before hydration.
  Parallax and tilt are desktop-with-mouse only.
- **Section data.** Illustration choice for a case study comes from `sceneForSlug()` in
  `src/lib/caseStudyCards.ts`, so a card and its detail page always show the same scene.

## Zone 2 page design (Phase 3)

Zone 2 pages are composed from `src/components/milestone/` (page-specific parts) plus shared sections, following
the same rules as Zone 1 (one component per section ID with a `section` prop, opt-in variants on shared
components, server components by default). Zone 2 specifics:

- **Real photos through the manifest.** Photos come from `src/content/milestone/image-manifest.json` through
  `ManifestPicture`; a gallery caption can exist in both levels, so pages pick the first entry whose photo is in the
  manifest and skip the rest.
- **One closing band.** `MilestoneCta` replaces the old `CtaBand` + `ContactAside` pair on every Zone 2 page (form on
  the right, phone and address on the left, the contact photo as a soft overlay).
- **Scroll-linked parts share a hook.** `useScrollProgress` (in `motion`) drives the Zone 1 stepper and timeline and the
  Zone 2 diya process; reduced motion sets the progress to 1 so everything is simply lit.
- **Deferred rendering.** Sections far below the first screen carry `content-visibility: auto` (a global rule keyed on
  `data-section`, so a section can be added to or removed from the list without touching its component).

## Final polish (Phase 5)

Print rules, 320px reflow and a cross-zone smoke suite are described in the README ("Quality checks"). Components
that pages no longer use were deleted rather than kept. Zone 1 is now built from `src/components/zone1`, Zone 2 from `milestone` and Zone 3 from `weddings`.

## Gallery, Testimonials and videos

- **Content model.** `src/lib/media/schemas.ts` (zod) defines the gallery services, their items (photos and videos) and the
  testimonials. The owner's list of services per zone is `src/content/gallery/services.ts`; each service has one file,
  `src/content/gallery/<zone>/<service-id>.ts`, with an ordered `items` list plus `consentGiven` and `isSample`. Testimonials
  are one file each (`src/content/testimonials/<id>.ts`) with a `zone`. `npm run media:build` writes two generated index
  files so adding a file is enough.
- **Photos are discovered, not only listed.** `scripts/build-media-manifest.ts` reads
  `public/images/gallery/<zone>/<service-id>/` with sharp and writes `src/content/gallery/manifest.json` (size, tiny blur
  preview, captions.json merged), plus the size of every picture a service file points at by `src` (the Zone 2 photos that
  already existed keep their paths). `src/lib/media/gallery.ts` joins the two: listed items first, then folder photos by file
  name, with the service title as the fallback caption. It also indexes the owner's video covers, the cached YouTube covers
  and the testimonial photos.
- **Videos are YouTube only.** `src/lib/youtube.ts` parses a link or ID and decides portrait (Shorts) or landscape. The
  cover is resolved in this order: the owner's file, the thumbnail cached by `npm run media:covers`, an ornamental panel.
  The cache script is run by hand, downloads from `i.ytimg.com` once and refuses to run in a production build, so a
  visitor's browser never asks YouTube for an image. `VideoPlayer` loads nothing from YouTube until the click, then swaps
  the cover for a `youtube-nocookie.com` iframe; one video plays at a time. `next.config.ts` sets `frame-src`.
- **One source for all zones.** Zone 1 renders the two zones' galleries as two groups with the very same
  `GalleryServiceSection` components and data (each group wrapped in its zone's `data-zone` so the frames and accent colours
  match); there are no album pages. Old `/gallery/<slug>` addresses redirect with a 301 (see `redirects()` in
  `next.config.ts`).
- **The carousel.** `src/lib/carousel/engine.ts` is plain TypeScript with no React or DOM: one number (the position in slide
  units, never wrapped), the autoplay phases (dwell, move), scrub, snap, wrap, touch and reduced motion, driven by an
  injected clock so it is unit-tested with fake timers. `GalleryCarousel` draws it by writing CSS variables
  (`--d`, `--s`, `--o`) on the slides each frame, so React re-renders only when another slide becomes the centre; only five
  slides are ever in the DOM. One `requestAnimationFrame` loop runs only while the track is easing, and autoplay is off while
  the carousel is off screen, the tab is hidden or the lightbox is open. `GalleryNav` is the sticky scroll-spy navigation.
- **Visibility.** `consentGiven: false` is never rendered, listed or in the sitemap; `isSample` follows
  `SHOW_SAMPLE_CONTENT`; a service with no visible item is left out. A testimonial's `workSlug` ties it to a case study of
  the same zone; if that case study exists but is hidden, only the button is hidden (never an error, never a link to a 404).
  A case study page shows "View the gallery" only when the Gallery is on and the zone has an item to show.
- **Build checks.** `npm run content:check` (in `prebuild`) fails with the file name for a repeated or invalid service, a
  gallery file for an unknown service or filed in the wrong place, a missing `consentGiven`, an unparsable YouTube value,
  duplicate testimonial ids, a testimonial `workSlug` with no case study in the zone, and named photo, cover or testimonial
  files that are not on disk. It warns about picture folders with no service or no file, a file with `consentGiven: false`
  that has pictures, missing covers and a YouTube ID used twice.
- **Dev fixtures.** `src/content/_dev-fixtures` and the `/dev-fixtures/[name]` image route exist only in development with
  `SHOW_DEV_FIXTURES=true`; the loader sits behind a `NODE_ENV` check the bundler removes in production, `parseEnv` rejects
  `true` in production and `content:check --production` fails on it.
- **Filters** (`?type=`, `?event=`, `?zone=`) live in the URL, so the index and testimonial pages render per request, and
  their canonical stays on the plain path.
