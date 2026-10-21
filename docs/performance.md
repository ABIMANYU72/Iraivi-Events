# Performance and quality report

Lighthouse (mobile emulation, default throttling, Lighthouse 13) against a production build served
locally. Run with:

```bash
npm run build && npm run start:next -- -p 3300   # with SMTP_* set to any values
MSYS_NO_PATHCONV=1 npm run lighthouse -- http://localhost:3300 / /services /ourworks \
  /ourworks/sample-60th-wedding-ceremony /aboutus /contactus /blog /blog/choosing-an-event-planner /faqs
```

(`MSYS_NO_PATHCONV=1` is only needed in Git Bash on Windows, so `/` is not rewritten to a path.
Set `CHROME_PATH` if Chrome is not found automatically.)

## Results with `SITE_INDEXABLE=true` (deployment configuration)

| Page                                     | Performance | Accessibility | Best practices | SEO |
| ---------------------------------------- | ----------- | ------------- | -------------- | --- |
| `/`                                      | 95          | 100           | 100            | 100 |
| `/services`                              | 95          | 100           | 96             | 100 |
| `/ourworks`                              | 96          | 100           | 100            | 100 |
| `/ourworks/sample-60th-wedding-ceremony` | 95          | 100           | 100            | 100 |
| `/aboutus`                               | 96          | 100           | 100            | 100 |
| `/contactus`                             | 95          | 100           | 100            | 100 |
| `/blog`                                  | 97          | 100           | 100            | 100 |
| `/blog/choosing-an-event-planner`        | 97          | 100           | 100            | 100 |
| `/faqs`                                  | 96          | 100           | 100            | 100 |

Every page is at or above 90 on mobile performance, so no performance exceptions are needed.

## Notes and known exceptions

- **SEO score is 66 with the default `SITE_INDEXABLE=false`.** That is the intended behaviour: the
  pages are `noindex` (Lighthouse "Page is blocked from indexing"). Set `SITE_INDEXABLE=true` at
  deployment and the score is 100, as above.
- **`/services` best practices 96.** The two zone cards link to `/60th-wedding-thirukkadaiyur` and
  `/weddings`. Next.js prefetches them and those routes do not exist until Zones 2 and 3 are built, so
  the browser logs a 404 in the console. This disappears when those zones are added.
- **`/ourworks` accessibility.** An earlier run scored 98 because case study cards used `h3` directly
  after the page `h1` (heading-order). Fixed: cards on that page now use `h2`.
- Tamil fonts are loaded with `preload: false`, so Zone 1 pages do not pay for them until Tamil is
  used.

## Colour contrast (WCAG AA, body text needs 4.5:1)

| Text on background                         | Ratio |
| ------------------------------------------ | ----- |
| Charcoal on ivory                          | 14.82 |
| Charcoal on sandal                         | 12.92 |
| Maroon on ivory                            | 9.73  |
| Maroon on sandal                           | 8.49  |
| Ivory on maroon                            | 9.73  |
| Ivory on deep maroon                       | 13.15 |
| Gold text (`--color-accent-text`) on ivory | 5.38  |
| Gold text on sandal                        | 4.69  |
| Muted text on ivory                        | 6.17  |
| Muted text on sandal                       | 5.38  |
| Error red on ivory                         | 6.24  |
| Success green on ivory                     | 6.08  |
| Charcoal on WhatsApp green                 | 7.83  |

Decorative gold (`--color-accent`) is 2.54:1 on ivory and is therefore used only for borders,
dividers and icons, never for text. White text on the WhatsApp green would fail AA, so WhatsApp
buttons use charcoal text.

---

## Zone 2 (Milestone Weddings)

Same method, `SITE_INDEXABLE=true`, production build. Scores vary by a few points between runs on
this machine, so each Zone 2 page was run more than once.

| Page                                                                          | Performance              | Accessibility       | Best practices | SEO |
| ----------------------------------------------------------------------------- | ------------------------ | ------------------- | -------------- | --- |
| `/60th-wedding-thirukkadaiyur`                                                | 90 to 96                 | 100                 | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/services`                                       | 98                       | 100                 | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/ourworks`                                       | 86 to 95 (see exception) | 100                 | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/ourworks?service=premium`                       | 86 to 92 (see exception) | 100                 | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/aboutus`                                        | 94                       | 100 (was 99, fixed) | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/contactus`                                      | 95                       | 100                 | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/blog`                                           | 99                       | 100                 | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/blog/plan-60th-wedding-ceremony-thirukkadaiyur` | 96                       | 100                 | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/faqs`                                           | 94                       | 100                 | 100            | 100 |
| `/privacy-policy`                                                             | 97                       | 100                 | 100            | 100 |

Zone 1 pages re-checked after the shared changes (footer, social icons, address) stayed at 94 to 96.

### Exception: Zone 2 gallery page (`/ourworks`)

The gallery page scored between 86 and 95 across repeated runs (median about 90), so it sits on the
90 line and dips below it on some runs. The measured (non-simulated) LCP is fast: the first thumbnail
paints about 120 ms after it arrives. Lighthouse's simulated slow-4G model reports an LCP of about 4 s
for the first row of thumbnails, because the page loads many small images alongside the shared
JavaScript bundles. What was tried and did not move the score: `fetchPriority="high"` on the first
thumbnails and loading only two thumbnails eagerly. The page already uses `next/image`, loads the
first row eagerly and everything else lazily, loads only the active tab's images, and has no layout
shift (CLS 0). Real visitors on repeat visits get the optimised images from the cache. If a stricter
target is needed later, the options are a smaller first row, a lighter lightbox bundle, or fewer
thumbnails per tab with a "show more" button.

### Notes

- The heading order on the About page was fixed: the three "Our Approach / Commitment /
  Experience" headings are now `h2` under the page `h1` (they stay `h3` under the home page "About
  Us" `h2`).
- The "Learn more" links on the home ceremony cards carry a visually hidden ceremony name, so each
  link has distinct text.

---

## All three zones (final run)

Production build with `SITE_INDEXABLE=true`, every page of every zone, mobile. Scores move by a few
points between runs on this machine.

| Page                                                                          | Performance                | Accessibility | Best practices | SEO |
| ----------------------------------------------------------------------------- | -------------------------- | ------------- | -------------- | --- |
| `/`                                                                           | 94                         | 100           | 100            | 100 |
| `/services`                                                                   | 95                         | 100           | 100            | 100 |
| `/ourworks`                                                                   | 96                         | 100           | 100            | 100 |
| `/ourworks/sample-60th-wedding-ceremony`                                      | 95                         | 100           | 100            | 100 |
| `/aboutus`                                                                    | 96                         | 100           | 100            | 100 |
| `/contactus`                                                                  | 94                         | 100           | 100            | 100 |
| `/blog`                                                                       | 99                         | 100           | 100            | 100 |
| `/blog/choosing-an-event-planner`                                             | 99                         | 100           | 100            | 100 |
| `/faqs`                                                                       | 95                         | 100           | 100            | 100 |
| `/privacy-policy`                                                             | 99                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur`                                                | 89 to 96                   | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/services`                                       | 95                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/ourworks`                                       | 86 to 95 (exception above) | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/aboutus`                                        | 93                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/contactus`                                      | 95                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/blog`                                           | 96                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/blog/plan-60th-wedding-ceremony-thirukkadaiyur` | 96                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/faqs`                                           | 95                         | 100           | 100            | 100 |
| `/weddings`                                                                   | 94 to 97                   | 100           | 100            | 100 |
| `/weddings/services`                                                          | 95                         | 100           | 100            | 100 |
| `/weddings/ourworks`                                                          | 95                         | 100           | 100            | 100 |
| `/weddings/ourworks/sample-traditional-wedding`                               | 95                         | 100           | 100            | 100 |
| `/weddings/aboutus`                                                           | 95                         | 100           | 100            | 100 |
| `/weddings/contactus`                                                         | 95                         | 100           | 100            | 100 |
| `/weddings/blog`                                                              | 99                         | 100           | 100            | 100 |
| `/weddings/blog/wedding-planning-timeline`                                    | 96                         | 100           | 100            | 100 |
| `/weddings/faqs`                                                              | 95                         | 100           | 100            | 100 |

- Every Zone 1 and Zone 3 page is at 94 or above. Zone 2 is at or above 90 except the gallery exception
  described above (Our Works: 86 to 95) and the Zone 2 home, which ranged from 89 to 96 across runs.
- The earlier `/services` best-practices note (a console 404 for the `/weddings` link) no longer applies:
  both zone routes exist now (best practices is 100).
- Zone 3 has no photos yet, so its image slots are inline fallbacks with no image requests, which is why its
  pages are consistently fast. Re-run Lighthouse after adding real photos (use `next/image`, which the
  slots already do, and keep the hero image `priority`).

## Colour contrast, Zone 3 token set

The contrast test (`tests/unit/contrast.test.ts`) checks the main text and background pairs for both the
default and the weddings token sets and fails below 4.5:1. Extra Zone 3 pairs:

| Pair                                                               | Ratio |
| ------------------------------------------------------------------ | ----- |
| Dark rose text (`--color-accent-text`) on ivory                    | 6.52  |
| Dark rose text on sandal                                           | 5.69  |
| Ivory on deep teal (`--color-on-secondary` on `--color-secondary`) | 7.87  |
| Deep teal on ivory                                                 | 7.87  |

Rose gold (`--color-accent`) is decorative only (borders, dividers, icons) and is never used for text.

---

## After the Content.md update and design foundations (Phase 0)

Run after all copy was aligned with `docs/Content.md` (new sections, announcement bar, thank-you state) and
the Phase 0 foundations were added (motion tokens and CSS, motion primitives, graphics kit, `/design-lab`).
Same method as above: production build with `SITE_INDEXABLE=true`, Chrome, mobile emulation. Reproduce it with
the command at the top of this file and these pages.

| Page                                     | Performance                | Accessibility | Best practices | SEO |
| ---------------------------------------- | -------------------------- | ------------- | -------------- | --- |
| `/`                                      | 94                         | 100           | 100            | 100 |
| `/services`                              | 95                         | 100           | 100            | 100 |
| `/ourworks`                              | 98                         | 100           | 100            | 100 |
| `/ourworks/sample-60th-wedding-ceremony` | 95                         | 100           | 100            | 100 |
| `/aboutus`                               | 97                         | 100           | 100            | 100 |
| `/contactus`                             | 97                         | 100           | 100            | 100 |
| `/blog`                                  | 96                         | 100           | 100            | 100 |
| `/blog/choosing-an-event-planner`        | 99                         | 100           | 100            | 100 |
| `/faqs`                                  | 95                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur`           | 100                        | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/services`  | 97                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/ourworks`  | 89 to 94 (exception above) | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/aboutus`   | 94                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/contactus` | 95                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/blog`      | 96                         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/faqs`      | 95                         | 100           | 100            | 100 |
| `/weddings`                              | 94                         | 100           | 100            | 100 |
| `/weddings/services`                     | 95                         | 100           | 100            | 100 |
| `/weddings/ourworks`                     | 95                         | 100           | 100            | 100 |
| `/weddings/aboutus`                      | 95                         | 100           | 100            | 100 |
| `/weddings/contactus`                    | 98                         | 100           | 100            | 100 |
| `/weddings/blog`                         | 96                         | 100           | 100            | 100 |
| `/weddings/faqs`                         | 95                         | 100           | 100            | 100 |

Every page is at or above 90 except the Zone 2 gallery, which is the documented exception (four runs after this
change: 89, 94, 90, 90). `CLS` is unchanged because no new element changes size after load: the announcement
bar is part of the document flow and the Phase 0 primitives are not used on any page yet.

### Bundle size

Measured in a production build as gzip-9 of every script a page loads (Chrome, 412 px wide, after scrolling the
page once).

| What                                                                 | Result                                                                                                                                                                                             |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Existing pages (`/`, `/weddings`, `/60th-wedding-thirukkadaiyur`)    | **No extra JavaScript.** Nothing on a page imports a primitive or graphic yet. Total JS is 205 to 212 KB gzipped, as before                                                                        |
| Extra CSS on every page                                              | Under 1 KB gzipped (the new radius, shadow and motion tokens in `tokens.css` and `motion.css`, before minification)                                                                                |
| `/design-lab` only (every primitive, every graphic and the lab page) | **40 KB gzipped more than `/`**, in four files                                                                                                                                                     |
| of which the `motion` library                                        | 24.5 KB gzipped, in its own chunk. It is imported dynamically, only by `Counter` (when a count starts) and `Parallax` (desktop with a mouse), so it never loads on first paint or on touch devices |
| of which the primitives, graphics and lab page                       | about 15 KB gzipped for all of them together (a page that uses only a few pays only for those)                                                                                                     |

`/design-lab` returns 404 in a production build (checked: `curl` gives 404), so none of this reaches visitors.

---

## After the global components (Phase 1)

Run after the announcement bar, navbar, mobile menu, buttons, cards, headings, floating buttons, footer, enquiry
form, image treatment and page fade were restyled in all three zones. Same method as above (production build,
`SITE_INDEXABLE=true`, Chrome, mobile emulation, Lighthouse run once per page).

| Page                                     | Performance                  | Accessibility | Best practices | SEO |
| ---------------------------------------- | ---------------------------- | ------------- | -------------- | --- |
| `/`                                      | 94                           | 100           | 100            | 100 |
| `/services`                              | 95                           | 100           | 100            | 100 |
| `/ourworks`                              | 96                           | 100           | 100            | 100 |
| `/ourworks/sample-60th-wedding-ceremony` | 95                           | 100           | 100            | 100 |
| `/aboutus`                               | 95                           | 100           | 100            | 100 |
| `/contactus`                             | 98                           | 100           | 100            | 100 |
| `/blog`                                  | 96                           | 100           | 100            | 100 |
| `/blog/choosing-an-event-planner`        | 96                           | 100           | 100            | 100 |
| `/faqs`                                  | 95                           | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur`           | 89 to 96 (see below)         | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/services`  | 94                           | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/ourworks`  | 89 to 92 (gallery exception) | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/aboutus`   | 94                           | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/contactus` | 95                           | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/blog`      | 96                           | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/faqs`      | 94                           | 100           | 100            | 100 |
| `/weddings`                              | 94                           | 100           | 100            | 100 |
| `/weddings/services`                     | 95                           | 100           | 100            | 100 |
| `/weddings/ourworks`                     | 95                           | 100           | 100            | 100 |
| `/weddings/aboutus`                      | 95                           | 100           | 100            | 100 |
| `/weddings/contactus`                    | 95                           | 100           | 100            | 100 |
| `/weddings/blog`                         | 96                           | 100           | 100            | 100 |
| `/weddings/faqs`                         | 94                           | 100           | 100            | 100 |

Accessibility is 100 on every page. CLS is 0 on the pages measured in detail (the navbar shrink only changes
transforms inside a fixed 72 px frame, and an e2e test checks that `main` does not move and that layout shift
stays under 0.05).

Zone 2 home and the Zone 2 gallery sit on the 90 line, as they did before this phase (home 89 to 96 and gallery
86 to 95 in the earlier reports). Measured on the same machine on the same day with the same method:

| Page                                    | Before Phase 1 | After Phase 1  |
| --------------------------------------- | -------------- | -------------- |
| `/`                                     | 94, 94         | 94, 94         |
| `/60th-wedding-thirukkadaiyur`          | 96, 91         | 96, 89, 88, 89 |
| `/60th-wedding-thirukkadaiyur/ourworks` | 94, 91         | 92, 89, 89     |

The phase added about 10 KB of gzipped JavaScript (205 KB against 195 KB on `/`; 214 KB against 203 KB on Zone 2
pages): the client parts of the header, mobile menu, announcement bar, floating buttons, headings and form.
Two things found while measuring are worth keeping:

- **Do not import the `components/graphics` or `components/motion` index files from site code.** A server page
  that imports an index file pulls every client component behind it into the page's JavaScript. Import the file
  you need (`@/components/motion/SplitHeading`). The index files are for the design lab.
- **Blur previews only on the priority photo.** Inlining a blurred preview for every Zone 2 photo added about
  40 KB of HTML and took the Zone 2 home from about 96 to 88. Lazy photos now keep the sandal colour of their
  frame instead.

---

## After the Zone 1 pages (Phase 2)

Run after the Home, Services, Our Works, About, Contact, Blog and FAQs pages of Zone 1 were redesigned. Same
method as above (production build with `SITE_INDEXABLE=true`, Chrome, mobile emulation, Lighthouse). Two full
passes over all 23 pages; the table shows both runs as "first, second".

| Page                                     | Performance        | Accessibility | Best practices | SEO |
| ---------------------------------------- | ------------------ | ------------- | -------------- | --- |
| `/`                                      | 92, 93             | 100           | 100            | 100 |
| `/services`                              | 94, 94             | 100           | 100            | 100 |
| `/ourworks`                              | 95, 95             | 100           | 100            | 100 |
| `/ourworks/sample-60th-wedding-ceremony` | 92, 92             | 100           | 100            | 100 |
| `/aboutus`                               | 93, 93             | 100           | 100            | 100 |
| `/contactus`                             | 95, 95             | 100           | 100            | 100 |
| `/blog`                                  | 96, 96             | 100           | 100            | 100 |
| `/blog/choosing-an-event-planner`        | 96, 96             | 100           | 100            | 100 |
| `/faqs`                                  | 93, 93             | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur`           | 93, 89 (see below) | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/services`  | 90, 93             | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/ourworks`  | 98, 88 (gallery)   | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/aboutus`   | 88, 94             | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/contactus` | 87, 95             | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/blog`      | 95, 96             | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/faqs`      | 85, 93             | 100           | 100            | 100 |
| `/weddings`                              | 86, 93             | 100           | 100            | 100 |
| `/weddings/services`                     | 92, 94             | 100           | 100            | 100 |
| `/weddings/ourworks`                     | 86, 94             | 100           | 100            | 100 |
| `/weddings/aboutus`                      | 87, 95             | 100           | 100            | 100 |
| `/weddings/contactus`                    | 92, 95             | 100           | 100            | 100 |
| `/weddings/blog`                         | 82, 96             | 100           | 100            | 100 |
| `/weddings/faqs`                         | 86, 94             | 100           | 100            | 100 |

**Every Zone 1 page is 92 or higher on both runs.** Accessibility, best practices and SEO are 100 everywhere.
CLS is 0.000 on the pages measured in detail, and an e2e test checks layout shift stays under 0.05 on every Zone 1
page.

About the Zone 2 and Zone 3 numbers: this phase did not change those pages (shared components only gained
opt-in variants), but this machine's results come in two bands. Some runs have a first paint of about 1.2 s and
score 93 to 96, others about 1.8 s and score 82 to 88, with the same page and the same build; in a re-run of the
low pages the same URLs scored 83 to 95. The lower band hit Zone 2 and Zone 3 pages in the first pass and, in
the second pass, none of them except the two documented borderline Zone 2 pages (home 89 and the gallery 88,
which have always sat on the 90 line: see "After the global components (Phase 1)"). I treat the first pass's low
values as machine noise rather than a regression, but they were not reproduced under a quieter run, so re-measure
Zone 2 and 3 on a different machine before launch.

What the phase cost in JavaScript and what was done about it:

- No new dependencies. The carousels are CSS scroll-snap with a few lines of script instead of `embla`; the
  Zone 1 home does not load `motion` except for the hero parallax (desktop with a mouse only, loaded on demand).
- The hero heading only moves (a transform), it never fades, so the largest paint is never held back.
- Page-specific client components (`zone1/*`) are imported by the pages that use them, never through an index
  file.

---

## After the Zone 2 pages (Phase 3)

Run after the Zone 2 (Milestone Weddings) pages were redesigned: home, services, our works (gallery), about,
contact, blog and FAQs. Same method as above (production build with `SITE_INDEXABLE=true`, Chrome, mobile
emulation, Lighthouse). Two full passes over all 23 pages on the final build; the table shows both runs as
"first, second".

| Page                                     | Performance | Accessibility | Best practices | SEO |
| ---------------------------------------- | ----------- | ------------- | -------------- | --- |
| `/`                                      | 92, 93      | 100           | 100            | 100 |
| `/services`                              | 92, 92      | 100           | 100            | 100 |
| `/ourworks`                              | 94, 94      | 100           | 100            | 100 |
| `/ourworks/sample-60th-wedding-ceremony` | 93, 93      | 100           | 100            | 100 |
| `/aboutus`                               | 93, 93      | 100           | 100            | 100 |
| `/contactus`                             | 95, 95      | 100           | 100            | 100 |
| `/blog`                                  | 96, 96      | 100           | 100            | 100 |
| `/blog/choosing-an-event-planner`        | 96, 96      | 100           | 100            | 100 |
| `/faqs`                                  | 92, 93      | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur`           | 87, 89      | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/services`  | 95, 92      | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/ourworks`  | 90, 91      | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/aboutus`   | 90, 89      | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/contactus` | 95, 95      | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/blog`      | 96, 96      | 100           | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/faqs`      | 93, 93      | 100           | 100            | 100 |
| `/weddings`                              | 92, 93      | 100           | 100            | 100 |
| `/weddings/services`                     | 94, 94      | 100           | 100            | 100 |
| `/weddings/ourworks`                     | 94, 94      | 100           | 100            | 100 |
| `/weddings/aboutus`                      | 95, 95      | 100           | 100            | 100 |
| `/weddings/contactus`                    | 95, 95      | 100           | 100            | 100 |
| `/weddings/blog`                         | 96, 96      | 100           | 100            | 100 |
| `/weddings/faqs`                         | 94, 92      | 100           | 100            | 100 |

Every Zone 1 and Zone 3 page is 92 or higher on both runs, accessibility, best practices and SEO are 100 on every
page, and CLS is 0.000 where it was measured in detail (an e2e test also keeps layout shift under 0.05 on every
Zone 2 page). **Two Zone 2 pages are below 90 on mobile in at least one run: the home page (87 and 89) and About
(90 and 89).** The gallery (90 and 91), services, contact, blog and FAQs are at or above 90.

These are the pages that were already on the line before this phase (home 89 to 96 and the gallery 86 to 95 in
the Phase 1 report), and this phase made the home page heavier. On the home page the largest paint is the hero
photo and is slow in Lighthouse's throttled model (about 3.5 s) while first paint, blocking time (under 80 ms),
layout shift (0.000) and speed index are all good. Removing every section below the trust band left the home
page's largest paint at about 3.2 s, so most of it comes from the hero and the page's stylesheets (about 19 KB of
CSS, which Lighthouse counts as render blocking), not from the sections lower down.

What was done to keep them as high as possible:

- `content-visibility: auto` on the sections far below the first screen of every Zone 2 page
  (`src/styles/surfaces.css`). On the home page this cut the transferred weight in the Lighthouse run from about
  1060 KB to about 490 KB and the style and layout work from about 1040 ms to about 685 ms.
- The hero photo (and the About photo) now ask for `fetchPriority="high"` with eager loading, which is what Next 16
  recommends (the older `priority` prop only adds a preload, and Lighthouse reported the photo as a low-priority
  request). Lighthouse's "LCP request discovery" check passes now; the gallery went from 87 to 90 and above.
- Half the marigold petals on phones, the sunburst hidden on phones, parallax and tilt desktop-only (as before),
  and the hero photo's slow zoom is a single 20 s run, not a loop.
- Every image except the hero is lazy; the gallery's first row (four pictures) is eager and the rest lazy, as
  an e2e test checks. The gallery's number badges sit outside the picture buttons so a button's name is its label.
- No new dependency; the tabs, sticky stack, ticket, ribbons and timelines are CSS and a few small client
  components.

Ideas if every Zone 2 page must be above 90 (not done, because each changes more than this phase's brief): inline
the page CSS (a `next.config` option), cut the hero photo's file size further, or simplify the photo ribbons (they
repeat their pictures for a seamless loop, which adds markup and about 94 KB of inline page data).

---

## After the Zone 3 pages (Phase 4)

Run after the Zone 3 (Weddings) pages were redesigned. Same method as above (production build with
`SITE_INDEXABLE=true`, Chrome, mobile emulation, Lighthouse). Two full passes over all 23 pages; "first, second".

| Page                                     | Performance | Accessibility | Best practices | SEO |
| ---------------------------------------- | ----------- | ------------- | -------------- | --- |
| `/`                                      | 92, 93      | 100, 100      | 100            | 100 |
| `/services`                              | 93, 93      | 100, 100      | 100            | 100 |
| `/ourworks`                              | 94, 94      | 100, 100      | 100            | 100 |
| `/ourworks/sample-60th-wedding-ceremony` | 93, 93      | 100, 100      | 100            | 100 |
| `/aboutus`                               | 92, 93      | 100, 100      | 100            | 100 |
| `/contactus`                             | 94, 94      | 100, 100      | 100            | 100 |
| `/blog`                                  | 96, 96      | 100, 100      | 100            | 100 |
| `/blog/choosing-an-event-planner`        | 93, 95      | 100, 100      | 100            | 100 |
| `/faqs`                                  | 93, 93      | 100, 100      | 100            | 100 |
| `/60th-wedding-thirukkadaiyur`           | 87, 89      | 100, 100      | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/services`  | 88, 95      | 100, 100      | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/ourworks`  | 88, 93      | 100, 100      | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/aboutus`   | 89, 93      | 100, 100      | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/contactus` | 94, 95      | 100, 100      | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/blog`      | 96, 96      | 100, 100      | 100            | 100 |
| `/60th-wedding-thirukkadaiyur/faqs`      | 93, 93      | 100, 100      | 100            | 100 |
| `/weddings`                              | 92, 91      | 96, 96        | 100            | 100 |
| `/weddings/services`                     | 92, 86      | 100, 100      | 100            | 100 |
| `/weddings/ourworks`                     | 92, 93      | 100, 100      | 100            | 100 |
| `/weddings/aboutus`                      | 93, 93      | 100, 100      | 100            | 100 |
| `/weddings/contactus`                    | 93, 93      | 100, 100      | 100            | 100 |
| `/weddings/blog`                         | 96, 96      | 100, 100      | 100            | 100 |
| `/weddings/faqs`                         | 93, 93      | 100, 100      | 100            | 100 |

All seven Zone 3 pages are at or above 91 on mobile except one run of `/weddings/services` (92, 86; the first run
was 92). Zone 1 pages are 92 or higher. Zone 2 still has pages that dip below 90 in some runs (home 87 and 89,
and single low runs on services, gallery and About; see the Phase 3 section for why).

**Open item (closed in Phase 5):** `/weddings` scored 96 on accessibility; see the Phase 5 section.

## After final polish (Phase 5)

Run after the cleanup, print rules and the Zone 3 ribbon contrast fix. Same method as above (production build with
`SITE_INDEXABLE=true` and `NEXT_PUBLIC_SITE_URL=http://localhost:3300`, Chrome, mobile emulation, Lighthouse). Two full
passes over all 23 pages; "first, second". The server must be started with `SITE_INDEXABLE=true` as well:
`/ourworks` reads `searchParams`, so it renders per request, and without the variable it serves `noindex` (SEO 66)
even though the build had it.

| Page                                     | Performance | Accessibility | Best practices | SEO      |
| ---------------------------------------- | ----------- | ------------- | -------------- | -------- |
| `/`                                      | 92, 93      | 100, 100      | 100, 100       | 100, 100 |
| `/services`                              | 93, 92      | 100, 100      | 100, 100       | 100, 100 |
| `/ourworks`                              | 94, 94      | 100, 100      | 100, 100       | 100, 100 |
| `/ourworks/sample-60th-wedding-ceremony` | 93, 93      | 100, 100      | 100, 100       | 100, 100 |
| `/aboutus`                               | 93, 93      | 100, 100      | 100, 100       | 100, 100 |
| `/contactus`                             | 95, 94      | 100, 100      | 100, 100       | 100, 100 |
| `/blog`                                  | 96, 96      | 100, 100      | 100, 100       | 100, 100 |
| `/blog/choosing-an-event-planner`        | 95, 95      | 100, 100      | 100, 100       | 100, 100 |
| `/faqs`                                  | 93, 93      | 100, 100      | 100, 100       | 100, 100 |
| `/60th-wedding-thirukkadaiyur`           | 82, 84      | 100, 100      | 100, 100       | 100, 100 |
| `/60th-wedding-thirukkadaiyur/services`  | 91, 91      | 100, 100      | 100, 100       | 100, 100 |
| `/60th-wedding-thirukkadaiyur/ourworks`  | 88, 88      | 100, 100      | 100, 100       | 100, 100 |
| `/60th-wedding-thirukkadaiyur/aboutus`   | 89, 89      | 100, 100      | 100, 100       | 100, 100 |
| `/60th-wedding-thirukkadaiyur/contactus` | 94, 94      | 100, 100      | 100, 100       | 100, 100 |
| `/60th-wedding-thirukkadaiyur/blog`      | 96, 96      | 100, 100      | 100, 100       | 100, 100 |
| `/60th-wedding-thirukkadaiyur/faqs`      | 93, 93      | 100, 100      | 100, 100       | 100, 100 |
| `/weddings`                              | 85, 92      | 100, 100      | 100, 100       | 100, 100 |
| `/weddings/services`                     | 93, 90      | 100, 100      | 100, 100       | 100, 100 |
| `/weddings/ourworks`                     | 86, 93      | 100, 100      | 100, 100       | 100, 100 |
| `/weddings/aboutus`                      | 93, 93      | 100, 100      | 100, 100       | 100, 100 |
| `/weddings/contactus`                    | 93, 93      | 100, 100      | 100, 100       | 100, 100 |
| `/weddings/blog`                         | 96, 96      | 100, 100      | 100, 100       | 100, 100 |
| `/weddings/faqs`                         | 93, 92      | 100, 100      | 100, 100       | 100, 100 |

**Closed:** the Phase 4 open item is fixed. `/weddings` is now 100 for accessibility (the "Sample" ribbon on the case
study cards was 4.08:1 against its background; it now uses the AA-safe text colour in Zone 3). Accessibility, best
practices and SEO are 100 on every page in both passes.

**Performance.** All Zone 1 pages score 92 to 96. The other pages mostly score 90 or above, but this machine's runs
vary by several points, so a few runs are lower:

- Zone 2 home: 82 and 84 (it was 87 and 89 in Phase 4; the page is unchanged, so this run was slower overall, but
  it stays below 90). Zone 2 gallery 88, 88 and About 89, 89 are also under 90, and Zone 2 services is 91 and 91.
  The cause is the same as in Phase 3: the large hero photo's simulated LCP and the render-blocking stylesheets.
  Getting these over 90 reliably needs a config change (for example inlining the CSS), which this phase may not make.
- Zone 3: single low runs on `/weddings` (85 on the first pass, 92 on the second), `/weddings/ourworks` (86, then 93)
  and `/weddings/services` (90 on the second pass).

I did not change the hero zoom animation any further: moving it to wide screens only gave no measurable change.

Other checks in this phase: 320px wide and 200% zoom (640px window) show no sideways scroll on any of the 21
pages; print leaves out the header and floating buttons; the header links, the enquiry form in each
zone, heading order, unique ids and named images and buttons are covered by `tests/e2e/phase5.spec.ts`.

## After the Gallery and Testimonials pages

Run on a fresh clone of the committed code with a clean `npm ci` and a clean production build (`npm run build`), served
with `next start -p 3300`, in Chrome with Lighthouse mobile emulation (`scripts/lighthouse.mjs`, which now also prints
CLS and LCP). Three runs per page; the table shows the median. These pages hold the real content only (the two Zone 2
albums and the four Zone 2 testimonials); Zone 3 has no content yet, so its pages show the empty state. Accessibility,
best practices and SEO were 100 on every page in every run. CLS was 0 on every page, so the album pages meet the
CLS < 0.05 target.

| Page                                                              | Performance (median of 3) | CLS |
| ----------------------------------------------------------------- | ------------------------- | --- |
| `/gallery`                                                        | 90                        | 0   |
| `/testimonials`                                                   | 88                        | 0   |
| `/60th-wedding-thirukkadaiyur/gallery`                            | 89                        | 0   |
| `/60th-wedding-thirukkadaiyur/gallery/basic-service-ceremonies`   | 88                        | 0   |
| `/60th-wedding-thirukkadaiyur/gallery/premium-service-ceremonies` | 89                        | 0   |
| `/60th-wedding-thirukkadaiyur/testimonials`                       | 89                        | 0   |
| `/weddings/gallery` (empty state)                                 | 94                        | 0   |
| `/weddings/testimonials` (empty state)                            | 94                        | 0   |
| `/contactus`                                                      | 92                        | 0   |
| `/60th-wedding-thirukkadaiyur/contactus`                          | 91                        | 0   |
| `/weddings/contactus`                                             | 92                        | 0   |

**Open item: five pages are 1 to 2 points under 90** (`/testimonials` 88, Zone 2 gallery 89, both Zone 2 albums 88 and
89, Zone 2 testimonials 89). The threshold was not lowered. What is behind it: the largest element on each is the first
photo, which is already a 16 to 20 KB image sent with `fetchpriority="high"` and finished loading within about 25 ms of
the page response in a local run; the 3.6 to 3.9 s LCP comes from Lighthouse's simulated slow-4G and 4x CPU throttling of
the page's own render-blocking CSS and JavaScript, the same cause recorded for the Zone 2 pages in earlier phases
(Zone 2 home 82 and 84, gallery 88, About 89 in Phase 5). Things tried, none decisive (each moved the score by 0 to 2
points, within this machine's run-to-run noise of about 3): fewer photos rendered on the first screen, lighter 384 px
photo requests at quality 60, two eager images with the first at high priority, `preload` for the first image, and
dropping the decorative backgrounds. Kept: quality 60 thumbnails, two columns on phones, eager count 2. Not done because
it needs a config change outside this task: inlining the CSS for these routes.
