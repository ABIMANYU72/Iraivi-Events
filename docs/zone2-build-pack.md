# Iraivi Events: Zone 2 (Milestone Weddings) Build Pack

**Route:** `/60th-wedding-thirukadaiyur` and its sub-pages. **Zone key:** `milestone`.
**Prerequisite:** Zone 1 is built and passing (`docs/zone1-build-pack.md`). This pack reuses its components, config, tokens, logger, env validation and standards. Save this file as `docs/zone2-build-pack.md`.

All wording, facts, testimonials, image paths and gallery captions below come from the live site `iraivievents.in` (fetched 20 Oct 2026) plus the owner's own stated facts. Where I added something new (70th ceremony, blogs, FAQs, privacy page) it is general and contains no invented prices, statistics, rituals, temple facts or client names.

---

## 0. How to use

**One go:**

```
Read docs/zone2-build-pack.md completely, and docs/zone1-build-pack.md Section 2 (Engineering Standards). Build the entire Zone 2 (Milestone Weddings) site by executing Phases 1 to 7 in order. After each phase run typecheck, lint and tests, check that phase's acceptance list, make a Conventional Commit, then continue. Use the exact copy, values and tokens in the file. Do not invent different content. Update README.md and .env.example whenever you add config or env variables. At the end, list anything that failed an acceptance check.
```

**Phase by phase (cheaper, easier to review):**

```
Read docs/zone2-build-pack.md and docs/zone1-build-pack.md Section 2. Execute ONLY Phase <N> of Zone 2. Use the exact copy/values/tokens from the file, check the acceptance list, make a Conventional Commit, stop and summarise. Update README.md and .env.example if you add config or env variables.
```

---

## 1. Decisions and deviations (read before building)

**Claims from the live site, kept but switchable.** The live site shows "15+ Years", "250+ Ceremonies", "100% Satisfaction" and a "Google 4.8 ★" badge. They are used here because they are the owner's existing public claims, but each sits behind a flag (`SHOW_TRUST_STATS`, `SHOW_GOOGLE_RATING`) in `src/config/milestone.ts`. No `AggregateRating` structured data is ever emitted (no review count is available, and unverifiable ratings in schema are risky).

**Review structured data is OFF by default** (`ENABLE_REVIEW_SCHEMA: false`). Google does not show stars for a business's own testimonials about itself, and marking them up can look manipulative. The 4 testimonials still display on the page.

**Pricing display is a flag.** `pricing.display = "on-request"` (default) shows "Price shared on call". Setting `"from"` shows "Packages start from ₹90,000" using `pricing.startingFrom`. The owner can flip it in one line.

**Package inclusions are not on the live page text** (only the selector labels: 50 / 100 Guests, Oru Kaalam / Irandu Kaalam, Basic / Premium). So no inclusion lists are invented. The Services page shows what Basic and Premium look like through the real gallery captions, and says "Exact inclusions are confirmed in your plan." The `packages.ts` file has an optional `inclusions: string[]` per option, empty for now; when filled, they appear automatically.

**New vs the live site:** a 70th ceremony ("Bheema Ratha Shanthi", name taken from the owner's own notes; confirm with the priest), a Ceremonies section, FAQs, 4 blog posts, a Privacy Policy page, a guest-count field on the enquiry form.

**Deliberate wording changes to live-site copy:**

- "We focus exclusively on..." becomes "We focus on arranging..." (the brand now also does 70th ceremonies and weddings, so "exclusively" would be untrue).
- Gallery caption typo "Seating Arear" corrected to "Seating Area".
- Footer "© 2024" becomes a dynamic year. The "Designed by Webond Studios" credit is dropped.

**Contact data.** The real address and social links are taken from the live site and replace the generic values in the shared Zone 1 `contact.ts` (Phase 1). The public Gmail on the live site (`atozthirukadaiyur@gmail.com`) is NOT displayed; the shared config shows `atozthirukkadaiyur@gmail.com`. Make sure that mailbox exists, or change `email` in `src/config/contact.ts`. Enquiries are delivered to `ENQUIRY_TO_EMAIL` in `.env`, which can be any private address.

**Hours** are not on the live site, so Zone 2 hides them (`showHours: false`).

**SEO separation from Zone 1.** Zone 1 targets brand and general queries. Zone 2 owns all milestone-wedding intent (60th, 70th, 80th, Thirukadaiyur). Zone 1 links here; do not duplicate this content in Zone 1.

---

## 2. Engineering standards

Follow `docs/zone1-build-pack.md` Section 2 in full (TypeScript strict, content separate from code, config in `src/config`, env validated with zod, central pino logger with no PII, error boundaries, sanitised and rate-limited forms, ESLint/Prettier/Husky/commitlint, Vitest + RTL, Playwright, a11y, Lighthouse mobile 90+, README/docs/CHANGELOG, token-only colours, i18n-ready `LocalizedString` content). Update `README.md` and `.env.example` whenever you add config or env variables.

---

## 3. Zone shell

### 3.1 Routes (all new, under `src/app/60th-wedding-thirukadaiyur/`)

```
layout.tsx            sets data-zone="milestone"; Zone 2 navbar/footer
page.tsx              /60th-wedding-thirukadaiyur
services/page.tsx
ourworks/page.tsx
ourworks/[slug]/page.tsx   (reads milestone case studies; none exist yet, so no pages generate)
aboutus/page.tsx
contactus/page.tsx
blog/page.tsx, blog/[slug]/page.tsx
faqs/page.tsx
```

Also add to Zone 1's `(main)` group: `privacy-policy/page.tsx` (`/privacy-policy`), linked from both zone footers.

Base path constant: `MILESTONE_BASE = "/60th-wedding-thirukadaiyur"` in `src/config/milestone.ts`. A helper `zoneHref(zone, path)` builds all internal links; components never hardcode the base.

### 3.2 Theme

Full core palette (same tokens as Zone 1; no overrides). Feel: traditional and devotional. Use `TempleBorder` at the top of the hero and above the footer, `KolamPattern` faintly in section backgrounds, `WaveBand` between ivory and sandal sections, and an `OrnamentHeading` component (ornament, heading, ornament) for section titles, exactly like the live site's headings. Ratio about 60% ivory/sandal, 30% maroon, 10% gold. Gold text uses `--color-accent-text`.

### 3.3 Navigation (`src/config/navigation.ts`, key `milestone`)

```
Home        /60th-wedding-thirukadaiyur
Services    /60th-wedding-thirukadaiyur/services
Our Works   /60th-wedding-thirukadaiyur/ourworks
About Us    /60th-wedding-thirukadaiyur/aboutus
Blog        /60th-wedding-thirukadaiyur/blog
FAQs        /60th-wedding-thirukadaiyur/faqs
Contact     /60th-wedding-thirukadaiyur/contactus
```

Plus a "Back to Iraivi Events" link (`/`) in the navbar and footer. Call and WhatsApp buttons in the navbar as in Zone 1.

### 3.4 Changes to shared components (keep zone-agnostic; props only)

- `Navbar` and `Footer`: accept optional `backLink: { label; href }` and `legalLinks`.
- `FloatingWhatsApp` and `StickyCallBar`: accept `whatsappMessage`. Zone 2 message: `Hello Iraivi Events, I would like to plan a 60th, 70th or 80th wedding ceremony at Thirukadaiyur.`
- `EnquiryForm`: add optional props `showGuestCount` (select: `Up to 50`, `50 to 100`, `More than 100`, `Not sure yet`) and `prefill` (event type, guest count, message). Update the shared zod schema and API route to accept the optional `guestCount`, validated and sanitised; still never log it with personal data.
- New shared `OrnamentHeading`, `StatsStrip`, `PackageSelector` (see Phase 2), `TestimonialCard` upgrade (optional photo).

---

## 4. Config values (`src/config/milestone.ts` unless noted)

```
zone: "milestone"
base: "/60th-wedding-thirukadaiyur"
brandLine: "Thirukadaiyur Wedding Planner"
showHours: false
SHOW_TRUST_STATS: true
SHOW_GOOGLE_RATING: true
googleRatingText: "Google 4.8 ★"
ENABLE_REVIEW_SCHEMA: false
ENABLE_BLOG: true            (also respects the global ENABLE_BLOG)
pricing: { display: "on-request", startingFrom: 90000, currency: "INR",
           onRequestText: "Price shared on call", fromText: "Packages start from ₹90,000. Final cost depends on your selection." }
stats: [ { value: "15+", label: "Years" }, { value: "250+", label: "Ceremonies" }, { value: "100%", label: "Satisfaction" } ]
```

**Update shared `src/config/contact.ts`** (affects Zone 1 too):

```
addressLines: ["159-A, Pattamangala Street", "Next to TRENDS", "Mayiladuthurai", "Tamil Nadu, India"]
mapEmbedUrl: "https://www.google.com/maps?q=159-A+Pattamangala+Street,+Mayiladuthurai&output=embed"
social: [
  { label: "Facebook",  href: "https://www.facebook.com/share/176TYKvp5G" },
  { label: "Instagram", href: "https://www.instagram.com/iraivi_events/" },
  { label: "WhatsApp",  href: "https://wa.me/message/2MJ7EXXHGXI7P1" },
  { label: "YouTube",   href: "https://m.youtube.com/%40iraivievents" }
]
```

(Footers show social icons now that the array is no longer empty. Pick one Instagram handle for the whole brand when you can; the live site audit flagged inconsistency.)

**Arrangement options (`src/content/milestone/packages.ts`)**

```
guestOptions:   [{ id: "g50", label: "50 Guests" }, { id: "g100", label: "100 Guests" }]
kaalamOptions:  [{ id: "oru", label: "Oru Kaalam" }, { id: "irandu", label: "Irandu Kaalam" }]
serviceLevels:  [{ id: "basic", label: "Basic" }, { id: "premium", label: "Premium" }]
inclusions: {}   // optional map "basic" | "premium" -> string[]; empty for now
```

Do not translate or explain "Oru Kaalam" / "Irandu Kaalam"; show the labels exactly.

**Legacy assets (images and ornaments from the live site)**
Create `scripts/fetch-milestone-assets.ts` and `npm run assets:fetch-milestone`. It downloads the files below from `https://iraivievents.in/` into `public/images/milestone/` (and `public/svg/milestone/` for SVGs), reads each image's width and height with `sharp`, and writes `src/content/milestone/image-manifest.json`. If a download fails it logs a warning and continues. Components read dimensions from the manifest; if an image is missing they render the ornamental fallback from Zone 1 (never a broken image).

| Remote path (under /assets)                            | Local name                  | Alt text                                                                                 |
| ------------------------------------------------------ | --------------------------- | ---------------------------------------------------------------------------------------- |
| images/cover/cp1.webp                                  | cover.webp                  | 60th & 80th wedding ceremony at Thirukadaiyur                                           |
| images/trusted/trust.webp                              | trust.webp                  | Trusted for 60th and 80th ceremonies                                                     |
| images/how-it-works/step1.webp, step2.webp, step3.webp | step1..3.webp               | Step 1: Share your details / Step 2: Receive a tailored plan / Step 3: Confirm and relax |
| images/gallery/gal1.webp to gal5.webp                  | gal1..5.webp                | Moment from a Shashtiabdapoorthi or Sathabhishekam ceremony                               |
| images/testimonial/test1.webp to test4.webp            | test1..4.webp               | Photo of the family named in the testimonial                                             |
| images/about/about.webp                                | about.webp                  | Traditional ceremony                                                                     |
| images/contact/contact.webp                            | contact.webp                | Traditional ceremony                                                                     |
| svg/how-it-works-ornament.svg                          | ornament.svg                | (decorative, alt="")                                                                     |
| svg/beige-color.svg                                    | wave-beige.svg              | (decorative, alt="")                                                                     |
| images/gallery/more-photos/basic/01.webp to 19.webp    | gallery/basic/01..19.webp   | Basic service ceremony: {caption}                                                        |
| images/gallery/more-photos/premium/01.webp to 25.webp  | gallery/premium/01..25.webp | Premium service ceremony: {caption}                                                      |

Gallery captions (index order, from the live site):

**Basic (01 to 19):** Pooja Arrangement; Prasadam Setup; Altar Decoration; Temple Gathering; Function Hall; Seating Arrangement; Elephant Blessing; Temple Procession; Family Procession Ceremony; Ritual Ceremony; Main Function; Blessed Couple; Guest Room; Clean Washroom; Twin Bed Room; Dining Hall; Traditional Lunch; Family Dining; South Indian Meals.

**Premium (01 to 25):** Welcome Decoration; Lighted Entrance Path; Grand Mandapam Setup; Seating Area; Decorated Function Hall; Temple Pooja Arrangement; Main Deity Decoration; Homam Ceremony; Special Pooja Items; Family Procession; Group Blessings; Setup Area; Abhishekam Ceremony; Family Ritual Participation; Traditional Music Program; Family Group Photo; Couple Portrait; Family Portrait; Premium Guest Room; Clean Washroom Facility; Twin Bed Room; Guest Dining; Traditional Lunch; Family Meals; Family Lunch.

Store these in `src/content/milestone/gallery.ts` as typed arrays `{ id, level, file, caption }`.

**Testimonials (`src/content/milestone/testimonials.ts`)**: all four come verbatim from the live site.

1. `Mr. & Mrs. Govidharajulu`: "The team arranged our Sathabhishekam beautifully. Every detail was handled with respect and care, making our celebration truly special." (photo test1)
2. `Mr. Velayutham & Mrs. Vanaja`: "Our family was deeply grateful to have such a heartfelt and well-organized function for our 80th. Everything was done with full tradition and reverence." (photo test2)
3. `Mr. Subramaniam & Mrs. Shankari`: "The arrangements were seamless and deeply respectful of our traditions. Our elders felt truly honored." (photo test3)
4. `Mr. Meghanathan & Mrs. Banumathi`: "From rituals to hospitality, everything was managed beautifully. We could simply relax and enjoy the day." (photo test4)

Add a `consentGiven: true` field on each (they are already public on the live site).

---

## 5. Phases and acceptance

### Phase 1: Zone shell and shared changes

Create the route folder and `layout.tsx` (`data-zone="milestone"`), Zone 2 navbar/footer wired from config (Section 3.3, back link, social icons, legal links), `zoneHref`, `src/config/milestone.ts`, the contact config updates, the shared component changes (Section 3.4), `OrnamentHeading`, `StatsStrip`, the asset fetch script and `npm run assets:fetch-milestone` (run it, commit the manifest, add the downloaded files to the repo unless the owner prefers `.gitignore`; document the choice), `src/content/milestone/gallery.ts`, `packages.ts`, `testimonials.ts`, the Privacy Policy page (Section 6.9) with a link in both zone footers, and a minimal Zone 2 home stub.

Acceptance:

- [ ] `assets:fetch-milestone` downloads the images and writes the manifest; a missing file does not crash the build
- [ ] Zone 2 layout shows Zone 2 nav and "Back to Iraivi Events"; Zone 1 unchanged except real address and social links
- [ ] Zone 1 `/services` links to `/60th-wedding-thirukadaiyur` now resolve
- [ ] `EnquiryForm` guest count validated on client and server; no personal data in logs
- [ ] No hardcoded base path or hex colours in components (grep)
- [ ] `typecheck`, `lint`, `test`, `build` pass

### Phase 2: Home

Build per Section 6.1. Components: `Hero`, `StatsStrip` (hidden if `SHOW_TRUST_STATS` false), `CeremonyCards`, `ProcessSteps` (with step images), `PackageSelector` (client component: three toggle groups; shows selected combination text, the pricing line per `pricing.display`, and a button "Ask about this arrangement" that scrolls to `#enquiry` and prefills event type, guest count and message), `GalleryPreview`, `TestimonialsStrip` (with photos), `AboutBlock`, `WhyUs`, `FaqTeaser`, `CtaBand` with the enquiry form and contact info.

Acceptance:

- [ ] Section order as in 6.1; every image uses `next/image` with manifest dimensions; hero image has `priority`
- [ ] PackageSelector keyboard operable (radio groups), announces the selection (`aria-live`), prefills the form
- [ ] Pricing line follows the flag
- [ ] Lighthouse mobile >= 90
- [ ] Unit tests: PackageSelector, pricing line, StatsStrip flag

### Phase 3: Services

Build per Section 6.2: ceremony sections with ids (`#shashtiabdapoorthi`, `#bheema-ratha-shanthi`, `#sathabhishekam`), PackageSelector, a "Basic and Premium in our gallery" block that links to the Our Works tabs, ProcessSteps, FAQ teaser, CTA.

Acceptance: [ ] anchors work from the home ceremony cards; [ ] inclusions render only if `packages.ts` has them; [ ] Lighthouse >= 90.

### Phase 4: Our Works

Build per Section 6.3: tabs for Basic and Premium service ceremonies (accessible tablist), a captioned image grid with lazy loading and a keyboard-accessible lightbox (reuse the shared `Gallery`), a "Families' experiences" testimonials block, and a case-studies block that is hidden until `milestone` case studies exist. Tab state in URL (`?service=basic|premium`) and hash `#gallery`.

Acceptance: [ ] 19 basic and 25 premium images render with the captions; [ ] first row eager, rest lazy; [ ] lightbox traps focus and closes on Esc; [ ] deep link `?service=premium` opens Premium.

### Phase 5: About and Contact

Build per Sections 6.4 and 6.5. Contact: Call and WhatsApp first, then form (guest count on), details, social links, map loaded only after clicking "Load map". LocalBusiness JSON-LD with real address (`streetAddress: "159-A, Pattamangala Street, Next to TRENDS"`, `addressLocality: "Mayiladuthurai"`, `addressRegion: "Tamil Nadu"`, `addressCountry: "IN"`), `telephone`, `areaServed: ["Thirukadaiyur", "Mayiladuthurai"]`, `sameAs` from social links, no hours, no aggregate rating.

Acceptance: [ ] no map request before click; [ ] form submits end to end (mailer mocked); [ ] hours hidden.

### Phase 6: Blog and FAQs

Extend the Zone 1 blog lib to take a `zone` and read `src/content/blog/milestone/*.mdx`. Add the 4 posts (Section 7). FAQs from Section 8 with FAQPage JSON-LD and deep links. Cross-link: each post ends with a CTA to the enquiry form of this zone.

Acceptance: [ ] 4 posts render with Article JSON-LD; [ ] Zone 1 blog unaffected; [ ] FAQ JSON-LD contains every FAQ; [ ] frontmatter validation test.

### Phase 7: SEO, tests, docs

- Add all Zone 2 routes, case studies and posts to `sitemap.ts`; respect `SITE_INDEXABLE`.
- Unique title, description, canonical, OG per page. Breadcrumb JSON-LD on inner pages.
- Review schema only if `ENABLE_REVIEW_SCHEMA` is true (default false).
- Playwright: navigate every Zone 2 link on mobile and desktop; "Back to Iraivi Events" returns to `/`; Zone 1 `/services` cards reach Zone 2; PackageSelector prefill; enquiry submit with guest count (success and failure); gallery tabs and lightbox; 404.
- Lighthouse mobile on every page; fix below 90; record in `docs/performance.md`.
- README: add "Zone 2" section (routes, how to edit content per Section 9, how the asset fetch works, flags). Update `docs/architecture.md` and `CHANGELOG.md`.

Acceptance: [ ] all unit and e2e tests pass; [ ] Lighthouse mobile >= 90 per page or documented exception; [ ] sitemap lists real routes only; [ ] README current.

---

## 6. Page content (store in `src/content/milestone/*.ts`; use exactly)

### 6.1 Home `/60th-wedding-thirukadaiyur`

**SEO**

- Title (absolute, bypass template): `Milestone Weddings by Iraivi Events | 60th & 80th Wedding Planner in Thirukadaiyur`
- Description: `Iraivi Events arranges 60th, 70th and 80th wedding ceremonies at Thirukadaiyur with care, tradition and respect for elders. Call +91 99628 40408.`

**Hero** (`TempleBorder` on top, `cover.webp`)

- Eyebrow: `Thirukadaiyur Wedding Planner`
- H1: `60th, 70th & 80th wedding ceremonies at Thirukadaiyur`
- Subline: `Shashtiabdapoorthi and Sathabhishekam ceremonies arranged with care, tradition and respect for elders and family customs.`
- Buttons: `Call Now` (primary, tel), `WhatsApp us` (WhatsApp), `Share your details` (secondary, `#enquiry`)
- Rating badge (if flag): `Google 4.8 ★`

**Trust section** (`trust.webp`, `OrnamentHeading` not needed)

- Heading: `Trusted for 60th & 80th Ceremonies`
- Text: `We focus on arranging Shashtiabdapoorthi and Sathabhishekam ceremonies, handling every detail with care, tradition, and respect for elders and family customs.`
- Stats (if flag): `15+ Years`, `250+ Ceremonies`, `100% Satisfaction`

**Ceremonies** (sandal section, new)

- Heading: `Ceremonies we arrange`
- Sub: `Every family follows its own customs. Tell us yours and we will arrange accordingly.`
- Card 1: `Shashtiabdapoorthi`, tag `60th wedding ceremony`, text `Arranged with care, tradition and respect for elders and your family's customs.`, link `Learn more` -> `/services#shashtiabdapoorthi`
- Card 2: `Bheema Ratha Shanthi`, tag `70th wedding ceremony`, same text, link -> `/services#bheema-ratha-shanthi`
- Card 3: `Sathabhishekam`, tag `80th wedding ceremony`, same text, link -> `/services#sathabhishekam`

**How it works** (`OrnamentHeading`, step images)

- Heading: `How it works`
- Sub: `Arrange your 60th, 70th & 80th wedding ceremonies in 3 easy steps`
- Step 1 `Share your details`: `Call or message us with the date, desired location, number of guests, and any specific traditions.`
- Step 2 `Receive a tailored plan`: `We'll provide a personalized plan with venue options, rituals, and all arrangements.`
- Step 3 `Confirm and relax`: `Finalize the details, and we'll take care of everything.`

**Arrangement options** (`PackageSelector`)

- Heading: `Ceremony Arrangement Options`
- Sub: `Flexible arrangements for Shashtiabdapoorthi and Sathabhishekam ceremonies, based on guest count and preferences.`
- Group labels: `Guests`, `Kaalam`, `Service`
- Summary template: `{guests} · {kaalam} · {service}`
- Button: `Ask about this arrangement`
- Footnote: `Exact inclusions are confirmed in your personalised plan.`

**Gallery preview** (`OrnamentHeading`, gal1 to gal5)

- Heading: `Our Photo Gallery`
- Sub: `Selected moments from Shashtiabdapoorthi and Sathabhishekam ceremonies.`
- Button: `View More Photos` -> `/ourworks#gallery`

**Testimonials** (`OrnamentHeading`)

- Heading: `Client Testimonials`
- Sub: `Trusted experiences shared by families we've served`
- The four testimonials (Section 4)

**About block** (`about.webp`)

- Heading: `About Us`
- Tagline: `Dedicated to honoring your precious milestones by blending tradition with care.`
- `Our Approach`: `We meticulously plan and execute Shashtiabdapoorthi and Sathabhishekam ceremonies, ensuring that every ritual is authentic and respectful.`
- `Our Commitment`: `We focus on attention to detail and respect for tradition. We aim to create a memorable and stress-free celebration for you and your loved ones.`
- `Our Experience`: `With years of experience in arranging and conducting traditional South Indian ceremonies, we have built a trusted reputation for excellence.`
- Link: `Call us to start planning your special ceremony` (tel)

**Why Families Trust Us** (sandal, `OrnamentHeading`, `WaveBand` above)

- Heading: `Why Families Trust Us`
- Sub: `Our dedication to your family's celebrations has made us a trusted choice.`
- `Experienced Team`: `Years of expertise in arranging and conducting traditional South Indian ceremonies.`
- `Personalized Service`: `Tailored services to meet the unique needs of each family.`
- `Cultural Authenticity`: `Upholding tradition and sanctity of every ceremony with care.`

**FAQ teaser**

- Heading: `Common questions`; the 4 featured FAQs; link `See all FAQs`

**Contact / enquiry** (id `enquiry`, maroon band, `contact.webp`)

- Heading: `Contact Us`
- Text: `Reach out to us to start planning your special Shashtiabdapoorthi or Sathabhishekam today. Let's bring your vision to life with beauty and tradition.`
- Form (`source: "milestone-home"`, `showGuestCount`): labels `Your Name`, `Your Phone Number`, `Ceremony`, `Preferred date (optional)`, `Number of guests`, `Your Message`; button `Send Message`
- Ceremony options: `60th wedding (Shashtiabdapoorthi)`, `70th wedding (Bheema Ratha Shanthi)`, `80th wedding (Sathabhishekam)`, `Not sure yet`
- Contact info block: phone `+91 99628 40408`, address lines from config

**Success message:** `Thank you. We have received your details and will get back to you soon. You can also call or WhatsApp us.`

### 6.2 Services `/services`

**SEO**

- Title: `60th, 70th & 80th Wedding Ceremony Services`
- Description: `Shashtiabdapoorthi, Bheema Ratha Shanthi and Sathabhishekam ceremonies at Thirukadaiyur, arranged by Iraivi Events. See the arrangement options.`

- H1: `Our Services`
- Intro: `Flexible arrangements for Shashtiabdapoorthi, Bheema Ratha Shanthi and Sathabhishekam ceremonies, based on guest count and preferences.`
- Three ceremony sections (ids above), each with: name, tag (`60th wedding ceremony` / `70th` / `80th`), text `Arranged with care, tradition and respect for elders and your family's customs.`, sub-heading `What your plan covers`, bullets `Venue options`, `Rituals`, `All arrangements` (from the live site's step 2), and a `Plan this ceremony` button prefilling the form.
- Sub-heading under the three: `Arrangement options` plus the PackageSelector (same copy as home).
- **Seen in our gallery** block, heading `What our arrangements look like`, text `Our gallery shows the Basic and Premium services. Exact inclusions depend on the arrangement you choose and are confirmed in your plan.`
  - Card `Basic service ceremonies`: `Pooja arrangement, prasadam setup, altar decoration, function hall and seating, family procession, guest rooms and traditional South Indian meals, as shown in our gallery.` Link `See Basic photos` -> `/ourworks?service=basic#gallery`
  - Card `Premium service ceremonies`: `Welcome decoration, lighted entrance path, grand mandapam setup, homam, abhishekam, traditional music program, family portraits and guest rooms, as shown in our gallery.` Link `See Premium photos` -> `/ourworks?service=premium#gallery`
- ProcessSteps (same as home); CtaBand: heading `Not sure which ceremony or arrangement fits?`, text `Call or message us with your date, guests and traditions, and we will guide you.` (`source: "milestone-services"`)

### 6.3 Our Works `/ourworks`

**SEO**

- Title: `Our Works: Ceremony Photo Gallery`
- Description: `Photos from Shashtiabdapoorthi and Sathabhishekam ceremonies arranged by Iraivi Events at Thirukadaiyur, with Basic and Premium services.`

- H1: `Our Gallery`
- Intro: `A collection of beautiful moments from Shashtiabdapoorthi and Sathabhishekam ceremonies we've arranged`
- Tabs: `Basic Service Ceremonies`, `Premium Service Ceremonies` (id `gallery`)
- Grid: images with captions from Section 4
- Testimonials heading: `Families' experiences`; the four testimonials
- Case studies block (heading `Ceremony stories`): hidden until milestone case studies exist
- CtaBand: heading `Planning a ceremony for your parents?`, text `Tell us the date, guests and traditions, and we will send a personalised plan.` (`source: "milestone-ourworks"`)

### 6.4 About `/aboutus`

**SEO**

- Title: `About Iraivi Events`
- Description: `Iraivi Events arranges Shashtiabdapoorthi, Bheema Ratha Shanthi and Sathabhishekam ceremonies at Thirukadaiyur, blending tradition with care.`

- H1: `About Iraivi Events`
- Tagline, Approach, Commitment, Experience: same text as the home About block, with `about.webp`
- Section `Our ceremonies`: `We arrange the 60th (Shashtiabdapoorthi), 70th (Bheema Ratha Shanthi) and 80th (Sathabhishekam) wedding ceremonies, planned around your family's traditions.` with links to the three service anchors
- `Why Families Trust Us`: same three items as home
- Stats strip (flag)
- Back-link block: `Looking for general event planning or weddings?` -> `Visit Iraivi Events` (`/`)
- CtaBand: heading `Let us talk about your ceremony`, text `Call or message us to start planning.` (`source: "milestone-about"`)

### 6.5 Contact `/contactus`

**SEO**

- Title: `Contact Iraivi Events, Thirukadaiyur`
- Description: `Call, WhatsApp or send your details to plan a 60th, 70th or 80th wedding ceremony at Thirukadaiyur with Iraivi Events.`

- H1: `Contact Us`
- Intro: `Reach out to us to start planning your special Shashtiabdapoorthi or Sathabhishekam today. Let's bring your vision to life with beauty and tradition.`
- Cards: `Call us` (+91 99628 40408), `WhatsApp` (button `Chat on WhatsApp`), `Visit` (159-A, Pattamangala Street, Next to TRENDS, Mayiladuthurai), `Follow us` (social links)
- Form heading `Share your details` (`source: "milestone-contact"`, `showGuestCount`)
- Map: heading `Find us`, button `Load map`, note `The map loads from Google when you click.`

### 6.6 Blog index

**SEO**

- Title: `Blog: Planning 60th, 70th & 80th Wedding Ceremonies`
- Description: `Practical guides for families planning Shashtiabdapoorthi, Bheema Ratha Shanthi and Sathabhishekam ceremonies at Thirukadaiyur.`
- H1: `Blog`; intro `Practical guides for families planning a milestone wedding ceremony.`

### 6.7 FAQs page

**SEO**

- Title: `Frequently Asked Questions`
- Description: `Answers about planning Shashtiabdapoorthi, Bheema Ratha Shanthi and Sathabhishekam ceremonies at Thirukadaiyur with Iraivi Events.`
- H1: `Frequently Asked Questions`; intro `Quick answers to common questions. Cannot find yours? Call or WhatsApp us.`
- Bottom CtaBand: `Still have a question?` / `Call or message us and we will help.` (`source: "milestone-faqs"`)

### 6.8 Shared strings

Skip link, menu labels and button labels reuse Zone 1 strings. Footer: tagline `Thirukadaiyur Wedding Planner`; text `We specialize in planning and organizing Shashtiabdapoorthi and Sathabhishekam ceremonies, ensuring a memorable and stress-free experience filled with tradition and beauty.`; columns Quick Links, Contact Us, Follow Us; legal link `Privacy Policy`; copyright `© {year} Iraivi Events. All Rights Reserved.`

### 6.9 Privacy Policy `/privacy-policy` (in the Zone 1 `(main)` group)

- Title: `Privacy Policy`; description `How Iraivi Events collects and uses the details you share with us.`
- Content sections: `What we collect` (`Your name, phone number, the type of celebration, preferred date, number of guests and message, when you submit an enquiry form. We also receive your phone number and messages if you contact us by call or WhatsApp.`); `How we use it` (`To respond to your enquiry and plan your celebration. We do not sell your details.`); `Who can see it` (`Our team, and service providers that help us run the website and email, such as hosting and email delivery.`); `Analytics` (`This website uses analytics tools such as Google Tag Manager, Google Analytics and Microsoft Clarity to understand how the site is used. These tools may use cookies.`); `How long we keep it` (`Only as long as needed to handle your enquiry and the services that follow.`); `Your choices` (`Contact us to ask us to correct or delete your details.`); `Contact` (phone and email from config); `Last updated: 20 October 2026`.
- Add a note in README that this is general text and should be reviewed by the owner before launch.

---

## 7. Blog posts (`src/content/blog/milestone/*.mdx`)

General planning advice only. No ritual sequences, no temple facts, no prices, no statistics. `author: "Iraivi Events Team"`, `status: "confirmed"`. Each ends with: `Ready to plan? Call +91 99628 40408 or share your details and we will send a personalised plan.` linking to the zone enquiry form.

### 7.1 `plan-60th-wedding-ceremony-thirukadaiyur.mdx`

```
---
title: "How to Plan a 60th Wedding Ceremony at Thirukadaiyur: A Step-by-Step Guide"
description: "A simple guide for families planning a Shashtiabdapoorthi (60th wedding) ceremony at Thirukadaiyur, from fixing the date to confirming arrangements."
date: "2026-10-03"
author: "Iraivi Events Team"
tags: ["60th wedding", "Shashtiabdapoorthi", "planning"]
status: "confirmed"
---
```

Body:

A 60th wedding ceremony, known as Shashtiabdapoorthi, is a once-in-a-lifetime family occasion. Planning it in an orderly way keeps the day peaceful for the couple being honoured. Here are the steps most families follow.

## 1. Talk as a family first

Decide who will lead the planning and who will speak to the planner and priest. One person making the final calls avoids confusion later.

## 2. Speak to your family priest

Ask about suitable dates and timings. Customs differ from family to family, so let your priest guide the ceremony and let your planner arrange around it.

## 3. Estimate your guests

A rough number is enough to begin. It affects the venue, seating, meals and stay.

## 4. Decide the kind of arrangement

Think about guest count, how many sessions (kaalam) you want, and whether you prefer a Basic or Premium service. Your planner can explain how each option works.

## 5. Plan stay and meals

Guests from other places need rooms and comfortable meals. Elders especially need rest between events.

## 6. Share your details with the planner

Give the date, the location you prefer, the number of guests and any specific traditions your family follows. A good planner then sends a personalised plan with venue options and arrangements.

## 7. Confirm and prepare

Review the plan with your family, confirm it, and then share the schedule with relatives so everyone knows what to expect.

### 7.2 `60th-70th-80th-wedding-ceremonies-explained.mdx`

```
---
title: "60th, 70th and 80th Wedding Ceremonies: Shashtiabdapoorthi, Bheema Ratha Shanthi and Sathabhishekam"
description: "A short guide to the three milestone wedding ceremonies, how families usually think about them, and how to plan with your priest."
date: "2026-10-07"
author: "Iraivi Events Team"
tags: ["60th wedding", "70th wedding", "80th wedding"]
status: "confirmed"
---
```

Body:

Many Tamil families mark long married life with special ceremonies. Three of the best known are the 60th, 70th and 80th wedding ceremonies.

## The three milestones

- The 60th is known as **Shashtiabdapoorthi**.
- The 70th is known as **Bheema Ratha Shanthi**.
- The 80th is known as **Sathabhishekam**.

## Customs differ by family

The rituals, their order and the timings are decided by your family's tradition and your priest. We do not replace that guidance. A planner's role is to arrange the venue, the setup, the stay, the meals and the logistics around what your priest and family decide.

## Which ceremony applies to us?

If you are unsure, ask your priest which ceremony and which year suits your family's way of counting. Once that is clear, the planning can begin.

## Why plan early

Dates that suit the family, the priest and the venue need to line up, and guests often travel from other cities. Starting early gives everyone time.

If you would like to talk through your ceremony, call or message us and we will help.

### 7.3 `questions-before-booking-ceremony-planner-thirukadaiyur.mdx`

```
---
title: "Questions to Ask Before Booking a Ceremony Planner at Thirukadaiyur"
description: "What to ask, and what to compare, when choosing between a ceremony planner and arranging a 60th or 80th wedding ceremony yourself."
date: "2026-10-11"
author: "Iraivi Events Team"
tags: ["planning", "booking", "ceremony planner"]
status: "confirmed"
---
```

Body:

Some families arrange a ceremony directly with local vendors. Others use a planner. Both can work. A planner makes the most sense when the family lives away, when there are many guests, or when you want one person to coordinate everything. Whichever you choose, ask these questions.

## 1. What exactly is included?

Ask for the arrangement in writing: the ceremony setup, decoration, rooms, meals and anything else. Compare the same things when you compare options.

## 2. Will I know the cost before I confirm?

You should understand what you are paying for and what could change the cost, before you commit.

## 3. Who will be on site on the day?

Know who will coordinate and how you can reach them.

## 4. How are stay and meals handled?

Ask about rooms, washrooms, seating and meals for guests, especially for elders.

## 5. Can I see photos of previous ceremonies?

Real photos of past ceremonies show you the standard of the work. Look for the arrangement level you are considering.

## 6. How will you work with our priest and traditions?

The ceremony follows your family's customs. The planner should adapt to them.

## 7. How do we stay in touch?

Agree on phone or WhatsApp, and how quickly you can expect a response.

If you would like to put these questions to us, call or WhatsApp us any time.

### 7.4 `planning-parents-ceremony-from-another-city.mdx`

```
---
title: "Planning Your Parents' Ceremony From Another City: A Guide for Children"
description: "How sons and daughters living away from home can plan a 60th, 70th or 80th wedding ceremony for their parents without stress."
date: "2026-10-16"
author: "Iraivi Events Team"
tags: ["planning", "family", "remote planning"]
status: "confirmed"
---
```

Body:

Many families today live in different cities. If you are planning a ceremony for your parents from far away, a little structure makes it manageable.

## Start with a family call

Include your parents, siblings and any relative who lives near the venue. Agree on the occasion, the rough date and the budget range.

## Involve the priest early

Ask your parents or family priest about suitable dates. Share the options with the whole family before deciding.

## Share details clearly with your planner

Send the date, the location you prefer, the number of guests and any traditions you want followed. A written message on WhatsApp helps everyone refer back to it later.

## Look at real examples

Photos of past ceremonies help you and your parents agree on the kind of arrangement you want.

## Choose a local contact

Name one relative who can be reached easily near the venue and who can speak to the planner if you are not available.

## Think about your parents' comfort

Plan travel, rest, seating and meals around them. They should be able to enjoy the day without effort.

## Share the schedule

Once the plan is confirmed, send the schedule to all relatives so that travel and stay can be arranged in time.

If you are planning from another city, call or message us. We will help you with the details.

---

## 8. FAQs (`src/content/milestone/faqs.ts`)

Fields: `id, category, question, answer, featured?`. The first four are `featured: true`.

**Category: Booking**

1. (featured) `q-how-to-start`: Q `How do I start planning a ceremony with you?` A `Call or message us with the date, the location you prefer, the number of guests and any specific traditions. We then send you a personalised plan with venue options, rituals and all arrangements. Once you confirm, we take care of everything.`
2. (featured) `q-what-details`: Q `What details should I share first?` A `The approximate date, where you would like the ceremony, how many guests you expect, and any traditions your family follows. If you do not know all of this yet, share what you have and we will help with the rest.`
3. (featured) `q-cost-before`: Q `Will I know the cost before I confirm?` A `Yes. You receive a personalised plan with the arrangements and the cost before you decide. Call or WhatsApp us to begin.`
4. (featured) `q-other-city`: Q `Can I plan from another city?` A `Yes. Many families plan from other places. You can share details and discuss the plan by phone and WhatsApp, and we coordinate the arrangements here.`
5. `q-how-early`: Q `How early should I contact you?` A `As early as you can. Dates need to suit your family and your priest, and guests often travel from other cities. If your date is close, call us anyway and we will tell you what is possible.`

**Category: Ceremonies** 6. `q-which-ceremonies`: Q `Which ceremonies do you arrange?` A `We arrange Shashtiabdapoorthi (60th), Bheema Ratha Shanthi (70th) and Sathabhishekam (80th) wedding ceremonies.` 7. `q-traditions`: Q `Will you follow our family's traditions?` A `Yes. Tell us the traditions your family follows when you share your details, and we plan the ceremony around them and around your priest's guidance.` 8. `q-which-one`: Q `How do we know which ceremony applies to us?` A `Your family priest can tell you which ceremony and which year suits your family's way of counting. Once you know, we can plan it.` 9. `q-priest`: Q `Do I still need to speak to our priest?` A `Yes. Dates, timings and the order of rituals come from your family's tradition and priest. We arrange the setup and logistics around that.`

**Category: Arrangements** 10. `q-options`: Q `What are the arrangement options?` A `Arrangements are based on guest count (50 or 100 guests), the number of sessions (Oru Kaalam or Irandu Kaalam) and the service level (Basic or Premium). The right combination depends on your guests and preferences, and we explain it when we talk.` 11. `q-basic-premium`: Q `What is the difference between Basic and Premium?` A `Our gallery shows both services so you can see the difference. Exact inclusions depend on the arrangement you choose, and we confirm them in your plan.` 12. `q-elders`: Q `Will elders be comfortable?` A `Comfort and respect for elders are central to how we plan. Tell us about any needs, and we build them into the arrangements.` 13. `q-stay-meals`: Q `Do you help with stay and meals for guests?` A `Our gallery shows guest rooms, dining and traditional South Indian meals as part of our arrangements. Whether they suit your plan depends on the arrangement you choose, and we confirm this in your plan.`

**Category: General** 14. `q-where`: Q `Where are you based?` A `We are at 159-A, Pattamangala Street, Next to TRENDS, Mayiladuthurai, and we arrange ceremonies at Thirukadaiyur.` 15. `q-contact`: Q `What is the fastest way to reach you?` A `Call or WhatsApp +91 99628 40408.`

---

## 9. How the owner edits things later (put in README under "Zone 2: editing content")

| To change                                                    | Edit                                                                               |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Page text                                                    | `src/content/milestone/*.ts`                                                       |
| Trust numbers, Google rating, pricing display, review schema | `src/config/milestone.ts`                                                          |
| Package options and inclusions                               | `src/content/milestone/packages.ts`                                                |
| Gallery photos and captions                                  | `src/content/milestone/gallery.ts` and files in `public/images/milestone/gallery/` |
| Testimonials                                                 | `src/content/milestone/testimonials.ts`                                            |
| Case studies                                                 | add files in `src/content/case-studies/` with `zone: "milestone"`                  |
| FAQs                                                         | `src/content/milestone/faqs.ts`                                                    |
| Blog                                                         | `src/content/blog/milestone/*.mdx`                                                 |
| Phone, address, social                                       | `src/config/contact.ts`                                                            |
| Privacy text                                                 | `src/content/main/privacy.ts`                                                      |
