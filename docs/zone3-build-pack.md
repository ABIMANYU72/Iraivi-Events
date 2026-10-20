# Iraivi Events: Zone 3 (Weddings) Build Pack

**Route:** `/weddings` and its sub-pages. **Zone key:** `weddings`.
**Prerequisites:** Zone 1 and Zone 2 are built and passing (`docs/zone1-build-pack.md`, `docs/zone2-build-pack.md`). This pack reuses their components, config, tokens, logger, env validation and standards. Save this file as `docs/zone3-build-pack.md`.

Zone 3 has no source content on the live site, so (as in Zone 1) the copy, FAQs, blogs, sample case studies and config values below are written for you and are all editable. Nothing here claims prices, statistics, awards, client names or testimonials.

---

## 0. How to use

**One go:**

```
Read docs/zone3-build-pack.md completely, and docs/zone1-build-pack.md Section 2 (Engineering Standards). Build the entire Zone 3 (Weddings) site by executing Phases 1 to 7 in order. After each phase run typecheck, lint and tests, check that phase's acceptance list, make a Conventional Commit, then continue. Use the exact copy, values and tokens in the file. Do not invent different content. Update README.md and .env.example whenever you add config or env variables. At the end, list anything that failed an acceptance check.
```

**Phase by phase (cheaper, easier to review):**

```
Read docs/zone3-build-pack.md and docs/zone1-build-pack.md Section 2. Execute ONLY Phase <N> of Zone 3. Use the exact copy/values/tokens from the file, check the acceptance list, make a Conventional Commit, stop and summarise. Update README.md and .env.example if you add config or env variables.
```

---

## 1. Decisions and boundaries

- **No fake social proof.** No testimonials, no "events completed" numbers, no ratings, no client names. The testimonials section is built but hides itself until real entries exist. Review structured data is not emitted.
- **No prices.** Pricing display is `"on-request"` (flag in `src/config/weddings.ts`). Quotes follow a conversation.
- **Sample case studies** exist only so the Our Works page can be reviewed. They are generic, anonymous, carry a "Sample" badge and are hidden by Zone 1's `SHOW_SAMPLE_CONTENT=false`.
- **No photos yet.** Every image slot uses the ornamental fallback (an arch-shaped frame in sandal with a sprig motif). Real wedding photos can be added later through `src/content/media.ts` with no code change.
- **No ritual sequences, muhurtham rules or customs** are described. Wedding timings and rituals come from the families and their priest; the copy says so.
- **Service descriptions and the "Why" points are written as plausible commitments.** The owner must check each one is true to how the business works before launch (Section 9).
- **SEO separation.** Zone 3 owns regular-wedding intent ("wedding planner Mayiladuthurai", "wedding coordination Thirukkadaiyur"). Zone 2 owns 60th/70th/80th. Zone 1 targets brand and general queries and links down. Do not copy content between zones. Cross-links go through the "Other services" blocks (Phase 7).
- **Theme:** rose gold and deep teal on the same ivory, sandal and maroon base. Components stay zone-agnostic and only use token names.

---

## 2. Engineering standards

Follow `docs/zone1-build-pack.md` Section 2 in full (TypeScript strict, content separate from code, config in `src/config`, env validated with zod, central pino logger with no PII, error boundaries, sanitised and rate-limited forms, ESLint/Prettier/Husky/commitlint, Vitest + RTL, Playwright, a11y, Lighthouse mobile 90+, README/docs/CHANGELOG, token-only colours, i18n-ready `LocalizedString` content). Update `README.md` and `.env.example` whenever you add config or env variables.

---

## 3. Zone shell

### 3.1 Routes (all under `src/app/weddings/`)

```
layout.tsx            sets data-zone="weddings"; Zone 3 navbar/footer
page.tsx              /weddings
services/page.tsx
ourworks/page.tsx
ourworks/[slug]/page.tsx   (reads case studies where zone === "weddings")
aboutus/page.tsx
contactus/page.tsx
blog/page.tsx, blog/[slug]/page.tsx
faqs/page.tsx
```

Base path constant `WEDDINGS_BASE = "/weddings"` in `src/config/weddings.ts`. Use the existing `zoneHref(zone, path)` helper for every internal link.

### 3.2 Theme tokens (`src/styles/tokens.css`, `src/config/theme.ts`)

Zone 1 already stubbed the override block. Complete it exactly as:

```css
:root {
  --color-secondary: var(
    --color-primary
  ); /* fallback so zone-agnostic components still render in Zones 1 and 2 */
  --color-on-secondary: #fff9ee;
}
[data-zone="weddings"] {
  --color-accent: #b76e79; /* Rose Gold: ornaments, dividers, borders, icons (decorative only) */
  --color-accent-text: #8a4650; /* Dark Rose: rose-coloured text on light backgrounds */
  --color-secondary: #14575c; /* Deep Teal: highlights, step numbers, contrast bands, badges */
}
```

Everything else (ivory background, sandal surface, maroon primary, text colours) is unchanged. Keep every hex in `theme.ts` and `tokens.css` only.

Rules:

- Rose gold is decorative only (borders, dividers, icons, outlines). Rose-coloured text uses `--color-accent-text`.
- Teal is used for: step numbers, small badges, icon fills, and one contrast band per page (ivory text on teal). Never for body text on ivory except via `--color-secondary` headings if contrast passes.
- Ratio roughly 60% ivory/sandal, 20% maroon, 10% teal, 10% rose gold.
- Primary button: maroon background, ivory text. Secondary button: rose-gold outline, maroon text. WhatsApp green on the WhatsApp button only.
- Add a Vitest test `tests/unit/contrast.test.ts` that computes WCAG contrast for the pairs: text/background, text-muted/background, text/surface, accent-text/background, accent-text/surface, on-primary/primary, on-secondary/secondary, primary/background, for BOTH the default and the weddings token sets, and fails below 4.5:1. (Expected to pass: accent-text on ivory about 6.5:1, teal vs ivory about 7.8:1.)

### 3.3 Navigation (`src/config/navigation.ts`, key `weddings`)

```
Home        /weddings
Services    /weddings/services
Our Works   /weddings/ourworks
About Us    /weddings/aboutus
Blog        /weddings/blog
FAQs        /weddings/faqs
Contact     /weddings/contactus
```

Plus "Back to Iraivi Events" (`/`) in navbar and footer, and Call and WhatsApp buttons as in the other zones.

### 3.4 New and changed shared components (zone-agnostic, props only)

- `EnquiryForm`: add optional `showServiceInterest` (checkbox group: `Venue`, `Decoration and stage`, `Catering`, `Photography and videography`, `Accommodation for guests`, `Full wedding planning`) and `showVenueStatus` (select: `We have a venue`, `We need help finding a venue`, `Not decided yet`). Extend the shared zod schema and API route; validate against allowed values, sanitise, and never log these with personal data. `showGuestCount` from Zone 2 is reused.
- New ornaments in `src/components/ui/ornaments/`: `SprigDivider` (thin line with a small leaf-sprig motif), `ArchFrame` (arch-shaped image mask/frame with a rose-gold border, also used as the image fallback), token-coloured only.
- `StepList` variant with numbered teal circles (reuses `ProcessSteps` with a `numberStyle="circle"` prop).
- `ServiceGrid` (icon + title + text cards, `lucide-react` icons).

Do not use `TempleBorder` or `KolamPattern` as primary decoration here (those belong to the devotional Zone 2 feel). `WaveBand` may be reused.

---

## 4. Config values (`src/config/weddings.ts`)

```
zone: "weddings"
base: "/weddings"
brandLine: "Weddings by Iraivi Events"
showHours: false
pricing: { display: "on-request", onRequestText: "Quote shared after we understand your plans" }
ENABLE_REVIEW_SCHEMA: false
SHOW_SAMPLE_CONTENT: follows the global flag in src/config/features.ts
whatsappMessage: "Hello Iraivi Events, I would like to know about wedding planning."
```

Contact details, address and social links come from the shared `src/config/contact.ts` (already updated in Zone 2). No new env variables.

**Event type options (enquiry form):** `Wedding`, `Engagement`, `Reception`, `Engagement, wedding and reception`, `Other`.

**Media slots (`src/content/media.ts`, all `src` undefined for now):** `weddings.hero`, `weddings.about`, `weddings.stage.engagement`, `weddings.stage.wedding`, `weddings.stage.reception`. Undefined slots render the `ArchFrame` fallback.

**Gallery and testimonials:** `src/content/weddings/gallery.ts` and `src/content/weddings/testimonials.ts` exist with empty arrays. Components hide themselves when empty.

---

## 5. Phases and acceptance

### Phase 1: Zone shell and theme

Create the route folder and `layout.tsx` (`data-zone="weddings"`), Zone 3 navbar/footer from config, `src/config/weddings.ts`, token additions (Section 3.2) plus the contrast test, the new ornaments and components (Section 3.4), media slots, empty content files, and a minimal Zone 3 home stub.

Acceptance:

- [ ] `/weddings` renders in rose gold and teal; `/` and `/60th-wedding-thirukkadaiyur` look exactly as before
- [ ] Contrast test passes for both token sets
- [ ] `--color-secondary` falls back to maroon in Zones 1 and 2
- [ ] Zone 1 `/services` Weddings card now resolves to `/weddings`
- [ ] No hex values outside `theme.ts` and `tokens.css` (grep)
- [ ] `typecheck`, `lint`, `test`, `build` pass

### Phase 2: Home

Build per Section 6.1. Components: `Hero` (arch image + text), `WeddingStageCards`, `ServiceGrid`, `StepList` (4 steps), `WhyUs`, `WorksPreview` (weddings case studies, hidden if none), `TestimonialsStrip` (hidden if empty), `FaqTeaser`, `OtherServicesBlock` (link to Milestone Weddings), `CtaBand` with the enquiry form (anchor `#enquiry`, with guest count, venue status and service interest).

Acceptance: [ ] section order as in 6.1; empty sections hide; [ ] form prefill from stage cards (`Plan this` buttons set the event type); [ ] hero image has `priority` when a real image exists, fallback otherwise; [ ] Lighthouse mobile >= 90.

### Phase 3: Services

Build per Section 6.2.

Acceptance: [ ] three planning-mode cards and the service list render from content; [ ] anchors `#engagement`, `#wedding`, `#reception` work from the home cards; [ ] Lighthouse >= 90.

### Phase 4: Our Works

Build per Section 6.3 using the shared case-study lib filtered to `zone === "weddings"`. Add the two new sample case studies (Section 7). Detail pages `/weddings/ourworks/[slug]`.

Acceptance: [ ] with samples visible: 3 cards, each with a "Sample" badge; [ ] with `SHOW_SAMPLE_CONTENT=false`: the empty state shows and the page is `noindex`; [ ] `consentGiven=false` cases never render or appear in the sitemap.

### Phase 5: About and Contact

Build per Sections 6.4 and 6.5. Contact: Call and WhatsApp first, then the form (guest count, venue status, service interest on), details, social links, map loaded only after clicking "Load map". LocalBusiness JSON-LD same as Zone 2 (real address, phone, `areaServed`, `sameAs`), no hours, no rating.

Acceptance: [ ] no map request before click; [ ] form submits end to end (mailer mocked) with the new fields; [ ] hours hidden.

### Phase 6: Blog and FAQs

Add 4 posts to `src/content/blog/weddings/*.mdx` (Section 8) via the existing zone-aware blog lib. FAQs from Section 9 with FAQPage JSON-LD and deep links.

Acceptance: [ ] 4 posts render with Article JSON-LD; [ ] Zone 1 and Zone 2 blogs unaffected; [ ] FAQ JSON-LD contains every FAQ; [ ] frontmatter validation test.

### Phase 7: SEO, cross-zone integration, tests, launch docs

- Add all Zone 3 routes, case studies and posts to `sitemap.ts`. Respect `SITE_INDEXABLE`.
- Unique title, description, canonical and OG per page; breadcrumb JSON-LD on inner pages.
- **Cross-zone links (config-driven):** `src/config/crossZone.ts` lists each zone's "Other services" target. Footers in all three zones show an "Other services" column; Zone 2 About and Zone 3 About show the "Looking for ..." block. No zone-specific logic in components.
- Playwright across all three zones: every nav link on mobile and desktop; the zone switch links both ways; enquiry submit with each zone's extra fields (success and failure); Zone 1 `/services` cards reach both zones; 404 page; skip link and keyboard menu.
- Run Lighthouse (mobile) on every page of all three zones; fix below 90; record in `docs/performance.md`.
- Write `docs/launch-checklist.md`: set `SITE_INDEXABLE=true`; set GTM, GSC and SMTP env values; configure GA4 and Clarity inside GTM; verify `ENQUIRY_TO_EMAIL` delivery; review the Privacy Policy text; decide the hours, email and Instagram handle; turn off sample content when real case studies exist; add real photos; deploy to Hostinger (`output: "standalone"`, Node.js app, start command, env setup); submit sitemap in Search Console; set up redirects from old URLs.
- README: add "Zone 3: editing content" (Section 10) and a top-level "Three zones" overview. Update `docs/architecture.md` and `CHANGELOG.md`.

Acceptance: [ ] all unit and e2e tests pass; [ ] Lighthouse mobile >= 90 on every page or documented exception; [ ] sitemap lists only real routes; [ ] `docs/launch-checklist.md` exists; [ ] README current.

---

## 6. Page content (store in `src/content/weddings/*.ts`; use exactly)

### 6.1 Home `/weddings`

**SEO**

- Title (absolute): `Wedding Planner in Mayiladuthurai & Thirukkadaiyur | Iraivi Events`
- Description: `Iraivi Events plans weddings, engagements and receptions in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu. Call or WhatsApp to start planning.`

**Hero** (`ArchFrame` image on the right on desktop, below text on mobile; `SprigDivider` under the eyebrow)

- Eyebrow: `Weddings by Iraivi Events`
- H1: `Your wedding, planned with warmth and attention to every detail`
- Subline: `From the first conversation to the last guest's farewell, we coordinate the arrangements so both families can enjoy every moment.`
- Buttons: `Call Now` (primary, tel), `WhatsApp us` (WhatsApp), `Plan your wedding` (secondary, `#enquiry`)
- Under buttons, three small icon items: `One point of contact` · `Traditional and contemporary styles` · `Easy to reach by call or WhatsApp`

**Wedding stages** (sandal section)

- Heading: `Every stage of your celebration`
- Sub: `Plan one function or the whole celebration with us.`
- Card 1: `Engagement`, text `A warm, well-organised function to begin your celebrations.`, button `Plan this` (prefills `Engagement`), link `Details` -> `/services#engagement`
- Card 2: `Wedding`, text `The main ceremony, arranged around your families' customs and your priest's timings.`, button `Plan this` (prefills `Wedding`), link -> `/services#wedding`
- Card 3: `Reception`, text `An evening of celebration for family, friends and guests, planned with care.`, button `Plan this` (prefills `Reception`), link -> `/services#reception`

**What we coordinate** (`ServiceGrid`, ivory section)

- Heading: `What we take care of`
- Sub: `Choose the services you need, or let us plan the whole celebration.`
- Items (icon, title, text):
  - `Venue and hall` / `Help with choosing and arranging the venue, seating and layout.`
  - `Decoration and stage` / `Entrance, stage and hall decoration that fits your style.`
  - `Catering coordination` / `Menu planning and coordination with your caterer.`
  - `Photography and videography` / `Coordination with your photographers and videographers so key moments are covered.`
  - `Guest welcome and stay` / `Warm welcome for guests, and help with accommodation for those travelling in.`
  - `On-the-day coordination` / `A team that manages the schedule and the details on the day.`

**How we work** (`StepList`, numbered teal circles)

- Heading: `How we work`
- Step 1 `Tell us your plans` / `Share the date, the venue if you have one, the number of guests and what you have in mind.`
- Step 2 `We plan with you` / `We discuss your requirements, your families' customs and your budget, then prepare a clear plan and quote.`
- Step 3 `We coordinate` / `We arrange and confirm the services, and keep you updated as things move forward.`
- Step 4 `Enjoy your day` / `Our team manages the details on the day, so you and your families can enjoy every moment.`

**Why Iraivi Events** (sandal, `SprigDivider`)

- Heading: `Why families choose us`
- `One point of contact` / `One person to speak to from the first call to the last day.`
- `Respect for tradition` / `We plan around your families' customs and your priest's timings.`
- `Modern where you want it` / `Fresh ideas for decoration, stage and flow, while keeping what matters to you.`
- `Clear communication` / `You know what is planned, who is doing what, and what it will cost, before you commit.`

**Works preview**

- Heading: `Recent celebrations`; sub `A look at the kind of weddings we plan.`; link `View all our works` -> `/ourworks`

**Testimonials** (hidden when empty): heading `Words from families`.

**FAQ teaser**: heading `Common questions`; the 4 featured FAQs; link `See all FAQs`.

**Other services block**

- Heading: `Planning a 60th, 70th or 80th wedding ceremony?`
- Text: `Our Milestone Weddings service is designed for these ceremonies at Thirukkadaiyur.`
- Button: `Visit Milestone Weddings` -> `/60th-wedding-thirukkadaiyur`

**CTA band** (maroon, ivory text; id `enquiry`)

- Heading: `Let us help you plan your wedding`
- Text: `Call, WhatsApp or send your details. We will get back to you.`
- Form (`source: "weddings-home"`, `showGuestCount`, `showVenueStatus`, `showServiceInterest`): labels `Your name`, `Phone number`, `Type of celebration`, `Wedding date (optional)`, `Number of guests`, `Venue`, `Services you are interested in`, `Message (optional)`; button `Send enquiry`
- Consent: `I agree to be contacted about my enquiry.`
- Success: `Thank you. We have received your details and will get back to you soon. You can also call or WhatsApp us.`
- Error: `Something went wrong. Please call or WhatsApp us instead.`

### 6.2 Services `/weddings/services`

**SEO**

- Title: `Wedding Planning Services in Mayiladuthurai`
- Description: `Engagement, wedding and reception planning in Mayiladuthurai and Thirukkadaiyur. Choose full planning, selected services or day-of coordination.`

- H1: `Our Services`
- Intro: `Whether you want us to plan everything or help with a few things, we adapt to what your families need.`
- **Planning modes** (three cards, heading `How you can work with us`):
  - `Full wedding planning` / `We plan and coordinate the whole celebration with you, from the first meeting to the last day.`
  - `Selected services` / `Choose only the services you need, such as decoration, catering coordination or guest stay.`
  - `Day-of coordination` / `You have made the plans. We manage the schedule and the details on the day.`
- **Stages** (sections with ids `engagement`, `wedding`, `reception`): each shows the stage name, the card text from 6.1, sub-heading `What we can arrange`, bullets (same six service titles as the home grid, in the same order), and a `Plan this` button.
- Note block: heading `Customs and timings`; text `Your families' customs and your priest's timings guide the ceremony. We arrange everything around them.`
- `StepList` (same 4 steps as the home page)
- CtaBand (`source: "weddings-services"`): heading `Not sure what you need?`; text `Tell us about your plans and we will suggest how we can help.`

### 6.3 Our Works `/weddings/ourworks`

**SEO**

- Title: `Our Works`
- Description: `A look at weddings, engagements and receptions planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.`

- H1: `Our Works`
- Intro: `A look at the kind of celebrations we plan, from engagements to weddings and receptions.`
- Sample note (when samples are visible): `These are sample entries that show how each celebration is presented. Real case studies are added as we publish them.`
- Empty state: `Our recent work is being added. Call or WhatsApp us to see examples.`
- Gallery block (heading `Photo gallery`): hidden when `gallery.ts` is empty
- CtaBand (`source: "weddings-ourworks"`): heading `Planning a wedding?`; text `Tell us about your celebration and we will help you plan it.`

### 6.4 About `/weddings/aboutus`

**SEO**

- Title: `About Weddings by Iraivi Events`
- Description: `Iraivi Events plans weddings in Mayiladuthurai and Thirukkadaiyur with warmth, respect for tradition and clear communication.`

- H1: `About Weddings by Iraivi Events`
- Story heading: `Our approach`
- Story (two paragraphs):
  1. `Iraivi Events is an event management company based in Mayiladuthurai, Tamil Nadu. We are known for milestone wedding ceremonies, and we bring the same care and attention to weddings.`
  2. `We listen to both families, respect their customs, and take care of the details so that everyone can be fully present on the day.`
- Values heading: `What we stand for`
  - `Warmth` / `We treat every family's celebration as if it were our own.`
  - `Respect for tradition` / `Your customs and your priest's guidance come first.`
  - `Clarity` / `Plain communication and clear quotes, with no surprises later.`
  - `Reliability` / `We confirm, follow up and coordinate, so you do not have to chase.`
- Team section: hidden (empty)
- Service area heading `Where we work`; text `We are based in Mayiladuthurai and serve families in and around Mayiladuthurai and Thirukkadaiyur. Planning from another city? Call or WhatsApp us and we will talk it through.`
- Other services block (as on home)
- CtaBand (`source: "weddings-about"`): heading `Let us talk about your wedding`; text `Call, WhatsApp or send your details.`

### 6.5 Contact `/weddings/contactus`

**SEO**

- Title: `Contact Us`
- Description: `Call, WhatsApp or send your wedding plans to Iraivi Events in Mayiladuthurai, Tamil Nadu.`

- H1: `Contact Iraivi Events`
- Intro: `The quickest way to reach us is by phone or WhatsApp. You can also send your details and we will get back to you.`
- Cards: `Call us` (+91 99628 40408), `WhatsApp` (button `Chat on WhatsApp`), `Visit` (address lines from config), `Follow us` (social links)
- Form heading: `Tell us about your wedding` (`source: "weddings-contact"`, `showGuestCount`, `showVenueStatus`, `showServiceInterest`)
- Map: heading `Find us`; button `Load map`; note `The map loads from Google when you click.`

### 6.6 Blog index

**SEO**

- Title: `Blog: Wedding Planning Guides`
- Description: `Practical wedding planning guides from the Iraivi Events team in Mayiladuthurai.`
- H1: `Blog`; intro `Practical guides for families planning a wedding.`; empty state `New articles are coming soon.`

### 6.7 FAQs page

**SEO**

- Title: `Wedding Planning FAQs`
- Description: `Answers to common questions about planning a wedding, engagement or reception with Iraivi Events.`
- H1: `Frequently Asked Questions`; intro `Quick answers to common questions. Cannot find yours? Call or WhatsApp us.`
- Bottom CtaBand (`source: "weddings-faqs"`): `Still have a question?` / `Call or message us and we will help.`

### 6.8 Footer

Tagline: `Weddings by Iraivi Events`. Text: `We plan weddings, engagements and receptions in Mayiladuthurai and Thirukkadaiyur, with warmth and attention to every detail.` Columns: Quick Links, Contact Us, Follow Us, Other services (config-driven). Legal link `Privacy Policy`. Copyright `© {year} Iraivi Events. All Rights Reserved.`

---

## 7. Sample case studies

Zone 1 already added `sample-family-wedding` (zone `weddings`). Add two more in `src/content/case-studies/`. All fields as in Zone 1: `isSample: true`, `consentGiven: true`, no images, no names, no figures.

**`sample-traditional-wedding`**

- title `A traditional wedding, arranged around both families' customs`
- zone `weddings`, eventType `Wedding`
- summary `A wedding planned around the customs of both families, with a calm schedule and warm hospitality for guests.`
- challenge `The two families had different customs and wanted a schedule that respected both.`
- arrangements `Hall and seating arrangements`, `Decoration and stage`, `Catering coordination`, `Guest welcome and stay help`, `Coordination with the families and priest`, `On-the-day coordination`
- outcome `Both families felt included, and the day ran to the priest's timings without rushing.`

**`sample-engagement-and-reception`**

- title `An engagement and reception, planned together`
- zone `weddings`, eventType `Engagement and reception`
- summary `Two functions planned as one celebration, with a consistent look and a single point of contact.`
- challenge `The family wanted both functions to feel connected and did not want to manage separate vendors for each.`
- arrangements `Venue and stage design for both functions`, `Decoration`, `Catering coordination`, `Photography and videography coordination`, `Guest welcome`
- outcome `The family worked with one team for both functions and could focus on their guests.`

---

## 8. Blog posts (`src/content/blog/weddings/*.mdx`)

General planning advice only. No ritual sequences, no prices, no statistics. `author: "Iraivi Events Team"`, `status: "confirmed"`. Each post ends with: `Planning a wedding? Call +91 99628 40408 or send your details and we will help.` linking to the zone enquiry form.

### 8.1 `wedding-planning-timeline.mdx`

```
---
title: "A Practical Wedding Planning Timeline for Families"
description: "A simple stage-by-stage guide to planning a wedding, from the first family discussion to the final week."
date: "2026-10-04"
author: "Iraivi Events Team"
tags: ["wedding", "planning", "timeline"]
status: "confirmed"
---
```

Body:

A wedding has many moving parts, and the families often plan from different places. A clear timeline keeps everyone calm. Adjust the stages to suit your own date.

## As early as possible: decide the basics

Agree on the families' expectations, the approximate guest count and a budget range. Speak to your priest about suitable dates and keep a few options open.

## Several months before: lock the big items

Once the date is fixed, confirm the venue, caterer, decorator and photographers. These are the services that are hardest to find at short notice, especially in busy seasons.

## Two to three months before: invitations and guests

Prepare the guest list, send invitations, and plan stay and travel for guests who are coming from other places.

## One month before: details

Confirm the schedule with your priest, finalise the menu, the stage and decoration, and decide who handles what on the day.

## One week before: confirm everything

Call every vendor and confirm timings. Share the schedule and contact numbers with family members. Do a final check of the guest count with the caterer.

## On the day

Keep one trusted person free from tasks so that they can look after guests and elders. The more the families can simply be present, the better the day feels.

### 8.2 `how-to-set-a-wedding-budget.mdx`

```
---
title: "How to Set a Wedding Budget and Keep to It"
description: "A step-by-step way for families to agree a wedding budget, decide priorities and avoid last-minute surprises."
date: "2026-10-09"
author: "Iraivi Events Team"
tags: ["wedding", "budget", "planning"]
status: "confirmed"
---
```

Body:

Money is the part of wedding planning that causes the most worry. A simple method keeps the discussion calm.

## 1. Agree one total

Both families should talk openly and settle on one overall figure before booking anything. Decide who is contributing what.

## 2. List the categories

Write down the main heads: venue, catering, decoration and stage, photography and videography, clothes and jewellery, guest stay and travel, invitations, and miscellaneous items.

## 3. Choose your priorities

Decide which two or three things matter most to your families. Spend more there, and be flexible elsewhere.

## 4. Ask for written quotes

Ask each vendor for a written quote that lists what is included. This makes comparison fair and avoids confusion later.

## 5. Keep a buffer

Set aside an amount for the things that always come up, so that a surprise does not force you to cut something important.

## 6. Track as you go

Keep one shared list of what has been paid and what is pending. Review it with the families every few weeks.

If you would like a planner to help you compare quotes and keep track, we are happy to talk.

### 8.3 `choosing-a-wedding-venue-checklist.mdx`

```
---
title: "Choosing a Wedding Venue: A Practical Checklist"
description: "What to check when you visit a wedding hall or venue, so that guests and elders are comfortable on the day."
date: "2026-10-13"
author: "Iraivi Events Team"
tags: ["wedding", "venue", "checklist"]
status: "confirmed"
---
```

Body:

The venue shapes the whole day. Visit it, ideally at the time of day your function will take place, and check these points.

## Space

- Does the hall seat your expected guests comfortably, with room to move?
- Is there a clear space for the stage and for the ceremony?
- Is there a separate area for dining?

## Access and parking

- Is the venue easy for elders to reach, with ramps or few steps?
- Is there enough parking, and is it close to the entrance?

## Facilities

- Are there clean restrooms for guests, close to the hall?
- Are power supply, lighting and sound reliable?
- Is there a room where the families and the couple can rest and get ready?

## Rules and timings

- What are the booking hours, and is there time for setup and clean-up?
- Are there rules about decoration, outside caterers or music?

## Stay

- Are there rooms for guests nearby, or at the venue?

## Ask for it in writing

Confirm the date, timings, what is included and any rules in writing before you pay a deposit.

If you want a second opinion on a venue, we can visit with you.

### 8.4 `planning-the-wedding-day-schedule.mdx`

```
---
title: "Planning the Wedding Day Schedule: Keeping Everyone on Time"
description: "How to build a realistic schedule for the wedding day, with buffers, clear responsibilities and a single point of contact."
date: "2026-10-18"
author: "Iraivi Events Team"
tags: ["wedding", "schedule", "planning"]
status: "confirmed"
---
```

Body:

A wedding day runs smoothly when everyone knows what happens, when, and who is responsible. Here is how to build that schedule.

## Start with your priest's timings

The ceremony timings come from your priest and your families' customs. Build everything else around them.

## Work backwards

For each fixed time, list what must happen before it: guests arriving, the stage being ready, food being prepared, people being dressed. Add the time each needs.

## Add buffers

Things take longer than planned. Put a buffer before each key moment, so that one delay does not push everything.

## Give each area one owner

Name one person for the stage and decoration, one for food, one for guest welcome, one for photographers, and one for the families' needs. Share their numbers.

## Share the schedule early

Send the written schedule to the families, vendors and anyone helping, a few days before the wedding.

## Keep one coordinator

Choose a single person who can make quick decisions on the day. This avoids many people giving different instructions.

If you would like us to coordinate on the day, call or message us.

---

## 9. FAQs (`src/content/weddings/faqs.ts`)

Fields: `id, category, question, answer, featured?`. The first four are `featured: true`.

**Category: Booking**

1. (featured) `q-how-to-start`: Q `How do I start planning my wedding with you?` A `Call or WhatsApp us, or send your details through the enquiry form. Tell us the date, the venue if you have one, the number of guests and what you have in mind. We will then discuss your plans and prepare a clear plan and quote.`
2. (featured) `q-what-celebrations`: Q `Which celebrations do you plan?` A `We plan weddings, engagements and receptions. You can plan a single function or the whole celebration with us.`
3. (featured) `q-quote`: Q `Will I get a quote before I commit?` A `Yes. Every wedding is different, so we prepare a quote after understanding your plans. You will know what is included before you decide.`
4. (featured) `q-how-early`: Q `How early should I contact you?` A `As early as you can. Venues and vendors fill up, especially in busy wedding seasons. If your date is close, call us anyway and we will tell you what is possible.`
5. `q-changes`: Q `Can plans be changed after booking?` A `Plans do change, and we understand that. Tell us as early as possible and we will explain how the change affects the arrangements and the cost.`

**Category: Services** 6. `q-full-or-partial`: Q `Do I have to book the full planning?` A `No. You can choose full wedding planning, selected services, or day-of coordination, depending on what your families need.` 7. `q-what-included`: Q `What do your services include?` A `Depending on your plan, we can coordinate the venue, decoration and stage, catering, photography and videography, guest welcome and stay, and the schedule on the day. We confirm exactly what is included in your quote.` 8. `q-vendors`: Q `Can I use my own caterer, decorator or photographer?` A `Yes. Tell us who you are working with and we will coordinate with them. If you would like suggestions, we can help.` 9. `q-venue`: Q `Do you help find a venue?` A `Yes. If you do not have a venue yet, tell us your date, guest count and preferences and we will help you with options.` 10. `q-styles`: Q `Do you plan traditional or contemporary weddings?` A `Both. Tell us the style you want, and your families' customs, and we plan around them.`

**Category: Families and customs** 11. `q-customs`: Q `Will you follow our families' customs?` A `Yes. Your customs and your priest's timings guide the ceremony. We arrange everything around them.` 12. `q-two-families`: Q `Can you coordinate with both families?` A `Yes. We can speak to both families and keep everyone informed, so that decisions are clear and nobody is left out.` 13. `q-other-city`: Q `Can I plan from another city?` A `Yes. You can share details and discuss the plan by phone and WhatsApp, and we coordinate the arrangements locally. Call us to talk it through.`

**Category: General** 14. `q-where`: Q `Where are you based?` A `We are at 159-A, Pattamangala Street, Next to TRENDS, Mayiladuthurai, and we serve families in and around Mayiladuthurai and Thirukkadaiyur.` 15. `q-milestone`: Q `Do you also plan 60th, 70th and 80th wedding ceremonies?` A `Yes. Our Milestone Weddings service plans these ceremonies at Thirukkadaiyur. You can find it from the link on this site.` (link `/60th-wedding-thirukkadaiyur`)

---

## 10. How the owner edits things later (put in README under "Zone 3: editing content")

| To change                                        | Edit                                                                                 |
| ------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Page text                                        | `src/content/weddings/*.ts`                                                          |
| Pricing display, review schema, WhatsApp message | `src/config/weddings.ts`                                                             |
| Rose gold and teal colours                       | `src/config/theme.ts` and `src/styles/tokens.css`                                    |
| Photos                                           | files in `public/images/` and paths in `src/content/media.ts`                        |
| Gallery                                          | `src/content/weddings/gallery.ts`                                                    |
| Testimonials                                     | `src/content/weddings/testimonials.ts` (section appears automatically)               |
| Case studies                                     | files in `src/content/case-studies/` with `zone: "weddings"` (set `isSample: false`) |
| FAQs                                             | `src/content/weddings/faqs.ts`                                                       |
| Blog                                             | `src/content/blog/weddings/*.mdx`                                                    |
| Phone, address, social                           | `src/config/contact.ts`                                                              |
| Cross-zone links                                 | `src/config/crossZone.ts`                                                            |
