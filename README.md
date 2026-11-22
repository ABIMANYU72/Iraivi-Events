# Iraivi Events

Website for **Iraivi Events**, an event management company in Mayiladuthurai / Thirukadaiyur,
Tamil Nadu (milestone wedding ceremonies and weddings). Domain: iraivievents.in.

This repository contains all three zones: **Zone 1, the main site**, **Zone 2, Milestone Weddings**
(`/60th-wedding-thirukadaiyur/*`) and **Zone 3, Weddings** (`/weddings/*`). See
[docs/architecture.md](docs/architecture.md). All page copy follows [docs/Content.md](docs/Content.md), and
the facts the owner still has to confirm are in [docs/owner-checklist.md](docs/owner-checklist.md).

| Route                           | Page                                               |
| ------------------------------- | -------------------------------------------------- |
| `/`                             | Home                                               |
| `/services`                     | Services (two cards: Milestone Weddings, Weddings) |
| `/ourworks`, `/ourworks/[slug]` | Case studies, filter by zone                       |
| `/aboutus`                      | About                                              |
| `/contactus`                    | Contact and enquiry form                           |
| `/blog`, `/blog/[slug]`         | Blog (can be switched off)                         |
| `/faqs`                         | FAQs                                               |

## Three zones

One codebase, three sections of the site. Each has its own navigation, footer and content folder, and they
share the components, tokens, enquiry API, logger and tests. Internal links are always built with
`zoneHref(zone, path)` (`src/lib/zoneHref.ts`).

| Zone                 | Path                          | What it is                                      | Settings                            | Content                  |
| -------------------- | ----------------------------- | ----------------------------------------------- | ----------------------------------- | ------------------------ |
| 1 Main site          | `/`                           | Brand, general queries, the two service cards   | `src/config/site.ts`, `features.ts` | `src/content/main/`      |
| 2 Milestone Weddings | `/60th-wedding-thirukadaiyur` | 60th, 70th and 80th ceremonies at Thirukadaiyur | `src/config/milestone.ts`           | `src/content/milestone/` |
| 3 Weddings           | `/weddings`                   | Weddings, engagements and receptions            | `src/config/weddings.ts`            | `src/content/weddings/`  |

Zones link to each other through `src/config/crossZone.ts` (the "Other services" footer column and the
"Looking for ..." blocks on the About pages), and every zone 2 and 3 page has a "Back to Iraivi Events"
link. Zone 3 turns on rose gold and deep teal accents with `data-zone="weddings"`; Zones 1 and 2 keep the
gold palette. Before launch, follow [docs/launch-checklist.md](docs/launch-checklist.md).

## Stack

- Next.js (App Router), React, TypeScript (strict), `output: "standalone"`
- CSS variables + CSS Modules (no Tailwind), `lucide-react` icons, `next/font`
- `motion` for a few client-side effects (see Design system) (the carousels are small CSS scroll-snap components, so no carousel library is installed)
- zod (validation), pino + pino-roll (logging), nodemailer (enquiry email)
- MDX blog via `next-mdx-remote` + `gray-matter`
- Vitest + React Testing Library, Playwright
- ESLint, Prettier, EditorConfig, Husky, lint-staged, commitlint (Conventional Commits)

## Folder structure

```
src/app/(main)/        Zone 1 routes and layout (data-zone="main")
src/app/60th-wedding-thirukadaiyur/  Zone 2 routes and layout (data-zone="milestone")
src/app/weddings/      Zone 3 routes and layout (data-zone="weddings")
src/app/api/enquiry/   Enquiry API route
src/app/               root layout, 404/error/global-error, sitemap.ts, robots.ts
src/components/ui/     Button, Container, Section, Heading, Card, Accordion, Gallery, Logo, ornaments/ ...
src/components/layout/ Navbar, MobileMenu, Footer, FloatingWhatsApp, StickyCallBar, TrackingScripts, SiteShell
src/components/weddings/ Zone 3 sections (hero with arch image, stage cards)
src/components/milestone/ Zone 2 sections (hero, arrangement selector, gallery tabs, ...)
src/components/sections/ shared page sections (Hero, PageHero, ZoneCards, WhyUs, ServiceGrid, FaqTeaser, SectionHeader, ...)
src/components/motion/ motion primitives (Reveal, Stagger, Counter, Parallax, Tilt, Marquee, DrawPath, ...)
src/components/graphics/ illustration kit (skyline, diya, scenes, garland, Tamil Nadu map, pin glow, ...)
src/components/milestone/ Zone 2 page parts (hero with arch window, ceremony cards, moments ribbons, diya process, arrangement ticket, compare, ceremony blocks, care timeline, stay mosaic, ...)
src/components/contact/ shared Contact page layout (form card and equal-height maroon details panel, the illustrated "What happens next" section, map)
src/components/zone1/ Zone 1 page parts (approach, process timeline and stepper, works carousel, journey, values, contact cards, FAQ groups, ...)
src/app/design-lab/    /design-lab review page (development only)
src/components/forms/  EnquiryForm
src/components/seo/    JsonLd
src/content/weddings/  Zone 3 copy, FAQs, gallery, testimonials
src/content/milestone/  Zone 2 copy, gallery, packages, testimonials, image manifest
src/content/main/      page copy (home, services, about, contact, faqs, ourworks, blog, enquiry, layout)
src/content/case-studies/  one typed file per case study + index.ts registry
src/content/gallery/   one typed file per gallery album, manifest.json (generated), _template.ts
src/content/testimonials/ one typed file per testimonial, _template.ts
src/content/_dev-fixtures/ labelled fake albums and testimonials (development only)
src/components/gallery/ gallery, album, lightbox, video player and testimonial components
src/lib/media/         album and testimonial schemas, loaders, covers, filters (zod)
public/images/gallery/<zone>/<album>/  album photos (drop files here)
public/images/video-covers/  own covers per zone and cached YouTube covers (_youtube/)
public/images/testimonials/<zone>/  testimonial photos
src/content/blog/<zone>/ MDX posts (main, milestone)
src/content/media.ts   image slots
src/config/            site, contact, navigation, seo, theme, features
src/lib/               env, logger, seo (buildMetadata), validators, rateLimit, mailer, blog, caseStudies, sitemap, robots, jsonld/
src/styles/            tokens.css (design tokens), motion.css (motion tokens), globals.css
tests/unit/            Vitest
tests/e2e/             Playwright (runs against a production build)
tests/e2e-fixtures/    Playwright for the gallery and testimonials with the dev fixtures (runs against next dev)
docs/                  Content.md (all copy), Design_Prompt.md, owner-checklist.md, architecture.md, performance.md, build packs
scripts/               brand asset generator, Lighthouse runner, standalone asset copy, media manifest, YouTube cover cache, content check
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

| Script                                      | Purpose                                                                                                                                                                                                                                                              |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                               | Dev server                                                                                                                                                                                                                                                           |
| `npm run build`                             | Production build (standalone output, then copies static assets into it)                                                                                                                                                                                              |
| `npm start`                                 | Run the standalone production server (`.env` is loaded if present)                                                                                                                                                                                                   |
| `npm run start:next`                        | Alternative: `next start`                                                                                                                                                                                                                                            |
| `npm run lint`                              | ESLint                                                                                                                                                                                                                                                               |
| `npm run typecheck`                         | TypeScript check                                                                                                                                                                                                                                                     |
| `npm test`                                  | Unit tests (Vitest)                                                                                                                                                                                                                                                  |
| `npm run test:e2e`                          | Playwright; builds the app and runs it with a local SMTP sink                                                                                                                                                                                                        |
| `npm run lighthouse -- <baseUrl> <path>...` | Lighthouse (mobile) against a running production server                                                                                                                                                                                                              |
| `npm run assets:fetch-milestone`            | Download the Zone 2 photos and ornaments from the live site into `public/images/milestone/` and rewrite `src/content/milestone/image-manifest.json`                                                                                                                  |
| `npm run assets:blur`                       | Add the tiny blurred previews to `src/content/milestone/image-manifest.json` (run after adding photos)                                                                                                                                                               |
| `npm run assets:brand`                      | Regenerate `public/og-default.png` from the colour tokens                                                                                                                                                                                                            |
| `npm run icons`                             | Regenerate the favicon, `src/app/icon.png`, `src/app/apple-icon.png` and the manifest icons in `public/icons/` from `public/images/logos/iraivi-events-emblem.png` (uses `sharp`; every size is the whole emblem, ring and lettering, with the cream margin trimmed) |
| `npm run media:build`                       | Read the media folders and write `src/content/gallery/manifest.json` and the generated album and testimonial indexes. Runs before `dev` and `build`.                                                                                                                 |
| `npm run media:covers`                      | Cache the YouTube thumbnail of every video once (by hand; never in a build). Needs the network.                                                                                                                                                                      |
| `npm run content:check`                     | Check the albums and testimonials and fail with a message that names the file. Runs before `build` (with `--production`).                                                                                                                                            |
| `npm run test:e2e:fixtures`                 | Playwright for the gallery and testimonials with the dev fixtures, against `next dev` (stop any other `next dev` first)                                                                                                                                              |
| `npm run format`                            | Prettier                                                                                                                                                                                                                                                             |

For e2e, if Playwright's bundled Chromium is not installed or cannot be downloaded, use an installed
browser: `PLAYWRIGHT_CHANNEL=msedge npm run test:e2e` (or `chrome`).

## Zone 2 (Milestone Weddings)

Lives under `/60th-wedding-thirukadaiyur` (zone key `milestone`) with its own navigation, footer and
content. Zone 1 links to it from `/services` and the footer; Zone 2 has a "Back to Iraivi Events"
link. It reuses the Zone 1 components, tokens, logger, env validation and enquiry API.

| Route                                               | Page                                                                                                             |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `/60th-wedding-thirukadaiyur`                       | Home (arrangement selector, gallery preview, testimonials, FAQ teaser, enquiry)                                  |
| `/60th-wedding-thirukadaiyur/services`              | Three ceremony sections (`#shashtiabdapoorthi`, `#bheema-ratha-shanthi`, `#sathabhishekam`), arrangement options |
| `/60th-wedding-thirukadaiyur/ourworks`              | Basic / Premium photo gallery tabs (`?service=basic\|premium#gallery`), testimonials, case studies               |
| `/60th-wedding-thirukadaiyur/ourworks/[slug]`       | Real milestone case studies (none yet, so none are generated)                                                    |
| `/60th-wedding-thirukadaiyur/aboutus`, `/contactus` | About, Contact                                                                                                   |
| `/60th-wedding-thirukadaiyur/blog`, `/blog/[slug]`  | Four posts                                                                                                       |
| `/60th-wedding-thirukadaiyur/faqs`                  | 15 FAQs in four groups                                                                                           |
| `/privacy-policy`                                   | Shared privacy page, linked from both zone footers                                                               |

Internal links are built with `zoneHref(zone, path)` (`src/lib/zoneHref.ts`); components never hardcode
the base path (`MILESTONE_BASE` in `src/config/milestone.ts`).

### Flags and settings (`src/config/milestone.ts`)

| Setting                | Default        | Effect                                                                                                                                                   |
| ---------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SHOW_TRUST_STATS`     | `true`         | "15+ Years, 250+ Ceremonies, 100% Satisfaction" strip (home, About)                                                                                      |
| `SHOW_GOOGLE_RATING`   | `true`         | "Google 4.8 ★" badge in the hero                                                                                                                         |
| `ENABLE_REVIEW_SCHEMA` | `false`        | Emits Review markup for the testimonials. Leave off: Google does not show stars for a business's own testimonials. No `AggregateRating` is ever emitted. |
| `ENABLE_BLOG`          | `true`         | Zone 2 blog on/off (the global `ENABLE_BLOG` in `features.ts` must also be on)                                                                           |
| `pricing.display`      | `"on-request"` | `"on-request"` shows "Price shared on call"; `"from"` shows "Packages start from ₹90,000..." using `pricing.startingFrom`                                |
| `showHours`            | `false`        | Hours are not published for Zone 2, so they are hidden                                                                                                   |

### Zone 2: editing content

| To change                                                    | Edit                                                                                                                  |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Page text                                                    | `src/content/milestone/*.ts`                                                                                          |
| Trust numbers, Google rating, pricing display, review schema | `src/config/milestone.ts`                                                                                             |
| Package options and inclusions                               | `src/content/milestone/packages.ts` (fill `inclusions` and they appear under the selector automatically)              |
| Gallery photos and captions                                  | `src/content/milestone/gallery.ts` and files in `public/images/milestone/gallery/`                                    |
| Testimonials                                                 | `src/content/milestone/testimonials.ts`                                                                               |
| Case studies                                                 | add files in `src/content/case-studies/` with `zone: "milestone"`, `isSample: false`, and register them in `index.ts` |
| FAQs                                                         | `src/content/milestone/faqs.ts`                                                                                       |
| Blog                                                         | `src/content/blog/milestone/*.mdx` (same frontmatter rules as the main blog)                                          |
| Phone, address, social                                       | `src/config/contact.ts`                                                                                               |
| Privacy text                                                 | `src/content/main/privacy.ts`                                                                                         |

The public Gmail address on the old site is **not** shown; the site shows `hello@iraivievents.in`, so
make sure that mailbox exists or change `email` in `src/config/contact.ts`. Enquiries are delivered to
`ENQUIRY_TO_EMAIL`, which can be any private address. Pick one Instagram handle for the whole brand
when you can. No new environment variables are needed for Zone 2.

### How the asset fetch works

`npm run assets:fetch-milestone` (`scripts/fetch-milestone-assets.ts`) downloads the photos and
ornaments from `https://iraivievents.in/assets/` into `public/images/milestone/` and
`public/svg/milestone/`, reads each image's size with `sharp`, and writes
`src/content/milestone/image-manifest.json`. Components read the size from that manifest, so
`next/image` always has width and height. If a download fails the script logs a warning and
continues; a file missing from the manifest renders the ornamental fallback, never a broken image
(gallery entries without a file are skipped). The downloaded files are **committed** to the repo
(about 6 MB) so builds never depend on the live site. Re-run the script only to refresh them. Nine
gallery images listed in the content spec (Basic 16 to 19, Premium 07 and 22 to 25) return 404 on the
live site, so the gallery shows 15 Basic and 18 Premium photos; drop the missing files into
`public/images/milestone/gallery/<level>/NN.webp` and add them to the manifest (or re-run the script)
when they are available.

### Privacy policy

`/privacy-policy` is general text. **The owner should review it before launch.**

## Zone 3 (Weddings)

Lives under `/weddings` (zone key `weddings`). Rose gold (`--color-accent`, decorative only), dark rose
(`--color-accent-text`, for text) and deep teal (`--color-secondary`, step numbers, badges, icon fills and
one contrast band per page) are applied through `data-zone="weddings"` in `src/styles/tokens.css`.
Outside Zone 3, `--color-secondary` falls back to maroon. No new environment variables are needed.

| Route                                             | Page                                                                                                      |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `/weddings`                                       | Home (stage cards that prefill the form, service grid, steps, why us, works preview, FAQ teaser, enquiry) |
| `/weddings/services`                              | Three planning modes, Engagement / Wedding / Reception sections (`#engagement`, `#wedding`, `#reception`) |
| `/weddings/ourworks`, `/weddings/ourworks/[slug]` | Wedding case studies (three samples for now) and an optional gallery                                      |
| `/weddings/aboutus`, `/weddings/contactus`        | About, Contact                                                                                            |
| `/weddings/blog`, `/weddings/blog/[slug]`         | Four posts                                                                                                |
| `/weddings/faqs`                                  | 15 FAQs in four groups                                                                                    |

What Zone 3 deliberately does **not** have: testimonials (the section appears when you add real ones),
ratings, prices (`pricing.display` is `"on-request"`), statistics or client names. Every image slot shows an
arch-shaped fallback until you add photos.

The enquiry form in Zone 3 adds a venue select and a "services you are interested in" checkbox group (plus
the guest count from Zone 2). They are validated against the allowed values on the client and the server,
sanitised, included in the email and never logged.

### Zone 3: editing content

| To change                                        | Edit                                                                                                                  |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Page text                                        | `src/content/weddings/*.ts`                                                                                           |
| Pricing display, review schema, WhatsApp message | `src/config/weddings.ts`                                                                                              |
| Rose gold and teal colours                       | `src/config/theme.ts` and `src/styles/tokens.css`                                                                     |
| Photos                                           | files in `public/images/` and paths in `src/content/media.ts` (`weddings.hero`, `weddings.about`, `weddings.stage.*`) |
| Gallery                                          | `src/content/weddings/gallery.ts`                                                                                     |
| Testimonials                                     | `src/content/weddings/testimonials.ts` (section appears automatically)                                                |
| Case studies                                     | files in `src/content/case-studies/` with `zone: "weddings"` (set `isSample: false`) and register them in `index.ts`  |
| FAQs                                             | `src/content/weddings/faqs.ts`                                                                                        |
| Blog                                             | `src/content/blog/weddings/*.mdx`                                                                                     |
| Phone, address, social                           | `src/config/contact.ts`                                                                                               |
| Cross-zone links                                 | `src/config/crossZone.ts`                                                                                             |

The service descriptions and the "Why families choose us" points are written as plausible commitments.
**The owner must check each one is true to how the business works before launch.**

## Gallery, Testimonials and videos

Every zone has one Gallery page (`/gallery`, `/60th-wedding-thirukadaiyur/gallery`, `/weddings/gallery`) and a
Testimonials page. **The Gallery is tied to services.** Zones 2 and 3 list their services as subtitles (Zone 2: Hall and
Decoration, Pooja and Rituals, Procession and Temple, Stay and Rooms, Dining, Music and Family Portraits; Zone 3: Venue and
Hall, Decoration and Stage, Catering, Photography and Videography, Guest Welcome and Stay, On-the-day Coordination), and
under each one is a carousel of that service's photos and videos. Zone 1 shows Zone 2's gallery and Zone 3's gallery, one
after the other and grouped, drawn by the same components from the same data, so a photo is published once. There are no
album pages (an old `/gallery/<slug>` address redirects with a 301 to that zone's Gallery). The navbar and the footer link to
the Gallery and the Testimonials. Switch them off in `src/config/features.ts` with `ENABLE_GALLERY` and
`ENABLE_TESTIMONIALS` (default `true`): the routes return 404 and the links and sitemap entries go away.

Nothing is shown without consent: a gallery file or testimonial with `consentGiven: false` is never rendered, listed or put
in the sitemap. `isSample: true` items follow `SHOW_SAMPLE_CONTENT` and show a "Sample" badge. A service with nothing
visible is left out of the page. Zone 3 has no photos or videos yet, so its page shows an empty state.

### Media folders

```
src/content/gallery/services.ts                          the services of each zone, in display order (you edit this)
src/content/gallery/<zone>/<service-id>.ts               the items of one service (you edit this)
public/images/gallery/<zone>/<service-id>/               photos: jpg, png or webp, shown after the listed items, by file name
public/images/gallery/<zone>/<service-id>/captions.json  optional: { "01.jpg": { "caption": "...", "alt": "..." } }
public/images/video-covers/<zone>/                       your own video covers
public/images/video-covers/_youtube/<id>.webp            YouTube thumbnails cached by npm run media:covers
public/images/testimonials/<zone>/                       testimonial photos
```

`<zone>` is `milestone` (60th, 70th, 80th ceremonies) or `weddings`. `npm run media:build` (it also runs before
`npm run dev` and `npm run build`) reads the folders and writes `src/content/gallery/manifest.json` with each photo's
size and a tiny blurred preview. It warns, and does not fail, for photos over 4 MB or wider than 4000px, and for photos
with no caption (the carousel then shows the service title), so add the captions in `captions.json`.

### How to add photos and videos to a gallery service

1. **Pick the service.** Open `src/content/gallery/services.ts`. Each zone has a list of `{ id, title, summary? }` in the
   order they appear on the page. Rename, reorder, add or remove services there. The `id` is lower-case words with
   dashes; it is the page anchor (`#<id>`), the photo folder name and the content file name. `summary` is one optional
   line under the title.
2. **Drop photos into the service folder.** Put the pictures in `public/images/gallery/<zone>/<service-id>/` (jpg, png or
   webp). They appear in the carousel after any listed items, sorted by file name (`2.webp` before `10.webp`). For
   captions, add an optional `captions.json` next to them: `{ "01.webp": { "caption": "Welcome decoration", "alt": "..." } }`.
   A photo with no caption uses the service title.
3. **Make sure the service has a content file** at `src/content/gallery/<zone>/<service-id>.ts` (the ones in the list
   already exist; to add one, copy `src/content/gallery/_template.ts`, change `export const serviceTemplate` to
   `export default`, and set `zone` and `service`). Set `consentGiven: true` only when the family agreed to be shown;
   with `false` nothing in that service is shown, not even the photos in its folder.
4. **To add a video**, put it in the same file's `items`:
   `{ type: "video", id: "ceremony-highlights", title: en("Ceremony highlights"), youtube: "https://youtu.be/XXXXXXXXXXX", duration: "2:35", caption: en("...") }`
   (`cover` and `caption` are optional). Videos are YouTube only, see "How to add a YouTube video" below.
5. **Run `npm run media:build`** (it also runs before `npm run dev` and `npm run build`), and `npm run media:covers` once if a
   video has no cover of its own. Then `npm run content:check` tells you what is wrong, naming the file (an unknown service,
   a duplicate file, a photo that is not on disk ...).

A listed photo is `{ type: "photo", file: "01.webp", caption: en("..."), alt: en("..."), level: "Premium" }`. `file` names a
picture in the service's folder; use `src: "/images/..."` instead for a picture that lives somewhere else under `public/`
(the Zone 2 photos that were already published are listed this way). `alt` and `level` (`"Basic"` or `"Premium"`, shown as
a small chip) are optional.

### How the carousel behaves

Three slides show at once, the centre one largest. They travel from right to left on their own, one second in the
centre and then an eased move. With the mouse over the carousel they stop and follow the cursor (moving left shows the next
slides, right the previous ones) and settle on a slide when the cursor stops; on a touch screen you swipe. There are
Previous, Next and Pause buttons, and the arrow keys work while the carousel has focus. A click opens the lightbox with all
of that service's photos and videos. With "reduce motion" on a device, the carousel never moves by itself or follows the
cursor; the buttons, keys and swipe still work, instantly. The movement is in `src/lib/carousel/engine.ts`.

### How to add a testimonial

1. Copy `src/content/testimonials/_template.ts` to `src/content/testimonials/<id>.ts`, change
   `export const testimonialTemplate` to `export default`, and fill it in: `id`, `zone`, `name`, `eventType`, `quote`
   and optionally `place`, `story` (the text behind "Read more"), `video`, `photo`, `workSlug`, `date`, `order`.
   Set `consentGiven: true` only when the family agreed.
2. A photo goes in `public/images/testimonials/<zone>/` and is named in `photo`.
3. `workSlug` adds "View their experience" (and, on the case study page, "Read their testimonial"). The button is
   left out when the case study is hidden, so it never links to a 404.
4. Each card has `id="<testimonial id>"`, so `/testimonials#<id>` goes straight to it.

### How to add a YouTube video

Videos are YouTube only (no mp4 files, no `<video>` element).

1. Upload the video to YouTube as **Unlisted** or **Public**, and turn on **Allow embedding** in YouTube Studio.
2. Add it to a gallery service's `items` (`{ type: "video", id, title, youtube, duration?, cover?, caption? }`) or to a
   testimonial's `video` (`{ id, title, youtube, duration?, cover? }`). `youtube` is
   the full link (watch, youtu.be, embed, shorts, live) or the 11-character ID. A Shorts link is shown 9:16, everything
   else 16:9. `title` is required.
3. Give it a cover, either way: put your own file in `public/images/video-covers/<zone>/` and name it in `cover`, or
   run `npm run media:covers` once to cache YouTube's thumbnail locally (it skips files that already exist).
   With neither, the player shows an ornamental panel and still works.
4. Run `npm run content:check`.

Nothing from YouTube loads before a visitor presses play: the cover is a local image. On the click it becomes a
privacy-enhanced (`youtube-nocookie.com`) player. Only one video plays at a time. `next.config.ts` limits frames to this
site, the video player, Google Maps and Tag Manager.

### Dev fixtures

`SHOW_DEV_FIXTURES=true` (development only) adds clearly labelled "DEV FIXTURE" albums and testimonials with
placeholder pictures and fake YouTube IDs, so the pages can be built and tested before real content exists. They never
appear in the sitemap, and the production build and the server both refuse `SHOW_DEV_FIXTURES=true`.
`npm run test:e2e:fixtures` starts `next dev` with the fixtures on and runs the gallery and testimonial tests,
including axe checks.

## Design system

`docs/Design_Prompt.md` describes the redesign in phases. **Phase 0 (foundations), Phase 1 (global
components), Phase 2 (Zone 1 pages) and Phase 3 (Zone 2 pages) and Phase 4 (Zone 3 pages) are built**: the tokens, the motion primitives, the graphics kit, a
review page, the shared components and every page of the main site. Only the final polish phase is left.

### Button effects

**Button effects.** Every button has an automatic white glow sweep that plays by itself, with no hover: a soft diagonal white-to-transparent streak crosses the button from left to right in about 0.8s and rests for about 1.2s (a 2-second cycle, forever), while a faint ring along the inner edge brightens and fades in the same rhythm. It is one shared utility, `.btn-shine` in `src/styles/motion.css`, added by the shared `Button` (all variants) and `GoldButton`, and by the few button-like controls that have their own CSS (footer and floating Back to top, the floating WhatsApp button, the two sticky mobile call bar buttons). Pure CSS: the streak is `::after` and the ring is `::before`, both behind the label (`z-index: -1` inside an isolated stacking context), animating only `transform` and `opacity`; the colours are the tokens `--shine-white` (0.45 alpha) and `--shine-glow`. Over a dark fill `--shine-strength` holds the streak to 0.27 so the label stays at 4.5:1 at the brightest moment. Each button's start is offset by 0 to 400ms (`--shine-delay`, taken from its label) so neighbours do not flash together; the two navbar buttons are half a cycle apart. The sweep pauses under `:hover` and `:focus-visible`, and while a button is off screen (`.btn-shine-paused`, toggled by one IntersectionObserver in `MotionEnhancer`, using `observeInView` from `useInView`). It is off while a button is disabled or sending. With reduced motion there is no animation, only a static, subtle glow edge. **Left out on purpose:** the shared CTA banner and its button (they have their own looping gold sweep, see below), icon-only controls (the social circles, the hamburger and close buttons, the announcement bar close), tabs, filter pills and the in-page service nav, the carousel previous, next and pause controls and the lightbox buttons, the video play button, accordion triggers, form fields and plain text links. **To opt a button out,** give the shared `Button` a `data-no-shine` attribute. **CTA banner:** its gold band sweeps across the box for about 0.9s every 2 seconds while the banner is on screen (`data-cta-live`, set by `CtaBannerGate` with `useInView`), the gold fill of its button crosses the button on the same cycle with the arrow nudging 4px in time, and hover or focus make the sweep run without a rest.

### Tokens

Colours never change: `src/styles/tokens.css` and `src/config/theme.ts` (keep the two in step), with Zone 3
overriding accent, accent text and secondary through `data-zone="weddings"`. Phase 0 adds:

| Token                                                                          | Use                                                     |
| ------------------------------------------------------------------------------ | ------------------------------------------------------- |
| `--radius-sm`, `--radius`, `--radius-lg`, `--radius-xl`, `--radius-pill`       | Corner sizes                                            |
| `--shadow-soft`, `--shadow-card`, `--shadow-lift`, `--shadow-glow`             | Elevation; `glow` is a halo in the zone's accent colour |
| `--ease-out`, `--ease-in-out`                                                  | Easing curves                                           |
| `--dur-fast` 150ms, `--dur-base` 300ms, `--dur-slow` 600ms, `--dur-hero` 900ms | Durations                                               |
| `--stagger` 70ms, `--reveal-distance` 24px                                     | Reveal timing and travel                                |

The motion tokens live in `src/styles/motion.css` and are mirrored in `src/config/motion.ts` for the few
places that need them in JavaScript. Components use the variables, never hex values (a unit test checks
the graphics, motion and design-lab files).

### Motion primitives (`src/components/motion`)

| Component                | What it does                                                                                              |
| ------------------------ | --------------------------------------------------------------------------------------------------------- |
| `Reveal`                 | Fade and slide in once on scroll. `direction` (up, left, right, scale), `delay`, `distance`               |
| `Stagger`                | Reveals its children one after another, 70 ms apart. `as` and `itemAs` keep list markup valid             |
| `SplitHeading`           | Heading that rises word by word (12 words at most; a fade on mobile and past 12 words)                    |
| `Counter`                | Counts up once. Used only for the public figures (15+, 250+, 100%)                                        |
| `Parallax`               | Moves a decorative layer up to 40 px. Desktop with a mouse only                                           |
| `Tilt`                   | Gentle 3D tilt for cards, 6 degrees at most. Mouse only                                                   |
| `Marquee`                | CSS-only endless ribbon; pauses on hover, focus and when off screen; a still list with reduced motion     |
| `DrawPath`               | Line art that draws itself in (`stroke-dashoffset`)                                                       |
| `GlowPulse`, `FloatLoop` | A slowly breathing light; a 6 to 10 px bob over 6 to 9 seconds                                            |
| `ScrollProgress`         | Thin gold reading-progress bar (CSS scroll timeline where supported, a passive scroll listener elsewhere) |

The rules every primitive follows, and every new animation must too:

- **Only `transform` and `opacity`.** Never layout properties.
- **Content is visible without the animation.** `Reveal`, `SplitHeading` and `DrawPath` render visible
  from the server; after hydration only elements still below the fold are hidden, and they are shown on
  scroll. No JavaScript, print and search engines see everything. Nothing is ever hidden with reduced
  motion.
- **Reduced motion.** Looping animations are declared only inside `@media (prefers-reduced-motion:
no-preference)`, so they do not exist for people who ask for less motion. Parallax, tilt, marquee
  movement and falling petals are off. A unit test checks that every `infinite` animation sits inside
  that query.
- **Loops pause off screen** (`data-active` set by an `IntersectionObserver`). Keep to **three looping
  effects in view at once** on a real page; the design lab shows many only so they can be reviewed.
- **Touch devices** get no parallax or tilt. Decorative items are `aria-hidden`. Nothing blocks input.
- `motion` (the library) is loaded on demand, and only by `Counter` (when a count starts) and `Parallax`
  (on a desktop with a mouse). That chunk is about 24 KB gzipped, so it costs nothing on first load or on
  mobile. `Tilt` is a CSS transition with a pointer handler and needs no library. Pages stay server
  components. The library is installed mainly for the layout animations of the later phases (the sliding
  filter pill and the photo lightbox).

### Graphics kit (`src/components/graphics`)

All inline SVG, original, coloured with `currentColor` and token variables, each file under about 6 KB
(a test checks the size). No faces, no deity imagery, nothing copyrighted.

| Zone          | Components                                                                                                                                                                                                 |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared        | `LotusLine`, `KolamBorder`, `KolamTile`, `GradientMesh`, `GrainOverlay`, `IconBadge`, plus the existing `LotusMark`, `OrnamentDivider`, `TempleBorder`, `WaveBand` (now `soft`, `scalloped` or `diagonal`) |
| 2, devotional | `GopuramSkyline` (three depths, or `layer={1\|2\|3}`), `DiyaGlow`, `MarigoldPetals`, `TempleBell`, `LotusBloom` (5, 8 or 12 petals), `KalashSimple`, `SunburstMandala`, `ScallopBorder`, `ArchPortal`      |
| 3, festive    | `ArchFrame` (new `window` variant), `SprigDivider`, `LeafSprigCorner`, `GarlandLine`, `ConfettiDots`, `RingsInterlock`, `ChampagneGlowBlob`                                                                |
| Scenes        | `SceneFamilyBlessing` (also `layer` back, mid or front for parallax), `SceneMandapam`, `SceneCelebrationTable`                                                                                             |

Import from `@/components/graphics`. The scenes use the zone's palette automatically, so the same file
looks gold-and-maroon in Zones 1 and 2 and rose-gold-and-teal in Zone 3.

### Global components (Phase 1)

Phase 1 of `docs/Design_Prompt.md` restyled the parts of the page that every zone shares. They use the
same components in all three zones; only the tokens (gold or rose gold, maroon or teal) differ.

| Part              | What changed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Where                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Announcement bar  | Deep maroon, gold text, lotus; dismiss button (closed for the session, remembered per message); fades in and a soft light passes over the text once                                                                                                                                                                                                                                                                                                                                                      | `layout/AnnouncementBar`                       |
| Navbar            | Sticky, ivory at 90% with a blur; logo, links in the middle (Home, About, Services, Celebrations, Gallery, Testimonials, Blog, FAQs), then `Call us` on the right; a golden chevron beside the logo opens the zone switcher (`ZoneSwitcher`, zones in `src/config/zones.ts`). It turns into the hamburger below 1100px in every zone. One gold underline slides to the active link. After 40px of scrolling the bar shrinks from 72 to 56px with a shadow; the header frame stays 72px, so nothing moves | `layout/Navbar`, `HeaderShell`, `NavLinks`     |
| Mobile menu       | Full-height sheet from the right: large serif links that stagger in, a `Switch site` section with the three sites as cards, then `Call us` (primary). Backdrop fades in, focus is trapped, Escape closes                                                                                                                                                                                                                                                                                                 | `layout/MobileMenu`                            |
| Buttons           | Primary has a soft gold highlight, secondary a gold outline, WhatsApp the green with an icon. Hover lifts 2px, `arrow` slides 4px, press scales 0.98, and one light sweep crosses each primary button the first time it scrolls into view                                                                                                                                                                                                                                                                | `ui/Button`, `layout/MotionEnhancer`           |
| Cards             | One shared look (`.card-surface` in `src/styles/surfaces.css`): rounded, thin gold border, soft shadow, a corner ornament, lift and a gentle tilt toward the mouse (desktop only), the icon turns 6 degrees                                                                                                                                                                                                                                                                                              | every card component                           |
| Section headings  | Optional eyebrow, the title rises in word by word, and a short gold rule draws from left to right (Zone 2 keeps its lotus ornaments, Zone 3 its sprig)                                                                                                                                                                                                                                                                                                                                                   | `sections/SectionHeader`, `ui/OrnamentHeading` |
| Floating WhatsApp | Round green button with a "Chat with us" tooltip and a soft ring that pulses every 8 seconds, three times per session                                                                                                                                                                                                                                                                                                                                                                                    | `layout/FloatingWhatsApp`                      |
| Mobile call bar   | Two pill buttons with safe-area padding. Slides up after 400px and away while an enquiry form is on screen                                                                                                                                                                                                                                                                                                                                                                                               | `layout/StickyCallBar`                         |
| Back to top       | Round gold button after 800px                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `layout/BackToTop`                             |
| Shared CTA banner | One banner above the footer on every page of a zone except its Contact page: a rounded maroon box with a gold border, a faint lotus, sparkles, a heading, one line and `Book a Free Enquiry Call` (`data-cta="book-call"`) linking to the zone's `/contactus#enquiry`. A gold sweep on hover or focus, once on scroll-in on touch screens; a still glow with reduced motion. The copy is in `src/content/<zone>/shared-cta.ts`                                                                           | `layout/CtaBanner`, `layout/CtaBannerGate`     |
| Footer            | Deep maroon, temple border, a faint lotus that drifts slowly, four columns, gold underline that grows on hover                                                                                                                                                                                                                                                                                                                                                                                           | `layout/Footer`                                |
| Enquiry form      | Floating labels, a clear focus ring, fields that rise in one by one, a progress shimmer on the send button, and a thank-you state with a drawn gold tick (plus a short confetti burst in Zone 3 only)                                                                                                                                                                                                                                                                                                    | `forms/EnquiryForm`                            |
| Images            | Rounded, thin gold frame, soft inner shadow, slow zoom on hover (`.image-frame`); Zone 2 feature photos get the scalloped crop, Zone 3 keeps the arch; the Zone 2 hero photo fades in from a blurred preview (lazy photos keep the sandal frame colour; inlining a preview for all of them cost about 40 KB of HTML and Lighthouse points)                                                                                                                                                               | `ui/MediaSlot`, `ui/ManifestPicture`           |
| Page changes      | A 200 ms opacity fade between pages (only the page content, never the header or footer, and not on the first page of a visit)                                                                                                                                                                                                                                                                                                                                                                            | `layout/PageFade`                              |

Behaviour that is easy to miss:

- The dismissed announcement bar is stored in `sessionStorage`; the WhatsApp pulse count too. Clear the tab's storage to see them again.
- The enquiry form is on the three Contact pages only (the section has the id `enquiry`). "Plan this" and "Ask about this arrangement" link there with query parameters (`?ceremony=60th&guests=g50&kaalam=oru&service=premium` in Zone 2, `?event=wedding` in Zone 3); the form checks each value against its allowed list (`src/lib/enquiryQuery.ts`) before filling a field. `data-cta="book-call"` and `data-cta="send-enquiry"` mark the new buttons for Google Tag Manager.
- Hidden floating controls (back to top, the call bar) are `inert`, so they cannot be tabbed to or read until they appear.
- With reduced motion: no sweep, no shimmer, no pulse, no tilt, no lift, no marquee, a 100 ms page fade, and the header still shrinks but without a transition.
- Blur-up previews live in `src/content/milestone/image-manifest.json` and are used for the priority (above the fold) photo only. After adding Zone 2 photos run `npm run assets:blur` (the fetch script does it automatically).
- The announcement bar text, the tooltip, the "Back to top" label and the dismiss label are in `src/content/main/layout.ts` (and the zone `layout.ts` files for the bar text).

### Zone 1 pages (Phase 2)

Phase 2 redesigned every page of the main site (`/`, `/services`, `/ourworks` and its case studies, `/aboutus`,
`/contactus`, `/blog` and its posts, `/faqs`). Copy, routes, config and env are unchanged; only layout, graphics
and motion are new. Every section from `docs/Content.md` is a component or a `data-section` marker with its
exact ID (for example `z1.about.journey`). Sections that depend on the owner (testimonials, team) still hide
themselves when empty. No two neighbouring sections share a layout or an animation, and backgrounds alternate
ivory and sandal with one maroon closing band.

| Page      | Sections and what is new                                                                                                                                                                                                                                                                                                                                                |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home      | Hero with the family-blessing scene in an arch (three layers that drift apart), promise strip that lights each phrase in turn, arch zone cards, approach with a line that draws, process timeline, "why us" arches, bento "everything in one place", works carousel, testimonials slider (hidden while empty), split FAQ teaser, the shared CTA banner above the footer |
| Services  | Hero with two jump chips, two large feature cards (scene one side, ticking bullets the other, alternating), "Which one is right for you?" compare panel, vertical process stepper whose line fills as you scroll                                                                                                                                                        |
| Our Works | Left-aligned hero with a filter whose gold pill slides between options, masonry cards with scene illustrations and a "Sample" ribbon, quote band, empty state with an opening lotus. Case studies: sticky summary and contents list (highlights the section in view), numbered sections, reading progress bar                                                           |
| About     | Wide three-layer scene under the title, drop-cap story beside an arch with a floating lotus circle, journey timeline whose line fills on scroll, four outline-numeral value cards that open on hover, maroon promise checklist with drawn ticks, team (hidden while empty), "Where we work" map with a pulsing pin                                                      |
| Contact   | Large tap-to-call number, five contact cards (scroll-snap on phones; Call and WhatsApp larger), form with a "What happens next" stepper that fills as the form is completed, illustrated map card that loads Google Maps on click                                                                                                                                       |
| Blog      | Hero with a notebook-and-lotus drawing, large featured card and a two-column grid of rich cards (gradient header, tag pills, sliding arrow). Posts: pull-quote lead, sticky contents with the current heading highlighted, progress bar, maroon end-of-post band                                                                                                        |
| FAQs      | Sticky category list with icons (chips on phones), the questions in accordions with a plus that turns to a cross, and a gold flash on a deep-linked question                                                                                                                                                                                                            |

New components live in `src/components/zone1/` (`ApproachBlock`, `ProcessTimeline`, `ProcessStepper`,
`HomeWorks`, `WorksCarousel`, `QuoteSlider`, `ComparePanel`, `NoteBand`, `WorksEmpty`,
`CaseStudyToc`, `AboutHeroStrip`, `AboutStory`, `JourneyTimeline`, `ValueCards`, `PromisePanel`, `TeamGrid`,
`AreaBand`, `BigPhone`, `NextStepper`, `MapCard`, `PostSidebarToc`, `FaqCategoryNav`,
`FaqGroups`) and `src/components/sections/PageHero`. New graphics: `TamilNaduMap`, `PinGlow`, `NotebookLotus`,
`SparkleDots`. Existing components gained opt-in variants (`ZoneCards layout`, `WhyUs layout`, `ServiceGrid
layout`, `FaqTeaser layout`, `Accordion plus`, `CaseStudyGrid layout="masonry"`, `PostCard rich`, `Reveal
direction="flip"`, `SplitHeading animateOnLoad`), so Zones 2 and 3 render exactly as before.

Things worth knowing:

- The two carousels (home works and testimonials) are small CSS scroll-snap components rather than a carousel library, to
  keep the JavaScript budget: arrows, dots and a pause/play button. They advance by themselves (works every 5 s, quotes every 6 s),
  pause while hovered, focused or off screen, stop for good after any interaction, and never move on their own
  with reduced motion. Their button labels are in `src/content/main/layout.ts`.
- The home hero heading only moves (it never fades), so the largest paint is never delayed.
- The Tamil Nadu outline is a decorative drawing, not a survey map.
- With reduced motion everything is visible and static: no loops, no travel, lines and ticks are already drawn.
  A unit test checks that no Zone 1 stylesheet starts an animation outside `prefers-reduced-motion: no-preference`.

### Zone 2 pages (Phase 3)

Phase 3 redesigned every page of the Milestone Weddings zone (`/60th-wedding-thirukadaiyur` and its services, our
works gallery, about, contact, blog and FAQs). Copy, routes, config and env are unchanged; every Zone 2 section ID
in `docs/Content.md` is a component or a `data-section` marker. The real photos from `public/images/milestone/`
are used throughout; where a gallery photo is missing from the manifest the tile or slide is skipped, never broken.
The feel is devotional: temple arches, scalloped frames, diyas and slow gold light, with no playful motion on
ritual objects.

| Page          | Sections and what is new                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home          | Hero (photo in an arched window, full-bleed under a maroon wash on phones; sunburst, marigold petals, three-layer temple skyline, a diya beside the buttons), trust band with counting figures, three arch ceremony cards with their own lotus, two opposite-direction photo ribbons, a three-step process with a diya that travels as you scroll, the arrangement selector as a ticket with sliding gold pills, Basic/Premium compare cards with real thumbnails, a bento gallery, testimonials that slide with a round family photo, About as tabs, three overlapping medallions, a route from another city to the temple town, a bell FAQ and a maroon contact band with the photo as a soft overlay |
| Services      | Hero with the skyline and three jump chips, three ceremony blocks with a large outline numeral, a temple-arch photo (a curtain slides off it) and lotus bullets, a Before / On the day / After timeline with a diya at each point, a stay-and-meals photo mosaic, the wider arrangement ticket, Basic/Premium collages that fan out, the process, an FAQ teaser and the contact band                                                                                                                                                                                                                                                                                                                    |
| Our Works     | "Our Gallery" with a sticky tab bar (a gold pill slides between Basic and Premium), masonry photos with number badges, a lightbox with a counter, keyboard arrows, swipe and a picture that grows from its thumbnail, quote cards from the families in two staggered rows, case studies (hidden while empty)                                                                                                                                                                                                                                                                                                                                                                                            |
| About         | Wide arched crop of the ceremony photo, three cards that stack as you scroll (CSS sticky), three numbered medallions that link to the services, four icon values, medallions again for "Why", a slim maroon stats band, a soft backlink card and the contact band                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Contact       | Large phone number with a diya, four cards (Call and WhatsApp larger), the form with a numbered "What happens next" stepper that fills as you type and lights a diya at the end, the illustrated map card                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Blog and FAQs | Skyline headers, a featured post and rich cards, posts with a gold drop-cap lead, a sticky contents list, a progress bar and a diya closing band, FAQs with a temple-bell and lotus category list                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

New components live in `src/components/milestone/` (`DiyaProcess`, `MilestoneCompare`, `DistanceRoute`,
`CeremonyBlock`, `CareTimeline`, `StayMosaic`, `GalleryCards`, `FamilyQuotes`, `AboutTabs`,
`AboutArchHero`, `StoryStack`, `CeremonyMedallions`, `ValueRow`, `StatsBand`, and rewritten `MilestoneHero`,
`TrustBlock`, `CeremonyCards`, `MomentsStrip`, `GalleryPreview`, `PackageSelector`, `GalleryTabs`)
plus `motion/CurtainWipe`, `motion/useScrollProgress` and a `tilt` direction for `Reveal`. Shared components gained
opt-in variants only (`WhyUs layout="medallion"`, `Gallery layout="masonry" numbered lightbox="rich"`,
`QuoteSlider` photo and slide transition, `StatsStrip` counters, `PostCard rich`, `PostLead dropCap`,
`PostEndBand diya`, `FaqCategoryNav` icon sets, `OtherServicesBlock soft`, `PageHero decor="kolam"`), so Zones 1
and 3 are unchanged.

Things worth knowing:

- Zone 2 uses `content-visibility: auto` on the sections far below the first screen (`src/styles/surfaces.css`),
  which cut the style and layout work by about a third and the transferred weight by about half in the Lighthouse run; see `docs/performance.md` for the scores. Two Zone 2 pages (home and
  About) are still borderline for the 90 line there.
- The hero and About photos are asked for first (`fetchPriority="high"`), which is Next 16's recommended way; the
  older `priority` prop now only adds a preload.
- "Seen in our gallery" is not in `docs/Content.md`, so the Premium compare card has a gem ribbon with no words.
- The home gallery preview has no captions on hover because those five photos have no captions in the content.
- The services page now shows an FAQ teaser, because `z2.services.faq` is in `docs/Content.md`.
- `diya: true` in `src/content/milestone/enquiry.ts` turns on the lit diya on the thank-you state (a flag, not copy).

### Zone 3 pages (Phase 4)

Phase 4 redesigned every page of the Weddings zone (`/weddings`, services, our works, about, contact, blog, FAQs).
Copy, routes, config and env are unchanged and every `z3.*` section ID in `docs/Content.md` is a component or a
`data-section` marker. There are no photos yet, so the look is arch-framed illustrations (the mandapam, rings,
lamp, celebration table and family-blessing scenes), rose-gold sprigs and teal accents, with exactly one teal
contrast band per page (home: "Work with us your way"; services: the guests journey; works: "What you can
expect"; about: the family band).

- Home: hero with a tall arched window, floating ring and sprig frames; three stage cards that fan like a hand of
  cards (a swipeable row on phones); style pills with a sliding highlight; a bento of services whose icons draw
  themselves; the teal modes band with diagonal cuts; a four-circle winding process; a notebook-page planning
  checklist; four numbered "why" cards; an arch case-study carousel; a sprig FAQ; a slim Milestone banner; and a
  maroon enquiry band with a swaying garland and toggle chips for the services.
- Services: garland header, three tall mode cards, three stage sections with arch drawings and chips, a quiet
  customs quote, a guests journey line with a travelling dot.
- Our Works: staggered arch cards with the Sample ribbon, a numbered "what to expect" band, friendly sprig empty state.
- About: arch hero with the title overlapping its edge, drop-cap story with a pull-quote, four pill values, a teal
  family band, the area map, team (hidden while empty).
- Contact, blog and FAQs reuse the Zone 1 patterns with garland headers, a teal stepper, sprig cards and icons.

New components are in `src/components/weddings/` (`StylePills`, `ModesBand`, `WeddingProcess`, `PlanningNotes`,
`ModeCards`, `StageSection`, `GuestJourney`, `ExpectBand`, `AboutArchHero`, `StoryPull`, `ValuePills`,
`FamilyBand`, `ArchScene`, plus rewritten `WeddingsHero` and `WeddingStageCards`). Shared
components gained opt-in variants only (`PageHero decor="garland"`, `CaseStudyGrid layout="arch"`,
`ServiceGrid diagonal`, `WhyUs layout="numbered"`, `OtherServicesBlock banner`, `NextStepper tone="teal"`,
`PostCard mark="sprig"`, `Stagger delays`), so Zones 1 and 2 are unchanged.

Deviations: the Our Works filter pill from the design table is not built, because `docs/Content.md` has no filter
copy for Zone 3. The "Seen" style items are drawn, not photographed. The Milestone banner is no longer teal
(only one teal band per page).

### Design lab

`/design-lab` renders every primitive and graphic on one page, in each zone's tokens, for review. It is
for developers: not linked, `noindex`, and it returns 404 in a production build, so use `npm run dev`.
It also tells you whether your browser is in reduced-motion mode; turn on "reduce motion" in your
operating system and reload to check that loops, parallax and falling petals are gone.

### Adding a section

1. Put the copy in `src/content/<zone>/...` as `LocalizedString`s. It must match `docs/Content.md`; use
   that file's section ID (for example `z2.home.distance`).
2. Build it as a component in the zone's folder (`src/components/zone1`, `milestone` or `weddings`), or, if
   several zones need it, in `src/components/sections`. Wrap it in `Section` (`src/components/ui/Section`)
   and pass the ID as `dataSection`, which becomes `data-section`; a heading goes through `SectionHeader`.
   Pages stay server components: only the small part that needs state or an observer is a client component.
3. Make it hide itself (return `null`) when it has nothing to show, so an unfilled `[OWNER]` section never
   leaves an empty heading.
4. Alternate the `ivory` and `sandal` backgrounds, use at most one teal band per Zone 3 page, and do not give
   two neighbouring sections the same layout or animation.
5. Add motion from the primitives above and graphics from the kit, and nothing else. Colours are tokens
   (`var(--color-...)`), never hex. Declare every `animation` inside
   `@media (prefers-reduced-motion: no-preference)`; transitions need a `reduce` override.
6. Import motion and graphics files directly (`@/components/motion/Reveal`), never their `index.ts`.
7. Add or update a test (`tests/unit/phase*.test.tsx`, `tests/e2e/phase*.spec.ts`), and list any new business
   claim in `docs/owner-checklist.md`. The unit tests check that every ID in `docs/Content.md` exists in the
   source, that no stylesheet starts an animation outside the no-preference query and that there are no
   hard-coded colours.

### Quality checks (Phase 5)

- **Print.** `@media print` (in `src/styles/surfaces.css`) leaves out anything marked `data-print="hide"` (header,
  announcement bar, floating buttons, progress bar, skip link), stops animation, prints sections that were
  deferred with `content-visibility`, and keeps cards and headings from splitting across pages.
- **Reflow and zoom.** No page scrolls sideways at 320px wide or in a 640px window (200% zoom of a 1280px
  window); `tests/e2e/phase5.spec.ts` checks all 21 pages in both cases.
- **Smoke tests.** The same file loads every page of all three zones (status 200, a title, one h1, one main
  landmark, no console errors), walks the header links in each zone, and sends an enquiry from each zone's
  contact page. It also checks unique ids, no skipped heading levels and named images and buttons.
- **Dead code.** Components that no page uses any more were removed (`InfoBand`, `CtaBand`, `ProcessSteps`,
  `ValuesGrid`, `StoryBlock`, `TestimonialsStrip`, `WorksPreview`, `ContactDetails`, `MapEmbed`, `NextSteps`)
  together with their styles and tests, and the unused `embla-carousel-react` dependency.

## Environment variables

Documented line by line in [.env.example](.env.example). Never commit `.env`. The environment is
validated with zod when the server starts (`src/lib/env.ts`, via `src/instrumentation.ts`); a missing
or malformed value stops the server with a readable message.

| Variable                                                          | Notes                                                                                                                           |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                            | Canonical URLs, sitemap, Open Graph. **Read at build time.**                                                                    |
| `SITE_INDEXABLE`                                                  | `false` (default): every page is `noindex` and `robots.txt` disallows all. Set `true` at deployment. **Read at build time.**    |
| `NEXT_PUBLIC_GTM_ID`                                              | Google Tag Manager. GA4 and Clarity are configured inside GTM. Loads in production only.                                        |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_CLARITY_ID`                    | Only used if `DIRECT_GA4` / `DIRECT_CLARITY` are switched on in `src/config/features.ts`                                        |
| `NEXT_PUBLIC_GSC_VERIFICATION`                                    | Search Console verification token                                                                                               |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE` | Required in production (host, user, pass)                                                                                       |
| `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`                          | Where enquiries go, and the sender address                                                                                      |
| `SHOW_DEV_FIXTURES`                                               | Development only. `true` shows the labelled DEV FIXTURE albums and testimonials. The production build and server refuse `true`. |
| `LOG_LEVEL`                                                       | `error`, `warn`, `info` (default), `debug` ...                                                                                  |

Variables starting with `NEXT_PUBLIC_` and `SITE_INDEXABLE` are baked in when you run
`npm run build`, so set them before building.

## How to edit content

All copy lives in `src/content`, never in components, and it matches [docs/Content.md](docs/Content.md), the single source of truth for page and section copy. Each section there has an ID (for example `z1.home.approach`) that is also its `data-section` attribute in the page. Sections the owner has not filled in yet (team, testimonials, real case studies, wedding photos) hide themselves; [docs/owner-checklist.md](docs/owner-checklist.md) lists them and every claim to confirm before launch. Every user-facing string is a
`LocalizedString` (`{ en: "...", ta?: "..." }`); only `en` is filled today and `t()` falls back to
English, so Tamil can be added later without touching components.

| To change                               | Edit this file                                                                                                         |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Home page text                          | `src/content/main/home.ts`                                                                                             |
| Services text                           | `src/content/main/services.ts`                                                                                         |
| About text                              | `src/content/main/about.ts`                                                                                            |
| Contact page text                       | `src/content/main/contact.ts`                                                                                          |
| FAQs                                    | `src/content/main/faqs.ts`                                                                                             |
| Case studies                            | `src/content/case-studies/*.ts` (copy a sample file, set `isSample: false`, register it in `index.ts`)                 |
| Blog posts                              | `src/content/blog/main/*.mdx` (copy an existing post)                                                                  |
| Testimonials                            | add entries to the `testimonials.items` array in `src/content/main/home.ts` (section appears automatically)            |
| Team members                            | add entries to `team.members` in `src/content/main/about.ts` (section appears automatically)                           |
| Top announcement bar                    | `announcement` in `src/content/main/layout.ts`, `milestone/layout.ts`, `weddings/layout.ts` (empty text hides the bar) |
| Phone, email, address, hours, map       | `src/config/contact.ts`                                                                                                |
| Navigation                              | `src/config/navigation.ts`                                                                                             |
| Feature switches (blog, sample content) | `src/config/features.ts`                                                                                               |
| Colours and fonts                       | `src/config/theme.ts` and `src/styles/tokens.css` (keep the two in step)                                               |
| Photos                                  | put files in `public/images/` and set the path in `src/content/media.ts`                                               |
| Tracking IDs, SMTP, indexing            | `.env` (see `.env.example`)                                                                                            |

### Blog posts

Each `.mdx` file starts with frontmatter validated at build time:

```yaml
---
title: "..."
description: "..."
date: "2026-10-02" # YYYY-MM-DD
author: "Iraivi Events Team"
tags: ["planning"]
lead: "One sentence shown large above the post." # optional
status: "confirmed" # only "confirmed" posts are published
---
```

The page adds an "In this article" list (from the `##` headings), the lead line, the closing "Ready to plan?"
line and "Keep reading" (two related posts) itself.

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

`POST /api/enquiry` receives enquiries from the shared `EnquiryForm`. Zone 2 turns on an optional guest-count field (`Up to 50`, `50 to 100`, `More than 100`, `Not sure yet`) that is validated and sanitised on both sides and included in the email, never in the logs. It validates with the same zod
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
npm run test:e2e:fixtures   # gallery and testimonials with fixtures, incl. axe (needs next dev)
```

Unit tests cover utilities, validators, the API route (mailer mocked), UI components, content
rules and the design rules (section IDs, reduced motion, token colours). The Playwright suite runs on desktop and mobile viewports against a production build with a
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
| `/weddings` shows 404                                          | Expected until Zone 3 is built                                                                                                                                                                                   |
| Build fails with "Module not found ... font/google"            | `next/font/google` downloads the fonts during `npm run build`, so the build needs internet access. It is usually a transient network failure: run the build again (downloaded fonts are cached in `.next/cache`) |
| Playwright cannot download Chromium                            | Use `PLAYWRIGHT_CHANNEL=msedge` (or `chrome`)                                                                                                                                                                    |
| `git commit` rejected                                          | Commit messages must follow Conventional Commits, for example `feat: add x`                                                                                                                                      |
