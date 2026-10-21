# Iraivi Events: Design and Motion Prompt (all three zones)

**Purpose.** The first build works but looks plain. This file tells Claude Code how to redesign every page and section so the site feels modern, rich and distinct, with graphics and animation, while keeping the existing architecture, content rules, tokens and performance goals.

**Companion file:** `docs/Content.md` holds all copy and the section IDs (for example `z2.home.hero`). Use those IDs for component names, `data-section` attributes and CSS module names. Do not change the copy; change how it is presented. If a section in this file has no matching copy, build it from `Content.md` only.

Save this file as `docs/design-prompt.md` and `Content.md` as `docs/Content.md`.

---

## 0. How to use

**Whole redesign in order (recommended, run each phase as its own session to save usage):**

```
Read docs/design-prompt.md and docs/Content.md completely, plus Section 2 (Engineering Standards) of docs/zone1-build-pack.md. Execute ONLY Phase <N> of the design prompt. Do not change routes, config, env or the copy in Content.md. Use only token colours. Respect prefers-reduced-motion. After the phase: run typecheck, lint, tests and build; check that phase's acceptance list; record Lighthouse mobile scores in docs/performance.md; make a Conventional Commit; stop and summarise. Update README (Design system section) if you add components.
```

If `Content.md` copy is not yet in `src/content`, do **Phase 0** first.

---

## 1. Design direction

**One brand, three moods.** Same ivory, sandal and maroon base from the tokens. Each zone feels different through its graphics, shapes and motion.

| Zone                                        | Mood                          | Shape language                                             | Signature graphic                                                                     | Motion feel                                        |
| ------------------------------------------- | ----------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Z1 Main `/`                                 | Refined, editorial, welcoming | Soft rounded rectangles, thin gold rules, large serif type | A drifting lotus-and-kolam line illustration                                          | Calm, slow, elegant                                |
| Z2 Milestone `/60th-wedding-thirukkadaiyur` | Devotional, warm, glowing     | Temple arches, scalloped borders, circles like diyas       | Gopuram skyline silhouette, diya glow, falling marigold petals, bell and kolam motifs | Gentle, reverent, light-based (glows, soft floats) |
| Z3 Weddings `/weddings`                     | Festive, fresh, modern        | Arch frames, leaf sprigs, pill shapes, diagonal cuts       | Rose-gold sprigs, arch windows, teal confetti-lite dots, a garland line               | Lively but tidy (springy reveals, parallax)        |

**Principles**

1. Every section has its own layout. No two consecutive sections on a page may share a layout or animation.
2. Content first. Graphics support copy; they never cover it or lower contrast below WCAG AA.
3. No photos exist for Z1 and Z3, so **illustration is the hero**. Build original SVG illustrations (not stock) that work as the visual layer. Z2 uses the real photos from the live site plus illustration.
4. Premium but light. Total JS added by design must stay small; animation uses CSS and the `motion` library only where needed.
5. Devotional respect. Do not animate religious imagery in a playful way (no bouncing deities, no spinning ritual items). Use slow glows, fades and drifts.

---

## 2. Tech and constraints

- Stay on Next.js App Router, CSS Modules, tokens in `tokens.css` and `theme.ts`. **No Tailwind.** No hex values in components.
- **Allowed new dependencies:** `motion` (Framer Motion v11+ `motion/react`) for scroll reveals, springs, layout and number counters; `embla-carousel-react` (+ `embla-carousel-autoplay`) for carousels; `lucide-react` already present. Nothing else heavy: no GSAP, Three.js, Lottie, or video backgrounds.
- Prefer **CSS** for: hover effects, marquee, floating loops, glows, gradients, `@keyframes`, `animation-timeline: view()` / `scroll()` (progressive enhancement; provide a non-animated fallback).
- Use `motion` only in small client components (`Reveal`, `Counter`, `Parallax`, `Tilt`, `Stagger`). Pages stay server components.
- **All illustration as inline SVG React components** coloured via `currentColor` and CSS variables, in `src/components/graphics/`. Optimise paths; each file under about 6 KB.
- **Reduced motion:** under `prefers-reduced-motion: reduce`, disable parallax, loops, marquees and springs; show content immediately; keep only opacity fades under 150 ms.
- **Performance budget:** Lighthouse mobile ≥ 90 on every page; CLS < 0.05; LCP element is the hero text or the hero image with `priority`; animate only `transform` and `opacity`; never animate layout properties; pause off-screen loops with `IntersectionObserver`; no more than 3 simultaneous looping animations in view.
- **Mobile first.** Every animation has a simpler mobile version. Disable parallax and tilt on touch devices. Tap targets ≥ 44px.
- **Accessibility:** decorative graphics `aria-hidden="true"`; no information conveyed by motion only; focus rings stay visible; carousels pause on hover/focus and have buttons; marquee content is also available as a static list for screen readers.
- Never block interaction while animating. No scroll-jacking.

---

## 3. Motion system

Define in `src/config/motion.ts` and `src/styles/motion.css`.

**Tokens**

```
--ease-out: cubic-bezier(0.22, 1, 0.36, 1)
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)
--dur-fast: 150ms   --dur-base: 300ms   --dur-slow: 600ms   --dur-hero: 900ms
--stagger: 70ms     --reveal-distance: 24px
```

**Primitives (build once in `src/components/motion/`)**

| Component        | Behaviour                                                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `Reveal`         | Fade + translate-up on enter viewport once. Props: `delay`, `direction` (up/left/right/scale), `distance`.                            |
| `Stagger`        | Wraps children, reveals them in sequence using `--stagger`.                                                                           |
| `Counter`        | Counts up to a number when visible (used only for the Z2 stats, already public figures). Respects reduced motion (shows final value). |
| `Parallax`       | Moves a layer slower/faster than scroll (max 40px). Desktop only.                                                                     |
| `Tilt`           | Subtle 3D tilt on hover for cards (max 6°). Pointer devices only.                                                                     |
| `Marquee`        | CSS-only infinite horizontal scroll, pauses on hover/focus, duplicates content with `aria-hidden` copy.                               |
| `DrawPath`       | SVG stroke draw-in using `stroke-dashoffset` when visible.                                                                            |
| `GlowPulse`      | Slow opacity/blur breathing for diya and light effects.                                                                               |
| `FloatLoop`      | Slow vertical bob (6 to 10 px, 6 to 9 s) for decorative items.                                                                        |
| `ScrollProgress` | Thin gold progress bar at the top of long pages (blog posts).                                                                         |
| `SplitHeading`   | Heading reveals word by word (max 12 words; falls back to simple fade on mobile).                                                     |

---

## 4. Graphics kit (build in Phase 0)

All inline SVG, token-coloured, in `src/components/graphics/`.

**Shared**

- `LotusMark`, `LotusLine` (large line-art lotus for hero backdrops), `KolamBorder`, `KolamTile` (repeatable pattern), `OrnamentDivider`, `WaveBand` (already exists; add 3 variants: soft, scalloped, diagonal).
- `GradientMesh`: layered CSS radial gradients using tokens, for section backgrounds (no images).
- `GrainOverlay`: a tiny inline SVG noise at 3% opacity for richness.
- Icon set from `lucide-react`, wrapped in `IconBadge` (circle or arch background with a gold ring).

**Z2 (devotional)**

- `GopuramSkyline`: layered temple tower silhouette, 3 depth layers (for parallax).
- `DiyaGlow`: a diya outline with a pulsing soft glow.
- `MarigoldPetals`: 12 to 16 petal shapes drifting down slowly (CSS-only, pointer-events none, hero and one other section only).
- `TempleBell`, `LotusBloom` (opens on scroll), `KalashSimple`, `SunburstMandala` (slow rotation, 120 s, hero backdrop only, very low opacity).
- `ScallopBorder` and `ArchPortal` (arched photo frames).

**Z3 (festive)**

- `ArchFrame` (exists; add window variant with rose-gold border), `SprigDivider` (exists), `LeafSprigCorner`, `GarlandLine` (drooping flower garland across a section top), `ConfettiDots` (static scattered teal/rose dots, tiny float), `RingsInterlock` (two interlocking rings that draw in), `ChampagneGlowBlob` (soft rose-gold blurred blobs).

**Illustration scenes (no photos in Z1 and Z3)**
Create three original, simple, flat illustrations using only token colours:

1. `SceneFamilyBlessing` (Z1 hero and Z3 About): stylised silhouettes of an older couple being blessed by family, seen from behind, under a lotus arch. Respectful, no faces.
2. `SceneMandapam` (Z1 services card, Z3 hero): a decorated mandapam with hanging garlands and lamps.
3. `SceneCelebrationTable` (Z1 and Z3): a plated banana-leaf meal and lamps, top-down.
   Keep them abstract and elegant; no faces, no deity imagery, no copyrighted characters.

---

## 5. Global components (apply in every zone)

| Component                                                                 | Design                                                                                                                                                                                                                                                                                                                                                                                                                  | Animation                                                                                                                                                                                                                                |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Announcement bar** (`Content.md` 1.3)                                   | Slim maroon bar with gold text and a small lotus icon; dismissible (session only).                                                                                                                                                                                                                                                                                                                                      | Slow fade-in; text subtly shimmers once on load.                                                                                                                                                                                         |
| **Navbar**                                                                | Sticky, ivory with 90% opacity and backdrop blur; logo left, links centre (Home, About, Services, Projects, Blog, FAQs), then `Call us` and a gold-outline `Send an Enquiry` on the right (no WhatsApp, no Contact link). Zones 2 and 3 add the golden `Back to Iraivi Events` button first. The hamburger takes over below 1100px (Z1) or 1200px (Z2, Z3). Active link has a gold underline that slides between items. | Shrinks height 72 → 56px after 40px scroll; shadow fades in; underline slides (CSS).                                                                                                                                                     |
| **Mobile menu**                                                           | Full-height sheet from the right with large serif links, zone cards, then `Send an Enquiry` (primary) and `Call us` (secondary); Zones 2 and 3 end with a full-width golden `Back to Iraivi Events`.                                                                                                                                                                                                                    | Links stagger in (70 ms). Backdrop fades. Focus trap kept.                                                                                                                                                                               |
| **Buttons**                                                               | Primary: maroon with a soft inner gold highlight; secondary: gold outline; WhatsApp: green with white icon.                                                                                                                                                                                                                                                                                                             | Hover: lift 2px, shadow grows, arrow icon slides 4px; press: scale 0.98. A single slow light sweep across primary CTAs on first view.                                                                                                    |
| **Cards**                                                                 | 16 to 20px radius, thin gold border, soft shadow, subtle corner ornament.                                                                                                                                                                                                                                                                                                                                               | Hover: lift + `Tilt` (pointer only); icon rotates 6°; border gold brightens.                                                                                                                                                             |
| **Section headings**                                                      | `OrnamentHeading` with eyebrow, serif title, short gold rule.                                                                                                                                                                                                                                                                                                                                                           | Rule draws left to right; title uses `SplitHeading` on desktop.                                                                                                                                                                          |
| **Floating WhatsApp**                                                     | Round green button with a small tooltip `Chat with us`.                                                                                                                                                                                                                                                                                                                                                                 | Gentle ring pulse every 8 s (stops after 3 pulses per session).                                                                                                                                                                          |
| **Sticky call bar (mobile)**                                              | Two pill buttons, safe-area padding.                                                                                                                                                                                                                                                                                                                                                                                    | Slides up after 400px scroll; hides when the enquiry form is in view.                                                                                                                                                                    |
| **Footer**                                                                | Deep maroon with `TempleBorder`, a large faint `LotusLine` watermark, four columns.                                                                                                                                                                                                                                                                                                                                     | Watermark drifts slowly; links get a gold underline grow on hover.                                                                                                                                                                       |
| **Enquiry form**                                                          | Two-column on desktop (form + "What happens next" panel from `Content.md`), floating labels, clear focus ring, success state with a drawn gold tick.                                                                                                                                                                                                                                                                    | Fields stagger in; submit button shows progress shimmer; success state uses `DrawPath` on the tick and confetti-lite only in Z3.                                                                                                         |
| **Golden Back button** (Z2, Z3)                                           | Three-stop gold gradient (`--color-gold-light`, `--color-gold`, `--color-gold-deep`), an ivory gloss over the top half, a 1px inner highlight, a soft golden shadow, deep maroon bold text and a left-arrow icon.                                                                                                                                                                                                       | One shine on first load; on hover a diagonal streak sweeps across once and the button lifts 1px. Still under reduced motion.                                                                                                             |
| **Shared CTA banner** (`z1.shared.cta`, `z2.shared.cta`, `z3.shared.cta`) | Large rounded (28px) maroon gradient box with a thin gold border, a faint `LotusLine` watermark at 8%, gold sparkle dots, centred heading, one line and an ivory `Book a Free Enquiry Call` button with an arrow. Sits directly above the footer on every page of a zone except the Contact page.                                                                                                                       | Hover and focus: a soft gold sweep crosses the box in 900ms, border and glow brighten, a gold fill runs through the button and the arrow slides 4px. On touch the sweep plays once on scroll-in. Reduced motion: a still gold glow edge. |
| **Back to top**                                                           | Small round gold button after 800px.                                                                                                                                                                                                                                                                                                                                                                                    | Fade/slide in.                                                                                                                                                                                                                           |
| **Page transitions**                                                      | None that block navigation. Use a 200 ms opacity fade between routes.                                                                                                                                                                                                                                                                                                                                                   | CSS only.                                                                                                                                                                                                                                |
| **Image treatment**                                                       | Rounded corners, thin gold frame, soft inner shadow; arch crop in Z3, scalloped crop in Z2.                                                                                                                                                                                                                                                                                                                             | Hover zoom 1.04 inside the frame; blur-up placeholder.                                                                                                                                                                                   |

---

## 6. ZONE 1: Main site (per page, per section)

Backgrounds alternate ivory / sandal. Each row gives layout, graphics and animation. Use `Content.md` copy.

### 6.1 Home `/`

| ID                     | Layout                                                                                                                                                                       | Graphics                                                                                                                      | Animation                                                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `z1.home.hero`         | Full-viewport split: text left, `SceneFamilyBlessing` illustration right inside a large arch; chips below the subline (the hero has no buttons).                             | `GradientMesh` (maroon-tinted ivory), `LotusLine` large backdrop at 8% opacity, `KolamTile` faint corner, `TempleBorder` top. | `SplitHeading` on H1; illustration layers parallax separately (lotus slowest); chips stagger in; buttons light sweep once. |
| `z1.home.promise`      | Thin horizontal strip with four phrases separated by small lotus icons.                                                                                                      | `OrnamentDivider` above and below.                                                                                            | Phrases highlight one by one in a slow loop (3 s each); static on reduced motion.                                          |
| `z1.home.zones`        | Two oversized cards side by side (stacked on mobile), each a tall arch with its own mini-scene (mandapam for Weddings, diya + lotus for Milestone), bullets under the title. | `SceneMandapam`, `DiyaGlow`; card gets a gold arched border.                                                                  | Cards rise in with stagger; on hover the arch scene shifts 8px and the border glows; arrow slides.                         |
| `z1.home.approach`     | Editorial two-column: big serif quote-style paragraph left, three stacked side notes right with large gold numerals.                                                         | `WaveBand` (soft) above; a thin vertical gold line connecting the notes.                                                      | Vertical line draws as you scroll (`scroll()` timeline); notes reveal in order.                                            |
| `z1.home.process`      | Horizontal three-step timeline with large numerals on a curved dotted path.                                                                                                  | `DrawPath` curved connector, small lotus markers.                                                                             | Path draws on view; markers pop with a tiny spring; step text fades up.                                                    |
| `z1.home.why`          | Sandal background, 2×2 grid of icon cards with arch-shaped `IconBadge`.                                                                                                      | `KolamTile` pattern behind at 6% opacity.                                                                                     | `Stagger`; icon badge rotates slightly on hover.                                                                           |
| `z1.home.cares`        | Six-item icon grid in a bento layout (one wide card, one tall card, four small).                                                                                             | Gold line icons, corner ornaments.                                                                                            | Cards flip-reveal from below with stagger; `Tilt` on hover.                                                                |
| `z1.home.works`        | Horizontal `embla` carousel of case-study cards with large rounded images/illustrations; arrows and dots.                                                                    | Illustration fallbacks per card using the three scenes; `Sample` badge as a ribbon.                                           | Snap-scroll; active card scales to 1.02; autoplay pauses on hover/focus.                                                   |
| `z1.home.testimonials` | Large single-quote slider with a big quote mark, name and family. Hidden when empty.                                                                                         | Giant `“` ornament at 10% opacity.                                                                                            | Cross-fade between quotes every 6 s; pause on hover; arrows.                                                               |
| `z1.home.faq`          | Two columns: heading and link left, accordion right.                                                                                                                         | Faint question-mark lotus.                                                                                                    | Accordion height animates smoothly; plus icon rotates 45°.                                                                 |

### 6.2 Services `/services`

| ID                    | Layout                                                                                                               | Graphics                                                | Animation                                                          |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------ |
| `z1.services.hero`    | Short centred hero with H1, intro, and two small anchor chips jumping to each card.                                  | `GradientMesh`, `LotusLine` behind.                     | Heading `SplitHeading`; chips fade in.                             |
| `z1.services.cards`   | Two very large horizontal feature cards stacked; each is image-illustration left, content right (alternating sides). | Per-card mini-scene; bullet list uses gold check icons. | Each card slides in from its own side; bullets tick in one by one. |
| `z1.services.compare` | Split decision panel with a central divider and a small "VS" lotus; two short answers.                               | Lotus divider.                                          | Divider grows from the centre; sides fade in left and right.       |
| `z1.services.process` | Reuse `ProcessSteps` but as a vertical stepper with a progress line on the left.                                     | `DrawPath` vertical line.                               | Line fills with scroll; step cards slide in.                       |

### 6.3 Our Works `/ourworks`

| ID                                  | Layout                                                                                                                      | Graphics                                                    | Animation                                                                   |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------- |
| `z1.works.hero`                     | Left-aligned H1 with a filter pill bar below.                                                                               | Wave band bottom.                                           | Pill bar has a sliding "active" highlight (layout animation).               |
| `z1.works.grid`                     | Masonry-style grid of case-study cards with varied heights and rounded illustration headers.                                | Scene illustration or ornamental fallback; `Sample` ribbon. | Filtering reflows with a smooth layout animation; cards fade/scale in.      |
| `z1.works.detail` (case-study page) | Large header illustration, summary sidebar sticky on desktop (event type, guests, venue), body sections with side numerals. | Sticky sidebar with gold rule; `ScrollProgress` bar.        | Sections reveal as you scroll; sidebar item highlights the section in view. |
| `z1.works.process-note`             | Slim quote band, serif italic.                                                                                              | `OrnamentDivider`.                                          | Fade.                                                                       |
| `z1.works.empty`                    | Centred friendly card with the lotus and two contact buttons.                                                               | `LotusBloom`.                                               | Lotus opens slowly.                                                         |

### 6.4 About `/aboutus`

| ID                 | Layout                                                                                                                | Graphics                                             | Animation                                                                |
| ------------------ | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------ |
| `z1.about.hero`    | Big serif H1 centred over a layered illustration strip.                                                               | `SceneFamilyBlessing` wide crop with 3 depth layers. | Layers parallax at different speeds.                                     |
| `z1.about.story`   | Two-column: drop-cap first paragraph left; a framed arch illustration right with a floating gold circle.              | `ArchFrame`, floating `LotusMark`.                   | Text lines fade up; circle floats (`FloatLoop`).                         |
| `z1.about.journey` | Vertical timeline with three nodes along a gold line, cards alternate left/right.                                     | `DrawPath` line, lotus nodes.                        | Line draws with scroll; nodes bloom; cards slide from alternating sides. |
| `z1.about.values`  | Four tall cards in a row with large outlined numerals; one hover state expands the card to show the sentence.         | Numerals 01 to 04 in outline text.                   | `Stagger`; hover expands smoothly.                                       |
| `z1.about.promise` | Dark maroon panel, four lines as a checklist with gold ticks.                                                         | `GrainOverlay`.                                      | Ticks draw one after another on view.                                    |
| `z1.about.team`    | Hidden when empty; when filled, circular photo cards with hover reveal of the role.                                   | Gold ring frames.                                    | Photos scale 1.05 on hover.                                              |
| `z1.about.area`    | Wide band with a stylised abstract map outline of Tamil Nadu (decorative) and a pin on Mayiladuthurai/Thirukkadaiyur. | `PinGlow` pulse.                                     | Pin pulses slowly (3 pulses, then stops).                                |

### 6.5 Contact `/contactus`

| ID                 | Layout                                                                                           | Graphics                                | Animation                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------ | --------------------------------------- | ----------------------------------------------------------- |
| `z1.contact.hero`  | Compact hero with a bold phone number as a large tap target.                                     | `LotusLine`.                            | Number digits fade in.                                      |
| `z1.contact.quick` | Five icon cards in a row (scroll-snap on mobile), Call and WhatsApp emphasised with larger size. | Icon badges.                            | Hover: icon bounces once; Call card gets a soft pulse once. |
| `z1.contact.form`  | Two-column: form left, "What happens next" vertical stepper right.                               | Stepper line with three nodes.          | Stepper fills as the user completes fields (progress hint). |
| `z1.contact.map`   | Map placeholder card with a styled illustrated map and the `Load map` button.                    | Decorative road lines in token colours. | Button pulses subtly; map fades in on load.                 |

### 6.6 Blog and FAQs

| ID                 | Layout                                                                                                            | Graphics                              | Animation                                                       |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------- | --------------------------------------------------------------- |
| `z1.blog.hero`     | Left H1, right small illustration of a notebook with a lotus.                                                     | Small scene.                          | Fade.                                                           |
| `z1.blog.featured` | Large horizontal feature card for the newest post with tag, title, description, read time.                        | Gradient header.                      | Hover: image zooms slightly, arrow slides.                      |
| `z1.blog.list`     | 2-column card grid with tag pills.                                                                                | Corner ornament.                      | `Stagger` on view.                                              |
| Post page          | Narrow reading column, large lead line, sticky table of contents on desktop, end-of-post CTA band, related posts. | `ScrollProgress`; pull-quote styling. | TOC highlights current heading; progress bar fills.             |
| `z1.faqs.groups`   | Sticky category list on the left (desktop), accordions right, deep-link highlight.                                | Category icons.                       | Smooth accordion; the targeted FAQ flashes a gold outline once. |

---

## 7. ZONE 2: Milestone Weddings (per page, per section)

Devotional and glowing. Use real photos from `public/images/milestone/`. Ceremony imagery moves slowly. Never animate religious objects playfully.

### 7.1 Home

| ID                     | Layout                                                                                                                                                                                         | Graphics                                                                                                                                     | Animation                                                                                                                                                 |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `z2.home.hero`         | Full-viewport: the real `cover.webp` photo as the backdrop in an arched window on the right (desktop) or full-bleed with a maroon overlay (mobile); text left; rating badge and chips below.   | `GopuramSkyline` (3 layers) along the bottom, `SunburstMandala` behind the arch at 6% opacity, `MarigoldPetals` falling, `TempleBorder` top. | H1 fades up word by word; photo has a slow 1.00 → 1.06 zoom (20 s); skyline layers parallax; petals drift; `DiyaGlow` flickers softly beside the buttons. |
| `z2.home.trust`        | Ivory band: left image `trust.webp` in a scalloped frame, right text with three large stats.                                                                                                   | `ScallopBorder`, subtle `KolamTile`.                                                                                                         | `Counter` counts 15+, 250+, 100% when visible; image reveals with a curtain wipe.                                                                         |
| `z2.home.ceremonies`   | Three tall arch cards in a row (carousel on mobile) with the ceremony names in large serif and a small ornament at the top of each arch.                                                       | `ArchPortal` shapes, `LotusBloom` icon per card with differing petal counts.                                                                 | Cards rise in staggered; lotus blooms on view; hover raises a warm gold glow behind the card.                                                             |
| `z2.home.moments`      | Two rows of photo-chips scrolling in opposite directions (a "ribbon" of real gallery photos with captions overlaid on a gradient).                                                             | Real photos at 160px tall, rounded, gold frame.                                                                                              | `Marquee` rows (40 s and 55 s, opposite directions), pause on hover/focus; static grid on reduced motion.                                                 |
| `z2.home.process`      | Three large step cards connected by a dashed gold line with a small **diya** that "travels" along it as you scroll; step photos `step1..3`.                                                    | `DrawPath` connector, `DiyaGlow` marker.                                                                                                     | Diya moves along the line with scroll progress; each step lights up when reached.                                                                         |
| `z2.home.arrangements` | `PackageSelector` as a card with three segmented toggles; a result panel to the right showing the selection like a ticket.                                                                     | Ticket-style panel with scalloped edge.                                                                                                      | Selected segment slides a gold pill (layout animation); summary text cross-fades; panel gets a brief glow.                                                |
| `z2.home.compare`      | Two columns (Basic, Premium) as tall cards; Premium card has a subtle gold border and a small "Seen in our gallery" ribbon. Captions as chips; each column shows 3 real thumbnails at the top. | Gold chips, tiny photo thumbnails.                                                                                                           | Chips stagger in; hover on a chip highlights the matching thumbnail.                                                                                      |
| `z2.home.gallery`      | Bento photo grid of `gal1..5` (one large, four small) with caption on hover.                                                                                                                   | Gold frame, corner ornaments.                                                                                                                | Images zoom 1.04 on hover; grid reveals with a stagger; `View More Photos` button links to gallery.                                                       |
| `z2.home.testimonials` | Large quote cards with the family photo in a circle (`test1..4`), carousel with big quote mark; sandal background.                                                                             | Giant gold quote mark, `KolamTile` background.                                                                                               | Slide transition; photo ring rotates its gold dashed border slowly (CSS).                                                                                 |
| `z2.home.about`        | Left `about.webp` in a tall arch with a floating gold lotus badge; right text with three subheadings as a tabbed set (Approach, Commitment, Experience).                                       | `ArchPortal`, `LotusMark` badge.                                                                                                             | Tabs cross-fade; badge floats (`FloatLoop`).                                                                                                              |
| `z2.home.why`          | Three overlapping circular medallions with icons and text below, on a sandal band with `WaveBand` (scalloped) above.                                                                           | Medallion rings in gold, `SunburstMandala` partially visible behind.                                                                         | Medallions scale in; mandala rotates very slowly.                                                                                                         |
| `z2.home.distance`     | Wide split: left text with three mini steps, right an abstract route line from a far city icon to Thirukkadaiyur temple-silhouette icon with a WhatsApp phone icon in the middle.              | `DrawPath` route, `GopuramSkyline` mini.                                                                                                     | Route draws on view; dot travels along it; button pulses once.                                                                                            |
| `z2.home.faq`          | Heading left with a bell icon; accordion right.                                                                                                                                                | `TempleBell` outline.                                                                                                                        | Bell sways 3 times on first view, then still.                                                                                                             |

### 7.2 Services

| ID                                    | Layout                                                                                                                                                                          | Graphics                                                     | Animation                                                                                                 |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `z2.services.hero`                    | Short hero with H1 over the skyline silhouette and three anchor chips (60th, 70th, 80th).                                                                                       | `GopuramSkyline` (single layer), kolam corners.              | Skyline rises 20px as the page loads; chips fade in.                                                      |
| `z2.services.ceremonies`              | Three alternating full-width blocks (text/arch image swapped each time). Each block has a large faded numeral (60, 70, 80) behind the title. Use gallery photos in arch frames. | Large outline numerals, `ArchPortal`, lotus bullets.         | Numeral slides in from the side; image curtain-wipes; bullets tick in; `Plan this ceremony` button glows. |
| `z2.services.care`                    | Three columns Before / On the day / After on a long horizontal timeline with a diya at each point.                                                                              | `DrawPath` line, three `DiyaGlow`.                           | Line draws; diyas light up in sequence.                                                                   |
| `z2.services.stay`                    | Photo mosaic of the real room, washroom and dining photos with chips overlay.                                                                                                   | Gold-framed mosaic.                                          | Mosaic tiles reveal in a ripple from the centre.                                                          |
| `z2.services.options`                 | Same `PackageSelector` as Home but wider.                                                                                                                                       | Same.                                                        | Same.                                                                                                     |
| `z2.services.gallery-cards`           | Two big photo-led cards (Basic, Premium) with a hover reveal of captions.                                                                                                       | Photo collages (3 thumbnails stacked with slight rotations). | Collage thumbnails fan out on hover.                                                                      |
| `z2.services.process` / `faq` / `cta` | Reuse Home patterns but with different backgrounds (sandal, ivory, maroon).                                                                                                     | As Home.                                                     | As Home, with the diya progress marker.                                                                   |

### 7.3 Our Works

| ID                  | Layout                                                                       | Graphics                    | Animation                                                                                                                               |
| ------------------- | ---------------------------------------------------------------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `z2.works.hero`     | H1 `Our Gallery` with a tab switch directly under it.                        | Skyline single layer.       | Tab pill slides between Basic and Premium.                                                                                              |
| `z2.works.tabs`     | Masonry grid of photos with captions below (19 or 25); sticky tab bar.       | Gold frames, number badges. | Switching tab cross-fades the grid and re-staggers items; first row eager, rest lazy; lightbox with swipe, keyboard arrows and caption. |
| Lightbox            | Full-screen dark overlay, large image, caption, prev/next, counter `3 / 25`. | Gold close icon.            | Image scales from its grid position (shared layout transition); swipe on touch.                                                         |
| `z2.works.families` | Quote cards in a staggered two-row layout with circle photos.                | Quote marks.                | Cards float in with slight rotation that settles.                                                                                       |
| `z2.works.stories`  | Hidden when empty.                                                           | —                           | —                                                                                                                                       |

### 7.4 About and Contact

| ID                                            | Layout                                                                                                          | Graphics                           | Animation                                                      |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------- | -------------------------------------------------------------- |
| `z2.about.hero`                               | Hero with `about.webp` in a wide arched crop under the H1.                                                      | `ArchPortal`, kolam borders.       | Image reveals upward through the arch.                         |
| `z2.about.story`                              | Three stacked cards (Approach, Commitment, Experience) in a sticky "stacking cards" effect on desktop.          | Gold edge numerals 1, 2, 3.        | Cards stack as you scroll (CSS sticky). Static list on mobile. |
| `z2.about.ceremonies`                         | Three round medallions linking to the service anchors.                                                          | Medallions with numerals 60/70/80. | Medallions rotate a gold ring slowly on hover.                 |
| `z2.about.values`                             | Four-icon row with long hairline dividers.                                                                      | Icon badges.                       | Stagger.                                                       |
| `z2.about.why` / `stats` / `backlink` / `cta` | `why` as in Home; `stats` as a slim maroon band; `backlink` as a soft sandal card with an arrow; `cta` as Home. | As Home.                           | As Home.                                                       |
| `z2.contact.hero`                             | Compact hero with phone number large.                                                                           | Diya.                              | Glow.                                                          |
| `z2.contact.cards`                            | Four cards, WhatsApp and Call emphasised.                                                                       | Icon badges.                       | Hover bounce.                                                  |
| `z2.contact.form` / `next`                    | Form with `What happens next` stepper (three nodes, diya at the end).                                           | Dotted path.                       | Stepper fills as the form is completed.                        |
| `z2.contact.map`                              | Styled map placeholder with `Load map`.                                                                         | Decorative lines.                  | Fade on load.                                                  |

### 7.5 Blog and FAQs

Same page patterns as Z1 §6.6, restyled: headers use the skyline strip, lead lines use gold drop-caps, post-end CTA uses the diya, FAQ category chips use temple-bell and lotus icons. Keep reading column ≤ 720px.

---

## 8. ZONE 3: Weddings (per page, per section)

Festive, fresh and modern. No photos yet: arch-framed illustrations, rose-gold sprigs, teal accents. Use one teal contrast band per page.

### 8.1 Home

| ID                       | Layout                                                                                                                                                                | Graphics                                                                                                           | Animation                                                                                            |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `z3.home.hero`           | Split: left text; right a tall `ArchFrame` window containing `SceneMandapam`, with two smaller floating rounded frames overlapping (ring illustration, flower sprig). | `ChampagneGlowBlob` behind, `LeafSprigCorner`, `ConfettiDots`, `SprigDivider` under the eyebrow.                   | H1 slides up word by word; frames parallax at different speeds; dots drift; buttons spring on hover. |
| `z3.home.stages`         | Three overlapping cards that fan like a hand of cards; centre card (Wedding) is largest. On mobile a swipeable stack.                                                 | Rose-gold borders, icon per stage (`RingsInterlock` for Engagement, mandap for Wedding, glass/lamp for Reception). | Cards fan out on view; hover straightens and raises the card; `Plan this` button springs.            |
| `z3.home.styles`         | Three pill-shaped panels (Traditional, Contemporary, A blend) with a sliding highlight on hover; a decorative slider-like track beneath.                              | `SprigDivider`, small icons.                                                                                       | Hovering a pill smoothly shifts the highlight; text swaps with a fade.                               |
| `z3.home.services`       | Bento grid: six cards in alternating sizes, each with a rose-gold line icon in an arch badge.                                                                         | `IconBadge` arches.                                                                                                | Cards reveal in a diagonal wave; icons draw their strokes on view.                                   |
| `z3.home.modes`          | Horizontal three-card row with a diagonal cut background in teal and ivory text (the page's teal contrast band).                                                      | Diagonal teal band, white sprig outlines.                                                                          | Cards slide in alternately up/down; hover adds rose-gold underline.                                  |
| `z3.home.process`        | Four numbered teal circles on a winding line (zig-zag on mobile), steps text beneath.                                                                                 | `DrawPath`, `RingsInterlock` at the end.                                                                           | Line draws with scroll; circles pop in sequence with a small bounce.                                 |
| `z3.home.planning-notes` | Two-column "checklist card" on sandal: items with hand-drawn style ticks, like a wedding planner notebook page.                                                       | Ruled-notebook lines, stitched edge, rose-gold pin.                                                                | Ticks draw in sequence on view.                                                                      |
| `z3.home.why`            | Four cards in a 2×2 grid with large serif numerals and arch image placeholders.                                                                                       | `LeafSprigCorner` in each card.                                                                                    | Stagger; cards tilt slightly on hover.                                                               |
| `z3.home.works`          | Carousel of arch-framed case cards. Hidden if empty.                                                                                                                  | Arch frames, `Sample` ribbon.                                                                                      | Snap carousel with scale on the active card.                                                         |
| `z3.home.faq`            | Accordion with a sprig icon; questions in serif.                                                                                                                      | Sprig.                                                                                                             | Smooth open; icon rotates.                                                                           |
| `z3.home.other`          | Slim horizontal banner linking to Milestone Weddings with a small temple-silhouette icon.                                                                             | Small gopuram icon.                                                                                                | Arrow slides on hover.                                                                               |

### 8.2 Services

| ID                            | Layout                                                                                                                                                     | Graphics                                      | Animation                                                         |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ----------------------------------------------------------------- |
| `z3.services.hero`            | Centred H1 beneath a `GarlandLine` that spans the width.                                                                                                   | `GarlandLine`, sprigs.                        | Garland drops in and settles; H1 fades.                           |
| `z3.services.modes`           | Three tall cards with "Good for" tags as pills; middle card (Selected services) slightly raised.                                                           | Pill tags, arch icons.                        | Card flip-in; hover raises and brightens the rose-gold border.    |
| `z3.services.stages`          | Three alternating full-width sections (Engagement, Wedding, Reception), each with an `ArchFrame` illustration, a big stage name and the arrangement chips. | `RingsInterlock`, mandap, lamp illustrations. | Illustrations parallax; chips pop in; `Plan this` button springs. |
| `z3.services.customs`         | Quiet sandal band with a centred quote.                                                                                                                    | `SprigDivider`.                               | Fade.                                                             |
| `z3.services.guests`          | Five chips along a horizontal "journey" line (Welcome → Rooms → Directions → Meals → Farewell) with small icons.                                           | Dotted route.                                 | A dot travels along the route as you scroll.                      |
| `z3.services.process` / `cta` | As Home.                                                                                                                                                   | As Home.                                      | As Home.                                                          |

### 8.3 Our Works

| ID                           | Layout                                                                         | Graphics                                    | Animation                                     |
| ---------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------- | --------------------------------------------- |
| `z3.works.hero`              | H1 with a pill-style filter, arch illustration right.                          | Arch frame with `SceneCelebrationTable`.    | Filter pill slides.                           |
| `z3.works.grid`              | Staggered two-column grid of arch cards.                                       | Arch illustration headers, `Sample` ribbon. | Layout animation on filter; cards fade/scale. |
| `z3.works.expect`            | Four large numerals (1 to 4, not stats) with short lines in a horizontal band. | Rose-gold outline numerals.                 | Numerals draw their outline then fill.        |
| `z3.works.gallery` / `empty` | Hidden or friendly empty card with a sprig.                                    | Sprig.                                      | Fade.                                         |

### 8.4 About and Contact

| ID                                                    | Layout                                                                                                                            | Graphics               | Animation                                      |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ---------------------------------------------- |
| `z3.about.hero`                                       | Hero with `SceneFamilyBlessing` inside an arch and the H1 overlapping the arch edge.                                              | Rose-gold sprigs.      | Arch draws, scene fades in.                    |
| `z3.about.story`                                      | Two paragraphs as large serif text with a drop cap, a sprig-wrapped pull-quote.                                                   | `SprigDivider`.        | Lines fade up.                                 |
| `z3.about.values`                                     | Four pill cards in a 2×2 grid with a rotating rose-gold ring around each icon on hover.                                           | Icon rings.            | Stagger; ring rotates on hover.                |
| `z3.about.family`                                     | Teal band, ivory text, with a thin connection line between two small icons (an older couple and a younger couple).                | Teal band, line icons. | Line draws on view, icons fade in at each end. |
| `z3.about.team` / `area` / `other` / `cta`            | As Z1 patterns, restyled with arches and sprigs.                                                                                  | —                      | —                                              |
| `z3.contact.hero` / `cards` / `form` / `next` / `map` | As Z1 contact patterns, restyled: form has teal accent chips and an arch illustration; "What happens next" as three teal circles. | Arch, sprigs.          | Teal circles fill as the form is completed.    |

### 8.5 Blog and FAQs

Same patterns as Z1 §6.6, restyled: header uses the garland, lead lines use rose-gold drop caps, TOC has teal active marker, FAQ chips use sprig icons.

---

## 9. Phases

**Phase 0: Foundations**
Build tokens additions (motion tokens, shadows, radii), `motion.css`, motion primitives (Section 3), graphics kit (Section 4) with a hidden `/design-lab` route (noindex, dev only) that renders every graphic and primitive for review. Install `motion` and `embla-carousel-react`. Move all `Content.md` copy into `src/content` if not already there.
Acceptance: [ ] `/design-lab` renders all items; [ ] all graphics use tokens only; [ ] reduced motion verified; [ ] bundle size increase reported.

**Phase 1: Global components** (Section 5)
Acceptance: [ ] announcement bar, navbar, mobile menu, buttons, cards, headings, floating buttons, footer, form restyled in all three zones; [ ] no layout shift on navbar shrink; [ ] keyboard and screen reader checks pass.

**Phase 2: Zone 1 pages** (Section 6). **Phase 3: Zone 2 pages** (Section 7). **Phase 4: Zone 3 pages** (Section 8).
Acceptance for each: [ ] every section ID in the table exists as a component or `data-section` marker; [ ] no two consecutive sections share a layout or animation; [ ] mobile 360px has no horizontal scroll; [ ] Lighthouse mobile ≥ 90; [ ] CLS < 0.05; [ ] `prefers-reduced-motion` shows full content with no loops.

**Phase 5: Polish and QA**
Cross-zone consistency pass, remove unused CSS/JS, verify print and 200% zoom, run Playwright smoke tests for navigation and form, update README (Design system section: tokens, motion, graphics, how to add a section), `docs/performance.md`, `CHANGELOG.md`.
Acceptance: [ ] all tests pass; [ ] documented Lighthouse scores for each page; [ ] README current.

---

## 10. Do and do not

**Do:** keep text readable over any graphic, test contrast on gradients, keep decorative layers behind content, reuse components across zones with props, keep animations short, and make every animation optional.

**Do not:** add stock photos or copyrighted artwork; show faces in generated illustrations; animate religious items playfully; use autoplaying sound or video; hide content behind animation; use more than two fonts; hardcode hex colours; change copy; add new pages or routes.
