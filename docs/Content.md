# Iraivi Events: Full Website Content (Zones 1, 2 and 3)

This file is the single source of truth for **all page and section copy**. It expands the copy in the three build packs. Every section has a stable ID (for example `z2.home.hero`) so that `Design_Prompt.md` and the code can refer to it.

---

## 0. Rules for using this file

1. **Where this file and a build pack differ, this file wins** for copy. Config values, routes, flags and engineering rules still come from the build packs.
2. Store copy in `src/content/<zone>/*.ts` using `LocalizedString` (`{ en, ta? }`). Only `en` is filled.
3. **Tags used below**
   - `KEEP`: wording taken unchanged from the live site or the build packs.
   - `NEW`: new copy written for this file. General and safe.
   - `[CONFIRM]`: a factual or business claim the owner must verify before launch. Build it, but list every `[CONFIRM]` item in `docs/owner-checklist.md`.
   - `[OWNER]`: real content only the owner can supply (photos, case studies, testimonials, prices). Build the section with the placeholder shown and make it hide itself when empty.
4. **Never invent** prices, client names, statistics, ratings, temple facts or ritual sequences. The only numbers allowed are those already public on the live site: 15+ years, 250+ ceremonies, 100% satisfaction, Google 4.8 (Zone 2 only, behind flags), and 50/100 guests.
5. Do not explain "Oru Kaalam" or "Irandu Kaalam". Show the labels exactly.
6. Tone: warm, respectful, plain English. Short sentences. Speak to the family ("you"), refer to Iraivi Events as "we". Elders are honoured, never called "old".
7. Phone: `+91 99628 40408`. WhatsApp: `wa.me/919962840408`. Email: `hello@iraivievents.in`.

---

## 1. Global strings (all zones)

### 1.1 Navigation labels

Navbar and mobile menu, in this order in every zone: `Home` · `About` · `Services` · `Celebrations` · `Gallery` · `Testimonials` · `Blog` · `FAQs`, then one button on the right: `Call us` (tel: link, the current look). `Send an Enquiry` is no longer in the navbar; it is the one button of each home page hero (see the hero sections). `Celebrations` is only the label of the existing `/ourworks` route. `Gallery` is the zone's `/gallery` page and is hidden when `ENABLE_GALLERY` is false; `Testimonials` is the zone's `/testimonials` page and is hidden when `ENABLE_TESTIMONIALS` is false. `Blog` is hidden when `ENABLE_BLOG` is false. There is no `Contact` link and no WhatsApp button in the navbar (the floating WhatsApp button and the mobile call bar stay).

The navbar is the same in every zone: the logo and wordmark (one link to the zone's home) with the zone switcher beside them (a small golden chevron button, see 1.2), then the links, then `Call us`. The golden `Back to Iraivi Events` button is gone from the navbar and the mobile menu (the footer link stays in Zones 2 and 3). In the mobile menu the order is the links, a `Switch site` section with the three sites as cards, then `Call us` (primary). The bar turns into the hamburger below 1100px in every zone.

The footer Quick links keep `Contact` and use the same labels, with `Celebrations` instead of `Our Works`.

### 1.2 Buttons and microcopy

| Key                  | Text                                                                 |
| -------------------- | -------------------------------------------------------------------- |
| call                 | `Call us` (header), `Call Now` (hero)                                |
| whatsapp             | `WhatsApp us`                                                        |
| enquire              | `Send an Enquiry` (home hero)                                        |
| learnMore            | `Learn more`                                                         |
| viewAll              | `View all`                                                           |
| skip                 | `Skip to main content`                                               |
| openMenu / closeMenu | `Open menu` / `Close menu`                                           |
| loadMap              | `Load map`                                                           |
| mapNote              | `The map loads from Google when you click.`                          |
| formSending          | `Sending...`                                                         |
| readTime             | `{n} min read`                                                       |
| backToTop            | `Back to top`                                                        |
| breadcrumbHome       | `Home`                                                               |
| sampleBadge          | `Sample`                                                             |
| scrollHint           | `Scroll`                                                             |
| switchTo             | `Switch to` (heading of the zone switcher panel, shown in capitals)  |
| youAreHere           | `You are here` (badge on the current site)                           |
| switchSite           | `Switch site` (heading in the mobile menu)                           |
| switchLabel          | `Switch between Iraivi Events services` (name of the chevron button) |

**Contact page layout and map buttons:** every Contact page has the form in one large card on the left (58%) and the detail cards, `Follow us` and `What happens next` stacked on the right (a single column, form first, below 1024px), with the same copy as before; the `Find us` map card adds two plain links, `Get directions` and `Open in Google Maps` (both open Google Maps in a new tab and load nothing before they are clicked).

**Zone switcher** (`src/config/zones.ts`), three rows in this order: `Iraivi Events`, tagline `All our services`, to `/`; `Milestone Weddings`, tagline `60th, 70th and 80th ceremonies at Thirukadaiyur`, to `/60th-wedding-thirukadaiyur`; `Weddings`, tagline `Engagements, weddings and receptions`, to `/weddings`.

### 1.3 Announcement bar (top of every zone, can be switched off)

- Z1: `Planning a celebration? Call or WhatsApp +91 99628 40408.`
- Z2: `Planning a 60th, 70th or 80th ceremony at Thirukadaiyur? Call +91 99628 40408.`
- Z3: `Planning a wedding? Call or WhatsApp us and we will help you begin.`

### 1.4 Floating WhatsApp prefilled messages

- Z1: `Hello Iraivi Events, I would like to know more about your services.`
- Z2: `Hello Iraivi Events, I would like to plan a 60th, 70th or 80th wedding ceremony at Thirukadaiyur.`
- Z3: `Hello Iraivi Events, I would like to know about wedding planning.`

### 1.5 Thank-you state (shown after enquiry success, in place of the form, all zones)

- Heading: `Thank you.`
- Text: `We have received your details and will get back to you soon.`
- Sub: `If it is urgent, call or WhatsApp us now.`
- Buttons: `Call +91 99628 40408`, `WhatsApp us`, `Back to home`

### 1.6 404 page

- Heading: `This page could not be found`
- Text: `The page may have moved. You can go back home, or call or WhatsApp us and we will help.`
- Buttons: `Go to home`, `Call us`, `WhatsApp us`

### 1.7 Error page (500)

- Heading: `Something went wrong`
- Text: `We are sorry. Please try again, or call or WhatsApp us and we will help you directly.`
- Buttons: `Try again`, `Call us`, `WhatsApp us`

### 1.8 Footer (shared structure)

Left: the zone logo and the `Iraivi Events` wordmark, then email, phone and the address on one line (hours in Zone 1 only), with gold line icons. Right: three columns with capitalised headings. `COMPANY`: Home, About, Contact, Celebrations, Gallery, Testimonials (Celebrations is the `/ourworks` route; Gallery and Testimonials hide while `ENABLE_GALLERY` or `ENABLE_TESTIMONIALS` is false). `SERVICES`: Z1 Milestone Weddings (60th, 70th, 80th) and Weddings; Z2 the three ceremonies and Weddings; Z3 Engagement, Wedding, Reception and Milestone Weddings. `RESOURCES`: Blog (when on), FAQs, `Free Enquiry` (the zone's `/contactus#enquiry`) and, in Z2 and Z3, `Back to Iraivi Events`, with the social icons under it. A gold hairline, then `© {year} Iraivi Events. All Rights Reserved.`, `Privacy Policy` and a `Back to top` button, and a large faint `IRAIVI EVENTS` wordmark along the bottom edge.

### 1.9 Enquiry form (shared labels)

Labels `Your name`, `Phone number`, `Type of celebration`, `Preferred date (optional)`, `Number of guests`, `Venue`, `Services you are interested in`, `Message (optional)`. Consent `I agree to be contacted about my enquiry.` Button `Send enquiry`. Helper under phone: `We will only use this to reply to you.` Helper under message: `Tell us anything that matters to your family, such as customs, elders' needs or travel.` Validation and error strings as in Zone 1 pack §7.9.

The enquiry form appears only on the three Contact pages (`/contactus`, `/60th-wedding-thirukadaiyur/contactus`, `/weddings/contactus`), in a section with the id `enquiry`. The "Plan this" and "Ask about this arrangement" buttons link there with query parameters (`ceremony`, `event`, `guests`, `kaalam`, `service`); the form checks each value against its allowed list before filling the field. The form's `source` values do not change.

### 1.10 Shared call to action (every page except Contact)

One banner above the footer on every page of a zone, except that zone's Contact page. A large rounded maroon box with a gold border, a faint lotus watermark and gold sparkles; centred heading, one line and one button `Book a Free Enquiry Call` that links to the zone's `/contactus#enquiry`.

- **`z1.shared.cta`** Heading `Got a question? Let's talk about your celebration.` · Sub `Tell us what you have in mind and we will guide you. No obligation.`
- **`z2.shared.cta`** Heading `Planning your parents' ceremony? Ask us anything.` · Sub `Share your date, guests and traditions, and we will send a personalised plan.`
- **`z3.shared.cta`** Heading `Dreaming of your wedding day? Ask us anything.` · Sub `A rough idea is enough. We will help you with the rest.`

---

## 2. ZONE 1: Main site (`/`)

### 2.1 Home `/`

**SEO** (KEEP) Title `Iraivi Events | Event Management in Mayiladuthurai & Thirukadaiyur`.

**`z1.home.hero`**

- Eyebrow: `Event management in Mayiladuthurai & Thirukadaiyur` (KEEP)
- H1: `Celebrations planned with care, devotion and attention to every detail` (KEEP)
- Sub: `From milestone wedding ceremonies to family weddings, Iraivi Events takes care of the planning so your family can be present in every moment.` (KEEP)
- Hero button (the only one): `Send an Enquiry` (`data-cta="send-enquiry"`), to the zone's `/contactus#enquiry`; directly under the subline, above the chips. Maroon primary button, small arrow that slides 4px on hover, at least 48px tall, full width below 480px
- Reassurance chips (KEEP): `One point of contact` · `Planned around your family's traditions` · `Easy to reach by call or WhatsApp`

**`z1.home.promise`** (NEW, slim strip under hero, four short phrases)
`Listen first` · `Plan clearly` · `Coordinate calmly` · `Celebrate together`

**`z1.home.zones`** (KEEP + NEW detail lines)

- Heading: `Two ways we celebrate with you`
- Sub: `Choose the occasion that fits your family.`
- Card 1: `Milestone Weddings` · tag `60th · 70th · 80th` · text KEEP · NEW bullets: `Ceremonies at Thirukadaiyur`, `Stay and meals for your guests`, `Planned around your priest and family` · button `Explore Milestone Weddings`
- Card 2: `Weddings` · tag `Traditional and contemporary` · text KEEP · NEW bullets: `Engagement, wedding and reception`, `Full planning or selected services`, `One coordinator from start to finish` · button `Explore Weddings`

**`z1.home.approach`** (NEW, short editorial block, two columns)

- Heading: `Planning that begins with listening`
- Text: `Every family has its own customs, its own elders and its own way of celebrating. We start by listening to yours. Then we plan around what you tell us, and we keep you informed at every step.`
- Three side notes: `We listen before we plan.` / `We explain before we quote.` / `We stay with you until the last guest leaves.`

**`z1.home.process`** (KEEP) Heading `How we work`. Steps: `Tell us about your celebration` / `We plan it with you` / `Celebrate without worry` (text as in pack §7.1).

**`z1.home.why`** (KEEP) Heading `Why families choose Iraivi Events`. Items: `A single point of contact`, `Respect for tradition`, `Comfort for elders`, `Clear communication`.

**`z1.home.cares`** (NEW, "what we can take care of", icon grid, six items; same wording on both zone pages where marked)

- Heading: `Everything in one place`
- Sub: `Choose what you need, or let us plan the whole celebration.`
- Items: `Venue and seating` / `Spaces that suit your guests and your elders.` · `Decoration and stage` / `Entrance, stage and hall decoration that fits your family.` · `Catering coordination` / `Menus and meal timing planned with your caterer.` · `Photography and videography` / `Coordination so important moments are captured.` · `Guest welcome and stay` / `A warm welcome and help with rooms for guests who travel.` · `On-the-day coordination` / `A team that manages the schedule so you do not have to.`

**`z1.home.works`** (KEEP) Heading `Recent celebrations`, sub `A look at the kind of celebrations we plan.`, link `View all our works`. Hidden if no visible case study.

**`z1.home.testimonials`** (KEEP, hidden when empty) Heading `Words from families`.

**`z1.home.faq`** (KEEP) Heading `Common questions`, 4 featured FAQs, link `See all FAQs`.

The home page has no enquiry form. Its closing call to action is the shared banner (§1.10).

### 2.2 Services `/services`

**`z1.services.hero`** H1 `Our Services` · Intro (KEEP) `Two ways we can help you celebrate. Choose the one that fits your occasion, and we will take it from there.`

**`z1.services.cards`** Two large cards (KEEP titles, text and bullet lists from pack §7.2). NEW addition to each card: a one-line "best for":

- Milestone: `Best for: families honouring parents or grandparents.`
- Weddings: `Best for: families planning an engagement, wedding or reception.`

**`z1.services.compare`** (NEW, small side-by-side "Which one is for me?")

- Heading: `Which one is right for you?`
- Left: `Choose Milestone Weddings if you are planning a 60th, 70th or 80th ceremony, usually at Thirukadaiyur.`
- Right: `Choose Weddings if you are planning an engagement, wedding or reception.`
- Footer line: `Not sure? Call or WhatsApp us and we will guide you.`

**`z1.services.process`** (KEEP) ProcessSteps.

### 2.3 Our Works `/ourworks`

**`z1.works.hero`** H1 `Celebrations` · intro (KEEP). **`z1.works.filter`** `All` · `Milestone Weddings` · `Weddings`. **`z1.works.grid`** every celebration of the Milestone weddings and Weddings sites as cards (couple photo, story beats, photo carousel, testimonial button), grouped by site.
**Case study card fields:** title, tag (event type), summary, `Read the story` link.
**Case study detail** section headings (KEEP structure, NEW labels): `The occasion` · `What the family needed` · `What we arranged` · `How it went` · `Gallery` (hidden if no images) · CTA `Planning something similar?`.
**`z1.works.process-note`** (NEW, small band above CTA): `Every celebration we show here began with a simple conversation. Yours can too.`

### 2.4 About `/aboutus`

**`z1.about.hero`** H1 `About Iraivi Events` · NEW sub `Event management rooted in family, faith and care.`
**`z1.about.story`** (KEEP) two paragraphs.
**`z1.about.journey`** (NEW, simple three-step timeline with no dates)

- Heading: `How we grew`
- `Milestone ceremonies first` / `We began by arranging 60th and 80th wedding ceremonies for families at Thirukadaiyur.`
- `Then 70th ceremonies` / `Families asked us to plan the 70th as well, and we added it.`
- `Now weddings too` / `Families who trusted us for their parents' ceremonies asked us to plan their own weddings, and we do.`
  `[CONFIRM]` that this order of growth is accurate.
  **`z1.about.values`** (KEEP) `What we stand for`: Devotion and respect, Care for elders, Clarity, Reliability.
  **`z1.about.promise`** (NEW, "Our promises to you", four lines)
  `We will answer your calls and messages.` · `We will tell you what is included before you commit.` · `We will plan around your customs and your priest.` · `We will be with you on the day.` `[CONFIRM]`
  **`z1.about.team`** hidden (empty) `[OWNER]`. Placeholder card when filled: photo, name, role, one line.
  **`z1.about.area`** (KEEP) `Where we work`.

### 2.5 Contact `/contactus`

**`z1.contact.hero`** H1 `Contact Iraivi Events` · intro (KEEP).
**`z1.contact.quick`** Five cards (KEEP): Call us, WhatsApp, Email, Visit, Hours. NEW micro-lines: Call `Speak to us directly.` · WhatsApp `Send photos, dates or questions.` · Email `For longer messages.` · Visit `By appointment is best. Call first.` `[CONFIRM]`
**`z1.contact.form`** Heading `Send us your enquiry`. NEW side panel: `What happens next` with three lines: `We read your enquiry.` / `We call or message you to understand your plans.` / `We send you a clear plan and quote.`
**`z1.contact.map`** (KEEP).

### 2.6 Blog `/blog`

**`z1.blog.hero`** H1 + intro, with one "door" per zone (Milestone ceremonies, Weddings) showing its guide count and a first read. The main blog has no posts of its own; it gathers the Milestone and Weddings guides. **`z1.blog.list`** search, zone switch, topic chips and ticket-style cards: zone, category, title, description, date, reading time. **`z1.blog.empty`** KEEP.
**Post page extras (NEW):** `In this article` table of contents (auto), end-of-post band: `Ready to plan? Call +91 99628 40408 or send an enquiry.`, `Keep reading` (2 related posts).
**Posts:** use the four posts in Zone 1 pack §8 unchanged. NEW pull-quote line to add near the top of each post (one sentence, styled as a lead paragraph): 1) `A calm celebration begins with a simple timeline.` 2) `Trust is built with clear answers.` 3) `When elders are comfortable, the whole family is at ease.` 4) `A smooth journey makes a warmer welcome.`

### 2.7 FAQs `/faqs`

**`z1.faqs.hero`** H1 `Frequently Asked Questions` · intro (KEEP).
**`z1.faqs.groups`** Categories `Booking`, `Services`, `General`. The 12 FAQs from Zone 1 pack §9, plus NEW:

- `q-visit`: Q `Can we visit your office before booking?` A `Yes. Please call us first so that we can be available to meet you.` `[CONFIRM]`
- `q-language`: Q `Which languages do you speak?` A `We speak Tamil and English. Tell us which you are more comfortable with.` `[CONFIRM]`
- `q-small`: Q `Do you plan small, family-only celebrations?` A `Yes. Tell us about your plans and we will suggest what suits you.` `[CONFIRM]`

### 2.8 Privacy Policy `/privacy-policy`

Use pack text (Zone 2 pack §6.9). Add a plain-language summary line at the top: `In short: we use your details only to reply to your enquiry and plan your celebration. We do not sell them.`

---

## 3. ZONE 2: Milestone Weddings (`/60th-wedding-thirukadaiyur`)

Copy rule: the live-site wording is kept wherever it exists. New sections reuse only facts from the live site (gallery captions, arrangement options, testimonials, FAQs).

### 3.1 Home

**SEO** (KEEP) Title `Thirukadaiyur 60th & 80th Wedding Planner | Iraivi Events`.

**`z2.home.hero`**

- Eyebrow `Thirukadaiyur Wedding Planner` (KEEP)
- H1 `60th, 70th & 80th wedding ceremonies at Thirukadaiyur` (KEEP)
- Sub (KEEP) `Shashtiabdapoorthi and Sathabhishekam ceremonies arranged with care, tradition and respect for elders and family customs.`
- Hero button (the only one): `Send an Enquiry` (`data-cta="send-enquiry"`), to the zone's `/contactus#enquiry`; directly under the subline, above the chips. Maroon primary button, small arrow that slides 4px on hover, at least 48px tall, full width below 480px (the diya glow and the rating badge stay)
- Badge (flag) `Google 4.8 ★`
- NEW three-line reassurance under buttons: `Arranged around your family's customs` · `Stay and meals for your guests` · `Plan from anywhere by call or WhatsApp`

**`z2.home.trust`** (KEEP) Merged with About Us: heading `About Us`, tagline, Approach / Commitment / Experience tabs, stats `15+ Years` · `250+ Ceremonies` · `100% Satisfaction` (flag), and the call link. The separate About Us section was removed.

**`z2.home.ceremonies`** (KEEP + NEW) Heading `Ceremonies we arrange`, sub `Every family follows its own customs. Tell us yours and we will arrange accordingly.`

- Cards: `Shashtiabdapoorthi` (60th) · `Bheema Ratha Shanthi` (70th) `[CONFIRM name with priest]` · `Sathabhishekam` (80th). Text KEEP. NEW card footer on each: `Customs differ by family. Your priest guides the ceremony and we arrange around it.`

**`z2.home.moments`** (NEW, moving strip made from real gallery captions, each paired with its photo)

- Heading: `Moments from our ceremonies`
- Sub: `From the first pooja to the family meal, a look at what we arrange.`
- Chips/cards (captions KEEP from the live gallery): `Pooja Arrangement` · `Altar Decoration` · `Temple Procession` · `Elephant Blessing` · `Homam Ceremony` · `Abhishekam Ceremony` · `Traditional Music Program` · `Family Group Photo` · `Traditional Lunch` · `Guest Room`
- Link: `Visit Our Celebrations!`

**`z2.home.process`** (KEEP) `How it works` with the three steps and sub `Arrange your 60th, 70th & 80th wedding ceremonies in 3 easy steps`.

**`z2.home.arrangements`** (KEEP) `Ceremony Arrangement Options` selector with groups `Guests` (50 Guests / 100 Guests), `Kaalam` (Oru Kaalam / Irandu Kaalam), `Service` (Basic / Premium). Footnote KEEP. NEW result-card heading: `Your selection`; NEW result-card body: `We will share what this arrangement includes and the cost when we talk. Call or send your details.`

**`z2.home.compare`** (NEW, Basic vs Premium "as seen in our gallery". Uses only gallery captions, no invented inclusions)

- Heading: `See the difference in our gallery`
- Basic column title `Basic service ceremonies`; chips: `Pooja Arrangement` · `Prasadam Setup` · `Altar Decoration` · `Function Hall` · `Seating Arrangement` · `Family Procession Ceremony` · `Guest Room` · `Dining Hall` · `South Indian Meals`
- Premium column title `Premium service ceremonies`; chips: `Welcome Decoration` · `Lighted Entrance Path` · `Grand Mandapam Setup` · `Homam Ceremony` · `Abhishekam Ceremony` · `Traditional Music Program` · `Family Portrait` · `Premium Guest Room` · `Guest Dining`
- Footnote: `Exact inclusions depend on the arrangement you choose and are confirmed in your plan.`
- Buttons: `See Basic photos` · `See Premium photos`

**`z2.home.testimonials`** (KEEP) Heading `Client Testimonials`, sub `Trusted experiences shared by families we've served`, four real testimonials.

**`z2.home.why`** (KEEP) `Why Families Trust Us` with the three items.

**`z2.home.distance`** (NEW, for families planning from another city; based on the real FAQ answer)

- Heading: `Planning from another city?`
- Text: `Many families plan their parents' ceremony from far away. You can share details and talk through the plan by phone and WhatsApp, and we coordinate the arrangements here at Thirukadaiyur.`
- Three small steps: `Call or WhatsApp us` · `Receive your plan` · `Travel in and take part`
- Button: `Talk to us on WhatsApp`

**`z2.home.faq`** (KEEP) `Common questions` + 4 featured + link.

The home page has no enquiry form. Its closing call to action is the shared banner (§1.10).

### 3.2 Services `/60th-wedding-thirukadaiyur/services`

**`z2.services.hero`** H1 `Our Services` · intro (KEEP).

**`z2.services.ceremonies`** Three alternating blocks (ids `shashtiabdapoorthi`, `bheema-ratha-shanthi`, `sathabhishekam`). Each block:

- Name, tag (`60th wedding ceremony` etc.), text KEEP.
- `What your plan covers`: `Venue options` · `Rituals` · `All arrangements` (KEEP).
- NEW line: `Your family's customs and your priest's guidance shape the ceremony. We arrange around them.`
- Button `Plan this ceremony` (links to the Contact page with `?ceremony=60th`, `70th` or `80th`, which prefills the ceremony).
- NEW small note on the 70th only: `[CONFIRM]` `Bheema Ratha Shanthi` naming and spelling with your priest.

**`z2.services.care`** (NEW, "Before, during and after" three-column band; generic, no ritual detail)

- Heading: `We look after the whole ceremony`
- `Before` / `Planning with you, your priest and your guest list; venue and stay options; a clear plan and quote.`
- `On the day` / `Coordinating the arrangements, welcoming guests and keeping the day calm for the couple and elders.`
- `After` / `Seeing guests off and making sure nothing is left for your family to manage.` `[CONFIRM]`

**`z2.services.stay`** (NEW, based on real gallery captions)

- Heading: `Stay and meals for your guests`
- Text: `Our gallery shows guest rooms, clean washrooms, a dining hall and traditional South Indian meals. Tell us how many guests are travelling and we will plan accordingly.`
- Chips: `Guest Room` · `Twin Bed Room` · `Clean Washroom Facility` · `Dining Hall` · `Traditional Lunch` · `South Indian Meals`

**`z2.services.options`** (KEEP) PackageSelector + footnote.
**`z2.services.gallery-cards`** (KEEP) `What our arrangements look like` with Basic and Premium cards.
**`z2.services.process`** (KEEP). **`z2.services.faq`** (KEEP teaser).

### 3.3 Celebrations (the `/ourworks` route)

**`z2.works.hero`** H1 `Celebrations` · intro.
**`z2.works.stories`** One story per ceremony (Function 1 to Function 5 until the real couples are added): couple names, four short beats (How it began, The ceremony, What made it special, How it ended), three photos (placeholders until supplied) and a `View their testimonial` button that links to the matching card on the Testimonials page (`#function-N`). The Basic and Premium gallery photos now live only in the home page `Moments from our ceremonies` strip.

### 3.4 About

**`z2.about.hero`** H1 `About Iraivi Events` · tagline (KEEP).
**`z2.about.story`** The long "Our story" chapters (Thirukadaiyur, why we began) and four promises; the welcome photo sits in the hero.
**`z2.about.cta`** Closing band with call and enquiry buttons.
**`z2.about.ceremonies`** (KEEP) `Our ceremonies` with links.
**`z2.about.values`** (NEW, four small cards for this zone)
`Respect` / `For the couple being honoured and for your family's customs.` · `Comfort` / `For elders and guests, from seating to meals.` · `Clarity` / `You know the plan and the cost before you decide.` · `Presence` / `We are with you through the ceremony.`
**`z2.about.why`** (KEEP). **`z2.about.stats`** (flag). **`z2.about.backlink`** (KEEP).

### 3.5 Contact

**`z2.contact.hero`** H1 `Contact Us` · intro (KEEP).
**`z2.contact.cards`** (KEEP) Call, WhatsApp, Visit, Follow us. NEW micro-lines: Call `Speak to us about your date and guests.` · WhatsApp `Share details and photos at your pace.` · Visit `159-A, Pattamangala Street, Next to TRENDS, Mayiladuthurai.`
**`z2.contact.form`** `Share your details`. NEW helper above fields: `Tell us the date, the number of guests and any customs your family follows. If you do not know all of this yet, share what you have.`
**`z2.contact.next`** (NEW) `What happens next`: `We call or message you` · `We send a personalised plan with venue options, rituals and all arrangements` · `You confirm, and we take care of everything` (adapted from the live "How it works").
**`z2.contact.map`** (KEEP).

### 3.6 Blog and FAQs

**Blog:** four posts from Zone 2 pack §7. NEW lead line for each: 1) `A calm ceremony begins with a clear plan.` 2) `Customs differ, and that is expected.` 3) `Good questions lead to good planning.` 4) `Distance should not keep a family from celebrating.` Page extras same as Zone 1 §2.6.
**FAQs:** 15 FAQs from Zone 2 pack §8, plus NEW:

- `q-stay`: Q `Do you help with rooms and meals for guests?` A `Our gallery shows guest rooms, dining halls and traditional South Indian meals. Tell us the number of guests and we will explain the options.`
- `q-photos`: Q `Where can I see photos?` A `Our gallery has photos of Basic and Premium service ceremonies. You can also see more on our social pages.`
- `q-elders-first`: Q `Will the couple being honoured be comfortable?` A `Yes. Seating, rest and timing are planned with them and senior guests in mind.` `[CONFIRM]`

---

## 4. ZONE 3: Weddings (`/weddings`)

Copy rule: pack wording kept; new sections use general planning language only. No testimonials, numbers, prices or ritual detail.

### 4.1 Home

**`z3.home.hero`**

- Eyebrow `Weddings by Iraivi Events` · H1 `Your wedding, planned with warmth and attention to every detail` · Sub (KEEP) · Hero button (the only one): `Send an Enquiry` (`data-cta="send-enquiry"`), to `/weddings/contactus#enquiry`, under the subline and above the chips; maroon primary, arrow slides 4px on hover, at least 48px tall, full width below 480px
- Chips (KEEP) `One point of contact` · `Traditional and contemporary styles` · `Easy to reach by call or WhatsApp`

**`z3.home.stages`** (KEEP) `Every stage of your celebration`: Engagement, Wedding, Reception cards with `Plan this` and `Details`.

**`z3.home.styles`** (NEW, "your style, your families' customs")

- Heading: `Traditional, contemporary, or both`
- Text: `Some families want every custom kept exactly. Others want a fresh look with the traditions that matter most. We plan for both, and for everything between.`
- Three cards: `Traditional` / `Customs and priest's timings come first.` · `Contemporary` / `Fresh ideas for decoration, stage and flow.` · `A blend` / `Keep what matters, modernise the rest.`

**`z3.home.services`** (KEEP) `What we take care of`, six items.

**`z3.home.modes`** (NEW, the three planning modes teased from Services)

- Heading: `Work with us your way`
- `Full wedding planning` · `Selected services` · `Day-of coordination` (short lines as in pack §6.2)
- Link `See how we can help`

**`z3.home.process`** (KEEP) `How we work`, four steps.

**`z3.home.planning-notes`** (NEW, "Things we help you think through", a calm checklist-style list)

- Heading: `Things we help you think through`
- Items: `Date and priest's timings` · `Venue and guest numbers` · `Seating and stage layout` · `Menu and serving plan` · `Photography and videography` · `Rooms for guests who travel` · `The day's schedule`

**`z3.home.why`** (KEEP) `Why families choose us`, four items.
**`z3.home.works`** (KEEP). **`z3.home.testimonials`** (hidden). **`z3.home.faq`** (KEEP). **`z3.home.other`** (KEEP) `Planning a 60th, 70th or 80th wedding ceremony?`
The home page has no enquiry form. Its closing call to action is the shared banner (§1.10).

### 4.2 Services

**`z3.services.hero`** H1 `Our Services` · intro (KEEP).
**`z3.services.modes`** (KEEP) `How you can work with us`, three cards. NEW "Good for" line under each: Full `Good for: busy families who want one team.` · Selected `Good for: families who have part of it sorted.` · Day-of `Good for: families who have planned and want calm on the day.`
**`z3.services.stages`** (KEEP) Engagement, Wedding, Reception sections (ids `engagement`, `wedding`, `reception`) with `What we can arrange`. NEW one-line description per stage:

- Engagement: `A warm start to your celebrations, with both families together.`
- Wedding: `The main ceremony, arranged around your customs and your priest's timings.`
- Reception: `An evening to celebrate with family, friends and guests.`
  **`z3.services.customs`** (KEEP) `Customs and timings`.
  **`z3.services.guests`** (NEW)
- Heading: `Looking after your guests`
- Text: `Guests travelling in need a clear welcome, a place to rest and simple directions. We help you plan these so that your families can enjoy the celebration.`
- Chips: `Welcome` · `Rooms` · `Directions` · `Meals` · `Farewell`
  **`z3.services.process`** (KEEP).

### 4.3 Our Works

**`z3.works.hero`** H1 `Celebrations` · intro (KEEP). **`z3.works.stories`** one card per celebration (couple photo, four story beats, a three-at-a-time photo carousel and a `View their testimonial` button), photos from `public/wedding_celebrations`.

### 4.4 About

**`z3.about.hero`** H1 `About Weddings by Iraivi Events`.
**`z3.about.story`** (KEEP) `Our approach`, two paragraphs.
**`z3.about.values`** (KEEP) Warmth, Respect for tradition, Clarity, Reliability.
**`z3.about.family`** (NEW, connects the milestone reputation to weddings)

- Heading: `From our parents' ceremonies to your wedding`
- Text: `We are known for milestone wedding ceremonies. Families who trusted us with their parents' celebration are often the ones who ask us to plan the next one. We bring that same patience and care to every wedding.` `[CONFIRM]`
  **`z3.about.team`** hidden `[OWNER]`. **`z3.about.area`** (KEEP). **`z3.about.other`** (KEEP).

### 4.5 Contact

**`z3.contact.hero`** H1 `Contact Iraivi Events` · intro (KEEP).
**`z3.contact.cards`** (KEEP) Call, WhatsApp, Visit, Follow.
**`z3.contact.form`** `Tell us about your wedding`. NEW helper: `A rough idea is enough. Tell us the stage you are planning, the approximate date and the number of guests.`
**`z3.contact.next`** (NEW) `What happens next`: `We call or message you` · `We discuss your plans, customs and budget` · `We send a clear plan and quote`.
**`z3.contact.map`** (KEEP).

### 4.6 Blog and FAQs

**Blog:** four posts from Zone 3 pack §8. NEW lead lines: 1) `Start early, decide the big things first.` 2) `A budget is a plan, not a limit on joy.` 3) `The right venue makes everything easier.` 4) `A schedule gives everyone the same page.`
**FAQs:** FAQs from Zone 3 pack §9, plus NEW:

- `q-full-or-part`: Q `Can you help with only part of the wedding?` A `Yes. You can choose full planning, selected services or day-of coordination.`
- `q-venue-help`: Q `Can you help us find a venue?` A `Yes. Tell us your guest count, area and budget and we will suggest options.` `[CONFIRM]`
- `q-customs`: Q `Will you follow our families' customs?` A `Yes. Your customs and your priest's timings guide the ceremony, and we arrange everything around them.`

---

## 4b. Gallery and Testimonials (all zones)

Both pages exist in every zone. The **Gallery is tied to services**: each zone has one page (no album pages) that lists its services as subtitles, each with a carousel of that service's photos and videos. The list of services is `src/content/gallery/services.ts` (`{ id, title, summary? }` per zone, in display order, editable by the owner). Each service has one content file, `src/content/gallery/<zone>/<service-id>.ts`, with an ordered `items` list (photos by `file` or `src` with `caption`, `alt`, optional `level` of `Basic` or `Premium`; YouTube videos with `title`, `youtube`, optional `cover`, `duration`, `caption`), plus `consentGiven` and `isSample`. Pictures dropped into `public/images/gallery/<zone>/<service-id>/` follow the listed items, sorted by file name, with the caption from an optional `captions.json` (the service title when there is none). A service with nothing visible is left out of the page. Testimonials are one file each (`src/content/testimonials/<id>.ts`) with a `zone`. Videos are YouTube only. Nothing without `consentGiven: true` is ever shown; `isSample` items follow `SHOW_SAMPLE_CONTENT` and show a `Sample` badge. `ENABLE_GALLERY` and `ENABLE_TESTIMONIALS` (default true) switch the routes, navbar and footer links and sitemap entries. Old album addresses (`/gallery/<slug>` in any zone) redirect with a 301 to that zone's Gallery.

### 4b.1 Shared strings

- Video player: button name `Play video: {title}`; link `Watch on YouTube`; duration chip like `2:35`.
- Lightbox: `Open photo`, `Close`, `Previous photo`, `Next photo`; counter `3 / 25`. Videos open in it as a cover with the red play button; YouTube loads only after the click.
- Carousel: region named after the service title (`aria-roledescription` `carousel`); slide label `{n} of {total}`; buttons `Previous slide`, `Next slide`, `Pause slideshow` / `Play slideshow`; chips `Basic` or `Premium` (photos that have a level), `Video`, `Sample`; a caption of at most two lines under each slide.
- Empty gallery: `Our gallery is being added. Call or WhatsApp us to see photos and videos.` with `Call Now` and `WhatsApp us`.
- Testimonial card: `Read more` · `Read less` · `Show more` (after the sixth card) · `View their experience` (only when the case study is visible). Empty: `Family stories will appear here soon.` with `Call Now` and `WhatsApp us`. No ratings, counts or Review markup.
- Case study page: `View the gallery` (to that zone's Gallery; shown only when the Gallery is on and the zone has at least one item; on Zone 1 it goes to that zone's group) and `Read their testimonial` (only when a testimonial with that `workSlug` exists).

### 4b.2 Zone 1 (`/gallery`, `/testimonials`)

**`z1.gallery.hero`** H1 `Gallery` · intro `Photos and videos from the celebrations we plan, organised by service.` Title `Gallery`. Description `Photos and videos from the milestone wedding ceremonies and weddings planned by Iraivi Events in Mayiladuthurai and Thirukadaiyur.` **`z1.gallery.nav`** sticky navigation with two anchors, `Milestone Weddings` and `Weddings`, and under them the service pills of the group being read (scroll-spy). **`z1.gallery.group-milestone`** group heading `Milestone Weddings (60th, 70th, 80th)` with the link `Open in Milestone Weddings` (Zone 2's Gallery), then Zone 2's services exactly as that zone's own page shows them (same component, same data; the group has `data-zone="milestone"`). **`z1.gallery.group-weddings`** group heading `Weddings` with the link `Open in Weddings`, then Zone 3's services the same way (`data-zone="weddings"`, rose gold). Anchors: `#milestone-weddings`, `#weddings`, `#<service-id>-<zone>`. A group with nothing to show says `Our Milestone Weddings gallery is being added. Call or WhatsApp us to see photos and videos.` (**`z1.gallery.empty-milestone`**) or `Our Weddings gallery is being added. Call or WhatsApp us to see photos and videos.` (**`z1.gallery.empty-weddings`**).

**`z1.testimonials.hero`** H1 `Testimonials` · intro `Words from the families we have celebrated with.` Title `Testimonials`. **`z1.testimonials.filter`** event type and service. **`z1.testimonials.list`** one split card each. **`z1.testimonials.empty`** the empty state.

### 4b.3 Zone 2 (`/60th-wedding-thirukadaiyur/gallery`, `.../testimonials`)

**`z2.gallery.hero`** H1 `Gallery` · intro `Photos and videos from the 60th, 70th and 80th wedding ceremonies we have arranged.` Title `Ceremony Photos and Videos, Thirukadaiyur`. Description `Photos and videos from the 60th, 70th and 80th wedding ceremonies arranged by Iraivi Events at Thirukadaiyur.` Two large buttons at the top, `Basic` and `Premium` (no sticky bar), switch between the two sets; each shows only its own photos, grouped by category (Hall and Decoration, Pooja and Rituals, Procession and Temple, Stay and Rooms, Music and Family Portraits) as carousels. **`z2.gallery.service`** one section per category. The home page `See the difference in our gallery` buttons open `?level=basic` and `?level=premium`.

Services (`src/content/gallery/services.ts`): `Hall and Decoration` · `Pooja and Rituals` · `Procession and Temple` · `Stay and Rooms` · `Dining` · `Music and Family Portraits`. The 35 Basic and Premium photos that exist in the project are listed in these services with their live-site captions and a `Basic` or `Premium` chip (they stay at their existing image paths; the Our Works tabs are unchanged). `Dining` has no picture files yet, so it stays hidden until some are added.

**`z2.testimonials.hero`** H1 `Testimonials` · intro `Words from the families whose ceremonies we have arranged.` Title `Family Testimonials, 60th, 70th & 80th Ceremonies`. **`z2.testimonials.filter`** · **`z2.testimonials.list`** · **`z2.testimonials.empty`**. The four real testimonials (migrated word for word from the home page) are the first cards.

### 4b.4 Zone 3 (`/weddings/gallery`, `.../testimonials`)

**`z3.gallery.hero`** H1 `Gallery` · intro `Photos and videos from the weddings, engagements and receptions we have planned.` Title `Wedding Photos and Videos`. Description `Photos and videos from the weddings, engagements and receptions planned by Iraivi Events in Mayiladuthurai and Thirukadaiyur.` **`z3.gallery.nav`** · **`z3.gallery.service`** (carousels framed as arches in rose gold) · **`z3.gallery.empty`**, like Zone 2.

Services: `Venue and Hall` · `Decoration and Stage` · `Catering` · `Photography and Videography` · `Guest Welcome and Stay` · `On-the-day Coordination`. There are no photos or videos yet `[OWNER]`, so the page shows the empty state until some are added.

**`z3.testimonials.hero`** H1 `Testimonials` · intro `Words from the families whose weddings we have planned.` Title `Wedding Testimonials`. **`z3.testimonials.filter`** · **`z3.testimonials.list`** · **`z3.testimonials.empty`**.

---

## 5. Owner checklist (generate as `docs/owner-checklist.md`)

1. Confirm every `[CONFIRM]` item above.
2. Supply: Basic and Premium inclusions and pricing, real case studies, blog posts, more testimonials, wedding photos, team photos and names, one consistent Instagram handle.
3. Confirm the spelling of ceremony names with your priest.
4. Confirm that the email `hello@iraivievents.in` exists.
5. Review the Privacy Policy before launch.
