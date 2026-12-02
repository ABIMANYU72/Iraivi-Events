# Owner checklist

Everything here needs a decision or a fact from the business owner before launch. Items come from the `[CONFIRM]` and `[OWNER]` tags in `docs/Content.md`; the section IDs match that file and the `data-section` markers in the site.

**How to use it.** Tick each item once it is checked. If a claim is not true, change the copy in `src/content/<zone>/` (the file is named in each row) or tell the developer. Nothing on this list has been invented; the wording is already on the site and is waiting for your confirmation.

## 1. Facts to confirm (`[CONFIRM]`)

### Zone 1: main site (`/`)

- [ ] **`z1.about.journey`: how Iraivi Events grew** (`src/content/main/about.ts`). The page says: milestone ceremonies first (60th and 80th), then 70th ceremonies, then weddings, because families who trusted you for their parents' ceremonies asked you to plan their own weddings. Is this the right order, and is it true?
- [ ] **`z1.about.promise`: four promises** (`src/content/main/about.ts`).
  - We will answer your calls and messages.
  - We will tell you what is included before you commit.
  - We will plan around your customs and your priest.
  - We will be with you on the day.
- [ ] **`z1.contact.quick`: "By appointment is best. Call first."** under Visit (`src/content/main/contact.ts`). Is this how you want visitors to come to the office?
- [ ] **`q-visit`: "Can we visit your office before booking?"** The answer says yes, if they call first (`src/content/main/faqs.ts`).
- [ ] **`q-language`: "Which languages do you speak?"** The answer says Tamil and English (`src/content/main/faqs.ts`).
- [ ] **`q-small`: "Do you plan small, family-only celebrations?"** The answer says yes (`src/content/main/faqs.ts`).

### Zone 2: Milestone Weddings (`/60th-wedding-thirukadaiyur`)

- [ ] **`z2.home.ceremonies` and `z2.services.ceremonies`: the name "Bheema Ratha Shanthi"** for the 70th ceremony. Check the name and spelling with your priest (`src/content/milestone/home.ts`).
- [ ] **`z2.services.care`: "After"**. "Seeing guests off and making sure nothing is left for your family to manage." Is this something you do (`src/content/milestone/services.ts`)?
- [ ] **`q-elders-first`: "Will the couple being honoured be comfortable?"** The answer says seating, rest and timing are planned with them and senior guests in mind (`src/content/milestone/faqs.ts`).

### Zone 3: Weddings (`/weddings`)

- [ ] **`z3.about.family`: "From our parents' ceremonies to your wedding"**. The text says families who trusted you with their parents' celebration often ask you to plan the next one (`src/content/weddings/about.ts`).
- [ ] **`q-venue-help`: "Can you help us find a venue?"** The answer says you will suggest options from the guest count, area and budget (`src/content/weddings/faqs.ts`).

## 2. Content only you can supply (`[OWNER]`)

These sections are built and hide themselves until you give them content.

| Section                                           | What to supply                                         | Where it goes                                                                                                             |
| ------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `z1.about.team`                                   | Photo, name, role and one line for each team member    | `team.members` in `src/content/main/about.ts`                                                                             |
| `z3.about.team`                                   | Same, for the Weddings team                            | `team.members` in `src/content/weddings/about.ts`                                                                         |
| `z2.works.stories`                                | Real ceremony stories (with the family's consent)      | Add a case study with `zone: "milestone"` in `src/content/case-studies/`                                                  |
| `z3.works.gallery`                                | Wedding photos                                         | `weddingsGallery` in `src/content/weddings/gallery.ts`                                                                    |
| `z1.home.testimonials`, `z3.home.testimonials`    | Testimonials the family has agreed to publish          | `home.testimonials.items` in `src/content/main/home.ts`; `weddingsTestimonials` in `src/content/weddings/testimonials.ts` |
| `z1.home.works`, `z1.works.grid`, `z3.works.grid` | Real case studies to replace the three marked "Sample" | `src/content/case-studies/` (copy a sample, set `isSample: false`)                                                        |

## 3. Other things the owner needs to provide

- [ ] Basic and Premium inclusions and pricing (`inclusions` in `src/content/milestone/packages.ts`; the pricing switch is in `src/config/milestone.ts`). Until then the site says the cost is shared when you talk.
- [ ] Real case studies, blog posts, more testimonials, wedding photos, and team photos and names.
- [ ] One consistent Instagram handle. The footer and contact pages show social links from `social` in `src/config/contact.ts`.
- [ ] Confirm the spelling of the ceremony names with your priest: Shashtiabdapoorthi, Bheema Ratha Shanthi, Sathabhishekam.
- [ ] Confirm that the email `atozthirukkadaiyur@gmail.com` exists and is read.
- [ ] Review the Privacy Policy (`src/content/main/privacy.ts`) before launch.

## 4. Claims already public on the live site (check they are still true)

These are the only numbers allowed on the site. They are shown in Zone 2 behind switches in `src/config/milestone.ts`.

- [ ] 15+ years, 250+ ceremonies, 100% satisfaction (`SHOW_TRUST_STATS`).
- [ ] Google rating 4.8 (`SHOW_GOOGLE_RATING`).
- [ ] 50 or 100 guests as the arrangement options.

## 5. Wording decisions to look over

Where `docs/Content.md` and the build packs disagreed, `docs/Content.md` was followed. Please have a quick read of these:

- **Blog end-of-post line** is now the same in every zone: "Ready to plan? Call +91 99628 40408 or send an enquiry." It replaces the longer line each zone used before.
- **Thank-you message** replaces the form after a successful send, and is the same in every zone.
- **Similar questions on the FAQ pages.** Content.md adds new questions that overlap older ones: Zone 2 `q-stay` and `q-stay-meals`, `q-elders-first` and `q-elders`; Zone 3 `q-full-or-part` and `q-full-or-partial`, `q-venue-help` and `q-venue`. Both versions are on the site. You may want to remove one of each pair.
- **"What we stand for" heading** on the Zone 2 About page is reused from Zones 1 and 3, because Content.md gives that section no heading.

## 6. Gallery, Testimonials and videos

- **Photos.** The Gallery is organised by service. For each service you want to show (see `src/content/gallery/services.ts`:
  Zone 2 has Hall and Decoration, Pooja and Rituals, Procession and Temple, Stay and Rooms, Dining, Music and Family
  Portraits; Zone 3 has Venue and Hall, Decoration and Stage, Catering, Photography and Videography, Guest Welcome and Stay,
  On-the-day Coordination), send photos (jpg, png or webp, under 4 MB each and not wider than 4000px) and, if you want
  captions, a line of text for each photo. You can rename, reorder, add or remove services in that file. No photos are in the
  Zone 3 gallery yet.
- **Family consent.** Before any photo, video, name or quote goes live, you need the family's agreement. Keep that
  record. The site only shows an item when it is marked `consentGiven: true`; leave it `false` until you have the
  agreement in writing or in a message you can show.
- **Videos.** Upload to YouTube as Unlisted or Public and turn on "Allow embedding" in YouTube Studio. Send the link and a
  title. A vertical video (Shorts link) shows in a tall frame. Decide whether to supply your own cover picture or let the
  site save YouTube's picture once (`npm run media:covers`).
- **Testimonials.** Real words from real families only, with their name as they want it shown, the town (optional),
  the celebration, and, if they agree, a photo or a video. Longer stories are optional. Tell us which project (case
  study) a testimonial belongs to, if any.
- **Check the migrated items.** The four Zone 2 testimonials and the 35 Zone 2 photos (15 Basic, 20 Premium) moved to
  the new model: the photos are listed in the Zone 2 services by their live-site captions. Captions exist for 19 Basic and 25
  Premium pictures but the files for the other 9 were never downloaded, among them every Dining picture, so the Dining
  section stays hidden until you send Dining photos (or tell us they should go in another service).
- **Zone 3 gallery and testimonials** show a friendly empty message until you add content. Zone 1's Gallery shows Zone 2's
  and Zone 3's galleries as two groups, so there is nothing separate to send for it.
