# Iraivi Events: Zone 1 (Main Site) Build Pack

**Self-contained.** Save as `docs/zone1-build-pack.md` in a new repo. Claude Code needs nothing else. All copy, blogs, FAQs, config values and design tokens are in this file. The owner will edit values later; everything is built to be edited without touching UI code (see Section 11).

---

## 0. How to use this file

**Option A: one go.** Paste into Claude Code:

```
Read docs/zone1-build-pack.md completely. Build the entire Zone 1 main site by executing Phases 1 to 9 in order. After each phase: run typecheck, lint, tests; check that phase's acceptance list; make a Conventional Commit; then continue. Use the exact copy, values and tokens in the file; do not invent different content. Follow the Engineering Standards (Section 2). Update README.md and .env.example whenever you add config or env variables. At the end, print a summary of anything that failed an acceptance check.
```

**Option B: phase by phase (saves usage, easier to review).** Paste:

```
Read docs/zone1-build-pack.md. Execute ONLY Phase <N>. Follow the Engineering Standards (Section 2), use the exact copy/values/tokens from the file, check the Phase <N> acceptance list, commit with a Conventional Commit, then stop and summarise. Update README.md and .env.example if you add config or env variables.
```

Phase 1 is a prerequisite for all others. Phases 2 to 9 depend on earlier phases in order.

---

## 1. Project brief

**Business:** Iraivi Events, event management company in Mayiladuthurai / Thirukkadaiyur, Tamil Nadu. Core business: 60th and 80th wedding ceremonies (Shashtiapthapoorthi, Sadabishekam). Expanding into 70th weddings and regular weddings.

**Domain:** iraivievents.in. **Stack:** Next.js (App Router, latest stable), TypeScript strict, one codebase, multipage, deployed later to Hostinger (Node.js) using `output: "standalone"`. Mobile first, fast, SEO friendly, accessible.

**Three zones, one codebase (only Zone 1 is built now):**
- Zone 1 Main site `/`: `/`, `/services`, `/ourworks`, `/aboutus`, `/contactus`, `/blog`, `/faqs`
- Zone 2 Milestone Weddings `/60th-wedding-thirukkadaiyur/*` (later)
- Zone 3 Weddings `/weddings/*` (later)

Zone 1 `/services` shows exactly two cards: Milestone Weddings -> `/60th-wedding-thirukkadaiyur`, Weddings -> `/weddings`. Those target routes do not exist yet; they will 404 until Zones 2 and 3 are built. That is expected.

**Primary conversion actions:** Call (+91 9962840408) and WhatsApp, then the enquiry form. Floating WhatsApp button on all pages; sticky call bar on mobile.

**Language:** English now. Build i18n-ready so Tamil can be added later (see Section 2). Do not write Tamil text now.

**Design decisions already made for the codebase so Zones 2 and 3 plug in cleanly:**
- Zone 1 route group `src/app/(main)/`. Future zones live at `src/app/60th-wedding-thirukkadaiyur/` and `src/app/weddings/`.
- Each zone layout sets `data-zone="<zone>"` on its root element; CSS variables are overridden per zone. Components never know their zone; they receive nav items, contact info and options as props.

---

## 2. Engineering Standards (apply to everything)

- **TypeScript strict.** No `any` unless justified in a comment.
- **Modular.** One responsibility per file/component/function. No duplicated logic. Shared UI in `src/components` (reused by all zones later).
- **Content separate from code.** All page text, services, FAQs, case studies, blog posts live in `src/content` (typed TS or MDX). Never hardcode copy in components.
- **i18n-ready.** All user-facing copy in content files uses `type LocalizedString = { en: string; ta?: string }`. A helper `t(value, locale = "en")` falls back to `en`. Only `en` is filled now.
- **Config and env.** All settings in `src/config`. Secrets and environment values only in `.env`; never commit `.env`; maintain a documented `.env.example`. Validate env at startup with zod and fail with a clear message if required values are missing or malformed.
- **Logging.** Central pino logger (`src/lib/logger.ts`). No `console.log` in committed code (ESLint rule `no-console`). Logs go to `/logs` (gitignored, with `.gitkeep`), levels error/warn/info/debug, with rotation (pino-roll or equivalent). Redact phone, email, name and message fields. Never log personal data in plain text.
- **Error handling.** Error boundaries; custom 404, error and global-error (500) pages; zod validation and sanitisation of form input on client and server; rate limiting and honeypot on the enquiry form.
- **Code quality.** ESLint (next, typescript-eslint, jsx-a11y), Prettier, EditorConfig, Husky + lint-staged, commitlint (Conventional Commits). Meaningful names, small functions, comments only for the "why".
- **Testing.** Vitest + React Testing Library for utilities and components; Playwright for key flows (enquiry form, navigation).
- **Accessibility and performance.** Semantic HTML, one H1 per page, alt text, keyboard navigation with visible focus, WCAG AA contrast, `next/image`, lazy loading below the fold, Lighthouse mobile 90+.
- **Colours.** Tokens only. Never hardcode hex in components.
- **Docs.** README (overview, stack, folder structure, setup, env variables, scripts, how to edit content, how to deploy to Hostinger, troubleshooting), `docs/architecture.md`, `CHANGELOG.md`.
- **Always** update README.md and .env.example when adding config or env variables.

---

## 3. Design system

### 3.1 Colour tokens

Define every colour once in `src/config/theme.ts` and as CSS variables in `src/styles/tokens.css` (`:root`). Light theme only; no dark mode.

| Token | Value | Use |
|-------|-------|-----|
| `--color-primary` | `#7A1F2B` | Kumkum Maroon: headings, buttons, navbar, key accents |
| `--color-primary-dark` | `#561520` | Deep Maroon: footer, hover and active states |
| `--color-accent` | `#C9962B` | Turmeric Gold: ornaments, dividers, borders, icons (decorative only) |
| `--color-accent-text` | `#8A5F10` | Gold-coloured TEXT on light backgrounds (never use accent for text) |
| `--color-background` | `#FFF9EE` | Ivory: main page background |
| `--color-surface` | `#F5E9D3` | Sandal: alternate sections, cards, bands |
| `--color-text` | `#2B2220` | Warm Charcoal: body text |
| `--color-text-muted` | `#6B5B54` | Captions, secondary text |
| `--color-success` | `#2F6B3F` | Success messages |
| `--color-error` | `#B3261E` | Form errors |
| `--color-whatsapp` | `#25D366` | WhatsApp button only |
| `--color-border` | `#E3D3B5` | Card and input borders |
| `--color-on-primary` | `#FFF9EE` | Text on maroon backgrounds (ivory) |

Also stub (do not use in Zone 1) in `tokens.css`:

```css
[data-zone="weddings"] {
  --color-accent: #B76E79;
  --color-accent-text: #8A4650;
  --color-secondary: #14575C;
}
```

Zone 1 root element: `data-zone="main"` with the core palette. Ratio roughly 60% ivory/sandal, 30% maroon, 10% gold. WhatsApp green on the WhatsApp button only. Verify every text/background pair meets 4.5:1 for body text.

### 3.2 Buttons
- Primary: maroon background, ivory text, deep maroon on hover/active.
- Secondary: gold outline (`--color-accent` border), maroon text.
- WhatsApp: `--color-whatsapp` background, white or dark text that meets AA contrast (check it; use `--color-text` if white fails).
- Minimum tap target 44x44px. Visible 2px focus ring using `--color-primary`.

### 3.3 Typography
Load via `next/font` with `display: swap`; define font tokens in the theme config.
- Headings: **Playfair Display** (weights 600, 700)
- Body: **Inter** (weights 400, 500, 600)
- Tamil (loaded now, used later): **Noto Serif Tamil** (headings), **Noto Sans Tamil** (body); apply via `:lang(ta)` rules.
- Scale: fluid `clamp()` sizes. Body 16 to 18px, line-height 1.6. H1 about 32px mobile to 56px desktop.

### 3.4 Ornaments and imagery (no photos exist yet)
- Create original, simple SVG ornaments as components in `src/components/ui/ornaments/`, coloured only via tokens (`currentColor` / CSS vars): `OrnamentDivider` (a thin gold line with a small central lotus/diamond motif), `TempleBorder` (repeating geometric border strip, used at top of hero and above footer), `KolamPattern` (subtle dot-and-loop pattern used as faint background at under 8% opacity), `WaveBand` (soft curved sandal section separator).
- Logo: text wordmark "Iraivi Events" in Playfair Display with a small SVG lotus mark (original). Create `src/components/ui/Logo.tsx`.
- Photos: none yet. `src/content/media.ts` maps image slots (`hero`, `about`, case study galleries) to optional `src`/`alt`. When `src` is undefined, the slot renders a tasteful ornamental fallback (sandal block + `KolamPattern` + a lotus icon) with no broken images. Document in README how to drop photos into `public/images/` and set `src`.
- Icons: use `lucide-react` (tree-shaken), gold decorative or maroon.

---

## 4. Config values (use these exactly; owner edits later)

**`src/config/site.ts`**
```
name: "Iraivi Events"
tagline: "Celebrations planned with care and devotion"
url: from env NEXT_PUBLIC_SITE_URL (default http://localhost:3000)
locale: "en-IN"
areaServed: ["Mayiladuthurai", "Thirukkadaiyur", "Tamil Nadu"]
```

**`src/config/contact.ts`**
```
phoneDisplay: "+91 99628 40408"
phoneTel: "+919962840408"
whatsappNumber: "919962840408"
whatsappLink: "https://wa.me/919962840408"
whatsappDefaultMessage: "Hello Iraivi Events, I would like to know more about your services."
email: "hello@iraivievents.in"
addressLines: ["Thirukkadaiyur", "Mayiladuthurai", "Tamil Nadu, India"]
hours: "Monday to Sunday, 9:00 AM to 8:00 PM"
mapEmbedUrl: "https://www.google.com/maps?q=Thirukkadaiyur,+Mayiladuthurai&output=embed"
social: []   // empty array; footer hides social links when empty
```

**`src/config/features.ts`**
```
ENABLE_BLOG: true
SHOW_SAMPLE_CONTENT: true     // sample case studies show with a "Sample" badge; set false to hide them
DIRECT_GA4: false             // GA4 and Clarity are configured inside GTM by default, to avoid double-counting
DIRECT_CLARITY: false
```

**`src/config/navigation.ts`** (keyed by zone; only `main` now)
```
main: [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Works", href: "/ourworks" },
  { label: "About Us", href: "/aboutus" },
  { label: "Blog", href: "/blog" },        // hidden if ENABLE_BLOG is false
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contactus" },
]
```

**`src/config/seo.ts`**
```
titleTemplate: "%s | Iraivi Events"
defaultTitle: "Iraivi Events | Event Management in Mayiladuthurai & Thirukkadaiyur"
defaultDescription: "Iraivi Events plans milestone wedding ceremonies and weddings in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu. Call or WhatsApp to begin."
ogImage: "/og-default.png"   // generate a simple branded 1200x630 PNG (maroon background, ivory wordmark, gold border) at build time or commit it
```

**`.env.example`** (document each line with a comment)
```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SITE_INDEXABLE=false
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_GA4_ID=
NEXT_PUBLIC_CLARITY_ID=
NEXT_PUBLIC_GSC_VERIFICATION=
SMTP_HOST=
SMTP_PORT=465
SMTP_USER=
SMTP_PASS=
SMTP_SECURE=true
ENQUIRY_TO_EMAIL=hello@iraivievents.in
ENQUIRY_FROM_EMAIL=no-reply@iraivievents.in
LOG_LEVEL=info
```
Env rules (zod): analytics IDs and GSC optional. SMTP vars required only when `NODE_ENV=production`. In development with no SMTP, the enquiry API skips sending, logs `enquiry.dev_skip` (no personal data) and returns success.

`SITE_INDEXABLE` (default false): when false, every page gets `noindex` and `robots.txt` disallows all. Set to true at deployment time.

---

## 5. Folder structure

```
src/app/layout.tsx                 root: html lang, fonts, TrackingScripts
src/app/(main)/layout.tsx          Zone 1 layout, data-zone="main"
src/app/(main)/page.tsx            /
src/app/(main)/services/page.tsx
src/app/(main)/ourworks/page.tsx
src/app/(main)/ourworks/[slug]/page.tsx
src/app/(main)/aboutus/page.tsx
src/app/(main)/contactus/page.tsx
src/app/(main)/blog/page.tsx
src/app/(main)/blog/[slug]/page.tsx
src/app/(main)/faqs/page.tsx
src/app/api/enquiry/route.ts
src/app/not-found.tsx, error.tsx, global-error.tsx
src/app/sitemap.ts, robots.ts
src/components/ui/                 Button, Container, Section, Heading, Card, Accordion, Logo, SkipLink, VisuallyHidden, TestimonialCard, Gallery, ornaments/
src/components/layout/             Navbar, MobileMenu, Footer, FloatingWhatsApp, StickyCallBar, TrackingScripts
src/components/sections/           Hero, ZoneCards, ProcessSteps, WhyUs, WorksPreview, TestimonialsStrip, FaqTeaser, CtaBand, ServiceCard, CaseStudyCard, CaseStudyGrid, StoryBlock, ValuesGrid, ContactDetails, MapEmbed, PostCard, PostList, FaqList
src/components/forms/EnquiryForm.tsx
src/components/seo/JsonLd.tsx
src/content/main/                  home.ts, services.ts, about.ts, contact.ts, faqs.ts, layout.ts, enquiry.ts, ourworks.ts, blog.ts
src/content/case-studies/          *.ts (typed)
src/content/blog/main/             *.mdx
src/content/media.ts
src/config/                        site, navigation, seo, theme, contact, features
src/lib/                           logger, env, utils (t helper), validators, rateLimit, mailer, seo (buildMetadata), caseStudies, blog, jsonld/
src/styles/                        tokens.css, globals.css
public/                            static assets, og-default.png, images/
logs/.gitkeep
docs/                              architecture.md, zone1-build-pack.md
tests/                             unit/, e2e/
```

Sections that depend on content hide themselves cleanly when their data array is empty (for example Testimonials). Do not render empty headings.

---

## 6. Build phases and acceptance

### Phase 1: Foundation
Scaffold Next.js (App Router, TS strict, `output: "standalone"`). Use CSS variables + CSS Modules (no Tailwind) unless you document a strong reason in `docs/architecture.md`. Create the folder structure (Section 5), config files (Section 4), `tokens.css` (Section 3.1), fonts (3.3), env validation, pino logger with rotation, `t()` helper and `LocalizedString` type, `buildMetadata()` (title template, description, canonical, Open Graph, Twitter; forces `noindex` when `SITE_INDEXABLE=false`), UI primitives (Button, Container, Section with `ivory`/`sandal` variants, Heading, Card, Accordion, SkipLink, VisuallyHidden, Logo), ornaments (3.4), `not-found.tsx`, `error.tsx`, `global-error.tsx` (with Call and WhatsApp buttons), tooling (ESLint, Prettier, EditorConfig, Husky, lint-staged, commitlint, Vitest + RTL, Playwright), scripts (`dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:e2e`), `.gitignore`, README skeleton, CHANGELOG, `docs/architecture.md`.

Acceptance:
- [ ] `typecheck`, `lint`, `test`, `build` pass
- [ ] Missing/invalid required env fails with a readable message (production only for SMTP)
- [ ] Grep shows hex colours only in `theme.ts` and `tokens.css`
- [ ] Logger writes to `/logs` and redacts phone/email/name/message
- [ ] 404 and 500 pages render with tokens
- [ ] Unit tests for `t()`, `buildMetadata`, Button, Accordion

### Phase 2: Layout and conversion elements
`(main)/layout.tsx` sets `data-zone="main"`. Build Navbar (logo, nav from config, Call + WhatsApp buttons; Blog link hidden when `ENABLE_BLOG` false), accessible MobileMenu (focus trap, Esc closes, aria attributes), Footer (deep maroon, ivory text, `TempleBorder` on top; columns: brand + tagline, quick links, contact details, "Our services" with the two zone links; copyright `© {year} Iraivi Events`), FloatingWhatsApp (bottom-right, prefilled message from contact config), StickyCallBar (mobile only, Call + WhatsApp; add bottom padding to avoid covering content; floating button and call bar must not overlap each other), SkipLink, landmarks. `TrackingScripts`: GTM from `NEXT_PUBLIC_GTM_ID` via `next/script`; Google Search Console verification meta from env; GA4/Clarity direct loaders only if flags are on; nothing renders when IDs are missing; nothing loads in development.

Footer copy (in `content/main/layout.ts`):
- Tagline: "Event management in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu."
- Footer services links: "Milestone Weddings (60th, 70th, 80th)" -> `/60th-wedding-thirukkadaiyur`, "Weddings" -> `/weddings`
- Footer note: "Call or WhatsApp us to start planning."

Acceptance:
- [ ] 360px: no horizontal scroll; menu works by keyboard and touch
- [ ] Logical tab order, visible focus
- [ ] `tel:` and `wa.me` links correct
- [ ] No tracking scripts without env IDs
- [ ] Tests for Navbar (Blog hidden when flag off) and MobileMenu

### Phase 3: Enquiry form and API (shared, zone-agnostic)
`EnquiryForm` props: `eventTypeOptions`, `source`, `onSuccess?`. Fields: Name (required), Phone (required, Indian mobile 10 digits, optional +91 prefix), Event type (select), Preferred date (optional), Message (optional, max 1000 chars), consent checkbox (required), hidden honeypot. Shared zod schema in `src/lib/validators.ts` used on client and server. API route `src/app/api/enquiry/route.ts`: re-validate, sanitise, honeypot (silent success, no email), per-IP rate limit 5 submissions per 10 minutes (in-memory; document the single-process limitation), SMTP email via `src/lib/mailer.ts` (nodemailer), generic error messages, log outcome and `source` only. UX: inline errors with `aria-describedby`, `aria-live` status, disabled state while sending, success message with Call/WhatsApp fallbacks. Copy in `content/main/enquiry.ts` (Section 7.9).

Acceptance:
- [ ] Invalid phone / empty name rejected on client and server
- [ ] Honeypot submission not emailed
- [ ] 6th rapid submission returns the rate-limit message
- [ ] No personal data in `/logs` after test submissions
- [ ] Vitest tests for validators and EnquiryForm (mailer mocked)

### Phase 4: Home `/`
Build per Section 7.1 using content from `content/main/home.ts`. Section order: Hero, ZoneCards, ProcessSteps, WhyUs, WorksPreview (first 3 case studies; hidden if none or if `SHOW_SAMPLE_CONTENT` is false and all are samples), TestimonialsStrip (hidden when empty), FaqTeaser (featured FAQs), CtaBand with EnquiryForm (anchor `#enquiry`). Alternate Section variants ivory/sandal. One H1. Hero uses ornamental fallback.

Acceptance:
- [ ] Sections follow the order above; empty ones hide
- [ ] Zone cards link to `/60th-wedding-thirukkadaiyur` and `/weddings` and are keyboard operable
- [ ] Lighthouse mobile >= 90
- [ ] No copy hardcoded in components

### Phase 5: Services `/services`
Build per Section 7.2. Exactly two cards. Breadcrumb JSON-LD.

Acceptance: [ ] exactly two cards, each with one accessible link; [ ] content only from `content/main/services.ts`.

### Phase 6: Our Works `/ourworks` and `/ourworks/[slug]`
Case study type: `slug, title, zone ("milestone"|"weddings"), eventType, summary, challenge, arrangements[], outcome, images[] (optional), isSample, consentGiven`. Index with filter All / Milestone Weddings / Weddings (query param `?zone=`, canonical to `/ourworks`). Detail page sections: summary, event type, challenge, what we arranged, outcome, gallery (hidden if no images), CTA. Cases with `isSample` show a "Sample" badge and are hidden when `SHOW_SAMPLE_CONTENT` is false. Cases with `consentGiven=false` are never rendered or listed in the sitemap. `generateStaticParams`. Shared `Gallery` (keyboard-accessible lightbox, lazy images). Content in Section 10.

Acceptance: [ ] filter and consent logic unit-tested; [ ] Sample badge visible; [ ] flag hides samples and the page shows the empty state copy from Section 7.3.

### Phase 7: About `/aboutus` and Contact `/contactus`
Build per Sections 7.4 and 7.5. Contact: Call and WhatsApp buttons first, then EnquiryForm (`source: "main-contact"`), then address/hours/email, then `MapEmbed` (loads Google Maps only after clicking "Load map"). LocalBusiness JSON-LD with: name, url, telephone, email, areaServed, address (`addressLocality: "Thirukkadaiyur"`, `addressRegion: "Tamil Nadu"`, `addressCountry: "IN"`), openingHours from config.

Acceptance: [ ] no map request before click; [ ] form works end to end (mailer mocked); [ ] About hides Team section when no team data.

### Phase 8: Blog and FAQs
Blog: MDX posts in `src/content/blog/main/` with zod-validated frontmatter (`title, description, date, author, tags, status`); only `status: "confirmed"` published; index with `PostCard`s, `[slug]` page, reading time, related posts by shared tag, Article JSON-LD; gated by `ENABLE_BLOG` (when false: routes 404, no nav, no sitemap). Use `next-mdx-remote` or `@next/mdx`; document the choice. Invalid frontmatter must fail the build with a clear message. Posts in Section 8.
FAQs: `/faqs` page grouped by category, using shared `Accordion`, deep-linkable by `#id`; FAQPage JSON-LD built from the FAQ content. Content in Section 9.

Acceptance: [ ] all 4 posts render with correct metadata; [ ] `ENABLE_BLOG=false` gives 404; [ ] FAQ deep links open the right item; [ ] unit tests for the FAQ JSON-LD builder and blog frontmatter validation.

### Phase 9: SEO finish, tests, docs
- `sitemap.ts`: all Zone 1 routes + published case studies (non-sample only when samples hidden; never `consentGiven=false`) + published posts. Structured so Zones 2 and 3 can add routes.
- `robots.ts`: disallow all when `SITE_INDEXABLE=false`; otherwise allow and reference sitemap.
- Every page: unique title, description, canonical, OG.
- JSON-LD: LocalBusiness (home and contact), FAQPage (/faqs), Article (blog posts), Breadcrumb (inner pages). Review schema only if testimonials data exists (it is empty now: emit none).
- Playwright e2e: navigate every nav link on mobile and desktop viewports; submit enquiry (success + validation failure); `/services` cards have correct hrefs; skip link and keyboard menu; 404 page.
- Run Lighthouse (mobile) on every page, fix below 90, record in `docs/performance.md`.
- Finish README: overview, stack, folder structure, setup, env variables, scripts, how to edit content (Section 11), how to add photos, how to deploy to Hostinger (build, `standalone` output, start command, env setup), troubleshooting. Finish `docs/architecture.md` and `CHANGELOG.md`.

Acceptance: [ ] all unit and e2e tests pass; [ ] Lighthouse mobile >= 90 on every page or documented exception; [ ] `SITE_INDEXABLE=false` gives noindex + robots disallow; [ ] sitemap lists only real routes; [ ] README complete.

---

## 7. Page content (use exactly; stored in `src/content/main/*.ts`)

### 7.1 Home `/`

**SEO**
- Title: `Iraivi Events | Event Management in Mayiladuthurai & Thirukkadaiyur`
- Description: `Iraivi Events plans milestone wedding ceremonies and weddings in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu. Call or WhatsApp to begin.`

**Hero** (maroon-tinted ivory background with `KolamPattern`, `TempleBorder` at top)
- Eyebrow: `Event management in Mayiladuthurai & Thirukkadaiyur`
- H1: `Celebrations planned with care, devotion and attention to every detail`
- Subline: `From milestone wedding ceremonies to family weddings, Iraivi Events takes care of the planning so your family can be present in every moment.`
- Buttons: `Call +91 99628 40408` (primary, tel:), `WhatsApp us` (WhatsApp), `Send an enquiry` (secondary, `#enquiry`)
- Under buttons, three small icon items: `One point of contact` · `Planned around your family's traditions` · `Easy to reach by call or WhatsApp`

**ZoneCards** (sandal section)
- Heading: `Two ways we celebrate with you`
- Subheading: `Choose the occasion that fits your family.`
- Card 1: title `Milestone Weddings`; tag `60th · 70th · 80th`; text `Honour your parents and grandparents with a ceremony arranged with dignity and comfort, planned around the traditions your family follows.`; button `Explore Milestone Weddings` -> `/60th-wedding-thirukkadaiyur`
- Card 2: title `Weddings`; tag `Traditional and contemporary`; text `From the first conversation to the final farewell, we coordinate the details of your wedding so both families can enjoy the celebration.`; button `Explore Weddings` -> `/weddings`

**ProcessSteps** (ivory section)
- Heading: `How we work`
- Step 1: `Tell us about your celebration` / `Call, WhatsApp or fill in the short form. Share the occasion, the approximate date and the number of guests.`
- Step 2: `We plan it with you` / `We discuss your requirements, your family's customs and your budget, then prepare a clear plan and quote.`
- Step 3: `Celebrate without worry` / `Our team coordinates the arrangements on the day so you can focus on your family and the moment.`

**WhyUs** (sandal section)
- Heading: `Why families choose Iraivi Events`
- Item 1 `A single point of contact` / `One person to speak to, from the first call to the end of the event, so nothing gets lost between vendors.`
- Item 2 `Respect for tradition` / `We plan around the customs and the timings your family and priest decide, and we never rush a ceremony.`
- Item 3 `Comfort for elders` / `Seating, access, rest and timing are planned with senior guests in mind.`
- Item 4 `Clear communication` / `You know what is planned, who is doing what, and what it costs, before you commit.`

**WorksPreview**
- Heading: `Recent celebrations`
- Subheading: `A look at the kind of celebrations we plan.`
- Link: `View all our works` -> `/ourworks`

**TestimonialsStrip**: renders only if testimonials exist. Heading `Words from families`. Data array empty now.

**FaqTeaser**
- Heading: `Common questions`
- Shows FAQs marked `featured: true` (4), link `See all FAQs` -> `/faqs`

**CtaBand** (maroon background, ivory text, contains EnquiryForm, id `enquiry`)
- Heading: `Let us help you plan your celebration`
- Text: `Call, WhatsApp or send an enquiry. We will get back to you.`
- `source: "main-home"`

**Home event type options:** `60th wedding`, `70th wedding`, `80th wedding (Sadabishekam)`, `Wedding`, `Other`

### 7.2 Services `/services`

**SEO**
- Title: `Our Services`
- Description: `Milestone wedding ceremonies (60th, 70th, 80th) and weddings, planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.`

- H1: `Our Services`
- Intro: `Two ways we can help you celebrate. Choose the one that fits your occasion, and we will take it from there.`
- Card 1: title `Milestone Weddings (60th, 70th, 80th)`; text `Ceremonies that honour a couple's long life together, arranged with dignity, comfort and respect for your family's traditions.`; list: `Venue and seating arrangements`, `Decoration and stage`, `Catering coordination`, `Photography and videography coordination`, `Guest hospitality and welcome`, `Coordination with your priest and family`; button `Explore Milestone Weddings` -> `/60th-wedding-thirukkadaiyur`
- Card 2: title `Weddings`; text `Complete wedding coordination for traditional and contemporary celebrations, so the families can enjoy every moment.`; list: `Venue and hall arrangements`, `Decoration and stage`, `Catering coordination`, `Photography and videography coordination`, `Guest welcome and accommodation help`, `On-the-day coordination`; button `Explore Weddings` -> `/weddings`
- ProcessSteps reused (same content as home).
- CtaBand (`source: "main-services"`): heading `Not sure which one fits?`; text `Tell us about your occasion and we will guide you.`

### 7.3 Our Works `/ourworks`

**SEO**
- Title: `Our Works`
- Description: `A look at the milestone wedding ceremonies and weddings planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.`

- H1: `Our Works`
- Intro: `A look at the kind of celebrations we plan, from milestone wedding ceremonies to family weddings.`
- Filter labels: `All`, `Milestone Weddings`, `Weddings`
- Sample badge text: `Sample`
- Sample note shown under intro when samples are visible: `These are sample entries that show how each celebration is presented. Real case studies are added as we publish them.`
- Empty state: `Our recent work is being added. Call or WhatsApp us to see examples.`
- Detail page CTA: heading `Planning something similar?`; text `Tell us about your celebration and we will help you plan it.`; `source: "main-ourworks"`

### 7.4 About `/aboutus`

**SEO**
- Title: `About Us`
- Description: `Iraivi Events is an event management company in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu, specialising in milestone wedding ceremonies and weddings.`

- H1: `About Iraivi Events`
- Story heading: `Our story`
- Story (two paragraphs):
  1. `Iraivi Events is an event management company based in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu. We began with a focus on milestone wedding ceremonies, the 60th and 80th celebrations that families hold to honour their elders.`
  2. `Today we also plan 70th celebrations and weddings. Whatever the occasion, we work the same way: listen to the family, respect their traditions, and take care of the details so everyone can be fully present.`
- Values heading: `What we stand for`
  - `Devotion and respect` / `We treat every ceremony with the seriousness and warmth it deserves.`
  - `Care for elders` / `Comfort, safety and dignity for senior guests come first in our planning.`
  - `Clarity` / `Plain communication and clear quotes, with no surprises later.`
  - `Reliability` / `We confirm, follow up and coordinate, so you do not have to chase.`
- Team section: data array empty; section hidden.
- Service area heading: `Where we work`; text: `We are based in Mayiladuthurai and Thirukkadaiyur and serve families in and around these places. Planning from another city? Call or WhatsApp us and we will talk it through.`
- CtaBand (`source: "main-about"`): heading `Let us talk about your celebration`; text `Call, WhatsApp or send an enquiry.`

### 7.5 Contact `/contactus`

**SEO**
- Title: `Contact Us`
- Description: `Call, WhatsApp or send an enquiry to Iraivi Events in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu.`

- H1: `Contact Iraivi Events`
- Intro: `The quickest way to reach us is by phone or WhatsApp. You can also send an enquiry and we will get back to you.`
- Cards: `Call us` (number, tel link), `WhatsApp` (wa.me link, button `Chat on WhatsApp`), `Email` (`hello@iraivievents.in`), `Visit` (address lines), `Hours` (hours string)
- Form heading: `Send us your enquiry`; `source: "main-contact"`
- Map heading: `Find us`; button `Load map`; note `The map loads from Google when you click.`

### 7.6 Blog index `/blog`

**SEO**
- Title: `Blog`
- Description: `Planning tips and ideas for milestone wedding ceremonies and family celebrations, from the Iraivi Events team.`

- H1: `Blog`
- Intro: `Planning notes and practical ideas from the Iraivi Events team.`
- Empty state: `New articles are coming soon.`

### 7.7 FAQs page

**SEO**
- Title: `Frequently Asked Questions`
- Description: `Answers to common questions about planning milestone wedding ceremonies and weddings with Iraivi Events.`

- H1: `Frequently Asked Questions`
- Intro: `Quick answers to common questions. Cannot find yours? Call or WhatsApp us.`
- Bottom CtaBand (`source: "main-faqs"`): heading `Still have a question?`; text `We are happy to help.`

### 7.8 Header/footer shared strings
In `content/main/layout.ts`: skip link `Skip to main content`; menu button `Open menu` / `Close menu`; call button `Call us`; WhatsApp button `WhatsApp`; sticky bar `Call` and `WhatsApp`.

### 7.9 Enquiry form strings (`content/main/enquiry.ts`)
- Labels: `Your name`, `Phone number`, `Type of celebration`, `Preferred date (optional)`, `Message (optional)`
- Consent: `I agree to be contacted about my enquiry.`
- Submit: `Send enquiry`; sending: `Sending...`
- Success: `Thank you. We have received your enquiry and will get back to you. You can also call or WhatsApp us.`
- Error: `Something went wrong. Please call or WhatsApp us instead.`
- Rate limit: `Too many attempts. Please wait a few minutes or call us.`
- Validation: `Please enter your name.`, `Please enter a valid 10-digit mobile number.`, `Please tick the consent box.`, `Please choose a celebration type.`

---

## 8. Blog posts (create as MDX in `src/content/blog/main/`)

Rules for these posts: general planning advice only. No ritual sequences, no temple facts, no statistics, no prices. All have `author: "Iraivi Events Team"` and `status: "confirmed"`.

### 8.1 `milestone-wedding-planning-timeline.mdx`
```
---
title: "A Practical Timeline for Planning a Milestone Wedding Celebration"
description: "A simple month-by-month guide to planning a 60th, 70th or 80th wedding celebration without last-minute stress."
date: "2026-10-02"
author: "Iraivi Events Team"
tags: ["planning", "milestone weddings"]
status: "confirmed"
---
```
Body:

A milestone wedding celebration, whether it is a 60th, 70th or 80th, brings a family together around the people they love most. It also involves many moving parts. A clear timeline keeps the planning calm.

## Three months before: decide the basics

Start with the family conversation. Agree on the occasion, the approximate guest count and who will take the lead on decisions. Speak to your family priest about suitable dates and timings, and keep a few options open. Fix a rough budget so that every later choice has a boundary.

## Two months before: book the essentials

Once the date is settled, confirm the venue, the caterer and the photographer. For elders who will be at the centre of the day, check the venue for easy access, seating and a quiet place to rest. If you are working with an event planner, this is the stage to share the guest list and the schedule.

## One month before: invitations and logistics

Send invitations and begin tracking replies. Plan travel and stay for guests coming from other places. Confirm decoration, music and any items the family needs to bring or arrange. Prepare a written schedule of the day and share it with everyone involved.

## One week before: confirm everything

Call each vendor and confirm timings. Do a final check of the guest count with the caterer. Prepare a short list of contact numbers for the day, so that one person can answer questions quickly.

## On the day

Keep one person free from tasks, someone who can greet guests and stay close to the elders. The more the family can simply be present, the better the celebration feels.

If you would like help with any step, call or WhatsApp us and we will be glad to talk it through.

### 8.2 `choosing-an-event-planner.mdx`
```
---
title: "8 Questions to Ask Before You Book an Event Planner"
description: "Practical questions that help you compare event planners and choose one you can trust with a family celebration."
date: "2026-10-06"
author: "Iraivi Events Team"
tags: ["planning", "event planners"]
status: "confirmed"
---
```
Body:

Choosing an event planner is a matter of trust. You are handing over arrangements that matter deeply to your family. These eight questions help you decide.

**1. Who will be my point of contact?** You should know exactly who answers your calls, and whether that person will also be present on the day.

**2. Have you handled a celebration like mine?** Ask what they understand about the occasion and the traditions involved, not just whether they have done something similar.

**3. What exactly is included in your quote?** Ask for a written list. A clear quote names what is covered and what is not.

**4. How do you handle changes?** Plans shift. A good planner explains how changes are agreed and how they affect cost.

**5. How do you work with my priest and family?** The ceremony timings come from your family. The planner should build the schedule around them.

**6. Which vendors do you coordinate with?** Ask how vendors are chosen and who is responsible if something goes wrong.

**7. What will you do on the day?** Understand who will be present, what they will manage, and how they will reach you.

**8. How do we communicate?** Agree on a simple channel, such as phone or WhatsApp, and how quickly you can expect replies.

A planner who answers these openly is usually one who plans carefully. If you would like to ask us these questions, call or WhatsApp us any time.

### 8.3 `celebrations-with-elders-comfort-checklist.mdx`
```
---
title: "Planning Celebrations With Elders in Mind: A Comfort Checklist"
description: "A checklist to make a family celebration comfortable and dignified for senior guests and the elders being honoured."
date: "2026-10-10"
author: "Iraivi Events Team"
tags: ["planning", "elders", "checklist"]
status: "confirmed"
---
```
Body:

When a celebration honours elders, their comfort is the first priority. Use this checklist while planning.

## The venue

- Is there step-free or ramp access, and a short walk from the parking area?
- Are there clean, accessible restrooms close to the main hall?
- Is there a quiet room where elders can rest between rituals and events?

## Seating and stage

- Provide comfortable chairs with back support, not only mats or benches.
- Keep seating for elders near the front, with easy exits.
- Make sure the stage can be reached without steep steps.

## Timing and pace

- Avoid very early starts and very long gaps between meals.
- Build short breaks into the schedule.
- Keep a realistic buffer for each item, because elders should never feel rushed.

## Food and water

- Ask the caterer for simple, easily digestible options.
- Keep drinking water available at the seating area and in the rest room.
- Serve elders first and make sure someone checks on them.

## People

- Assign a family member to stay with each elder who needs help.
- Keep a list of important medicines and contact numbers with one trusted person.
- Share the schedule with all family members so that everyone knows what is happening.

A celebration planned around comfort is one where elders can enjoy the day fully. If you want a second pair of eyes on your plan, we are happy to help.

### 8.4 `guests-travelling-from-other-cities.mdx`
```
---
title: "Hosting Guests Who Travel From Other Cities: A Simple Guide"
description: "How to plan travel, stay and welcome for relatives and friends coming from out of town to your family celebration."
date: "2026-10-14"
author: "Iraivi Events Team"
tags: ["planning", "guests", "travel"]
status: "confirmed"
---
```
Body:

Family celebrations often bring relatives from several cities. A little planning makes their journey easy and lets you spend time with them instead of solving problems.

## Share the details early

Send the date, venue and a simple schedule as soon as they are fixed. Early notice helps guests book travel and leave from work.

## Help with travel

Share the nearest railway station and bus stops, the usual travel time and a local contact number. For guests arriving late at night, arrange pickup in advance.

## Arrange stay

Reserve rooms near the venue before the dates fill up, especially when your celebration falls in a busy season. Group the rooms by family, and keep elders on the ground floor or near lifts where possible.

## Welcome them well

A simple welcome makes a big difference: water, a snack and a clear note with the schedule and contact numbers. Assign one family member to greet each group.

## Keep one contact person

Choose someone who is available on the days around the event to answer questions about directions, timings and rooms.

## Plan the departure too

Guests often leave right after the celebration. Share check-out timings and help with return transport, so that the last memory of the visit is a smooth one.

If you are planning a celebration in Mayiladuthurai or Thirukkadaiyur and want help with guest arrangements, call or WhatsApp us.

---

## 9. FAQs (in `src/content/main/faqs.ts`; `featured: true` on the first four)

Fields: `id, category, question, answer, featured?`. All answers are written for the general audience. Use these exactly.

**Category: Booking**
1. (featured) `q-how-to-enquire`: Q `How do I enquire or book?` A `Call us on +91 99628 40408, message us on WhatsApp, or fill in the enquiry form on our Contact page. Tell us the occasion, the approximate date and the number of guests, and we will take it from there.`
2. (featured) `q-how-early`: Q `How early should I contact you?` A `As early as you can. For milestone celebrations and busy wedding seasons, contacting us two to three months ahead gives comfortable time for planning. If your date is closer, call us anyway and we will tell you honestly what is possible.`
3. (featured) `q-quote`: Q `Will I get a quote before I commit?` A `Yes. Every celebration is different, so we prepare a quote after understanding your requirements. You will know what is included before you decide.`
4. `q-changes`: Q `Can plans be changed after booking?` A `Plans do change, and we understand that. Tell us as early as possible and we will explain how the change affects the arrangements and the cost.`

**Category: Services**
5. (featured) `q-events`: Q `What kinds of celebrations do you plan?` A `We plan milestone wedding celebrations (60th, 70th and 80th) and weddings. You can read about each on our Services page.`
6. `q-milestone`: Q `What is a milestone wedding celebration?` A `It is a ceremony held to honour a couple who have completed a significant number of years together, such as the 60th, 70th or 80th wedding anniversary. The customs followed differ from family to family, so we plan around what your family and priest decide.`
7. `q-what-included`: Q `What do your services include?` A `Depending on the celebration, we can coordinate the venue, decoration, catering, photography and videography, guest hospitality and coordination with your priest and family. We will confirm exactly what is included in your quote.`
8. `q-priest`: Q `Do you arrange the priest and the ritual items?` A `Your family usually knows the priest and the traditions they wish to follow. We coordinate with your priest and help with arrangements as you ask. Tell us what you need and we will confirm it in your plan.`

**Category: General**
9. `q-area`: Q `Which areas do you serve?` A `We are based in Mayiladuthurai and Thirukkadaiyur and serve families in and around these places. If you are planning from another city, call or WhatsApp us and we will talk it through.`
10. `q-elders`: Q `Can you plan with elders' comfort in mind?` A `Yes. Seating, access, rest and timing are planned with senior guests in mind. Tell us about any specific needs and we will build them into the plan.`
11. `q-contact`: Q `What is the fastest way to reach you?` A `Call or WhatsApp +91 99628 40408. We also respond to enquiries sent through the website form.`
12. `q-see-work`: Q `Can I see examples of your work?` A `You can see the kind of celebrations we plan on our Our Works page. Call or WhatsApp us if you would like to discuss your own plans.`

(Only items 1, 2, 3 and 5 carry `featured: true`.)

---

## 10. Case studies (in `src/content/case-studies/`)

All three are **sample entries**: `isSample: true`, `consentGiven: true`, no images (ornamental fallback is used), no client names, no figures. They exist so the Our Works page, filters and detail pages work and can be reviewed. The owner replaces them with real case studies later.

**1. `sample-60th-wedding-ceremony`**
- title `A 60th wedding ceremony, planned around the family`
- zone `milestone`, eventType `60th wedding`
- summary `A family celebration to honour parents on their 60th wedding anniversary, with a calm schedule and easy arrangements for elders.`
- challenge `The family wanted a dignified ceremony with many relatives travelling in, and a pace that would be comfortable for the elders.`
- arrangements `Venue and seating planned for easy access`, `Decoration and stage`, `Catering coordination`, `Guest welcome and stay help`, `Coordination with the family priest`
- outcome `The ceremony ran to the family's schedule and the elders were able to enjoy the day without rushing.`

**2. `sample-80th-wedding-ceremony`**
- title `An 80th wedding ceremony with comfort at the centre`
- zone `milestone`, eventType `80th wedding (Sadabishekam)`
- summary `A family celebration for an 80th wedding anniversary, planned with rest, seating and timing designed for senior guests.`
- challenge `The couple being honoured and many of the guests were elderly, so comfort and pacing mattered more than anything else.`
- arrangements `Step-free access and reserved seating`, `A quiet rest area`, `Simple, easily digestible catering options`, `Decoration and stage`, `On-the-day coordination`
- outcome `The family could stay close to the elders throughout, and the day moved at a relaxed pace.`

**3. `sample-family-wedding`**
- title `A family wedding, coordinated end to end`
- zone `weddings`, eventType `Wedding`
- summary `A wedding for two families, with arrangements coordinated through a single point of contact.`
- challenge `Both families wanted one clear plan instead of managing many vendors separately.`
- arrangements `Venue and hall arrangements`, `Decoration and stage`, `Catering coordination`, `Photography coordination`, `Guest welcome and accommodation help`
- outcome `The families had one person to speak to and could focus on the celebration itself.`

---

## 11. How the owner edits things later (put this in README under "How to edit content")

| To change | Edit this file |
|-----------|---------------|
| Home page text | `src/content/main/home.ts` |
| Services text | `src/content/main/services.ts` |
| About text | `src/content/main/about.ts` |
| Contact page text | `src/content/main/contact.ts` |
| FAQs | `src/content/main/faqs.ts` |
| Case studies | `src/content/case-studies/*.ts` (copy a sample file; set `isSample: false`) |
| Blog posts | `src/content/blog/main/*.mdx` (copy an existing post) |
| Testimonials | add entries to the `testimonials` array in `src/content/main/home.ts` (section appears automatically) |
| Team members | add entries to `team` in `src/content/main/about.ts` (section appears automatically) |
| Phone, email, address, hours, map | `src/config/contact.ts` |
| Navigation | `src/config/navigation.ts` |
| Feature switches (blog, sample content) | `src/config/features.ts` |
| Colours and fonts | `src/config/theme.ts` and `src/styles/tokens.css` |
| Photos | put files in `public/images/` and set the path in `src/content/media.ts` |
| Tracking IDs, SMTP, indexing | `.env` (see `.env.example`) |
