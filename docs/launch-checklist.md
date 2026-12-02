# Launch checklist

Work through this list before pointing iraivievents.in at the new site. Items marked **owner** need a
decision or an account the developer does not have.

## 1. Environment (`.env` on the server, see `.env.example`)

- [ ] `NEXT_PUBLIC_SITE_URL=https://iraivievents.in` (no trailing slash)
- [ ] `SITE_INDEXABLE=true`. While it is `false`, every page is `noindex` and `robots.txt` blocks
      everything. Both this and `NEXT_PUBLIC_SITE_URL` are baked in at **build time**, so set them before
      `npm run build`.
- [ ] `NEXT_PUBLIC_GTM_ID` (Google Tag Manager container)
- [ ] `NEXT_PUBLIC_GSC_VERIFICATION` (Search Console HTML-tag token)
- [ ] SMTP: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE`
      (the server refuses to start in production without host, user and password)
- [ ] `ENQUIRY_TO_EMAIL` (where enquiries arrive) and `ENQUIRY_FROM_EMAIL` (allowed by your SMTP account)
- [ ] `LOG_LEVEL=info`

## 2. Analytics and tracking

- [ ] In Google Tag Manager, add the GA4 configuration tag and the Microsoft Clarity tag
      (GA4 and Clarity are loaded **inside GTM**; leave `DIRECT_GA4` and `DIRECT_CLARITY` off in
      `src/config/features.ts` to avoid double counting)
- [ ] Publish the GTM container and check the tags fire on the live site (GTM preview mode)
- [ ] Confirm nothing loads when no consent or no IDs are set (the site loads no tracking in development)

## 3. Enquiries

- [ ] Send a test enquiry from each zone (`/contactus`, `/60th-wedding-thirukadaiyur/contactus`,
      `/weddings/contactus`) and confirm each reaches `ENQUIRY_TO_EMAIL`, with the extra fields
      (guest count; venue and services for weddings)
- [ ] Check the email is not landing in spam; set up SPF/DKIM for the sending domain if it is
- [ ] Check `logs/` contains outcomes only and no phone numbers, names or messages
- [ ] Remember the rate limit (5 submissions per 10 minutes per IP) when testing

## 4. Content decisions (**owner**)

- [ ] **Privacy Policy** (`src/content/main/privacy.ts`): review the text for accuracy
- [ ] **Hours**: they are hidden in Zones 2 and 3 and shown in Zone 1 (`src/config/contact.ts`). Decide the
      real hours, then update or remove them
- [ ] **Email address**: the site shows `atozthirukkadaiyur@gmail.com`. Make sure that mailbox exists, or change
      `email` in `src/config/contact.ts`
- [ ] **Instagram handle**: pick one handle for the whole brand and update `social` in
      `src/config/contact.ts`
- [ ] **Zone 3 copy**: the service descriptions and "Why families choose us" points are written as plausible
      commitments. Check each is true to how the business works
- [ ] **Zone 2 claims**: confirm "15+ Years", "250+ Ceremonies", "100% Satisfaction" and "Google 4.8 ★" are
      accurate, or switch them off (`SHOW_TRUST_STATS`, `SHOW_GOOGLE_RATING` in `src/config/milestone.ts`)
- [ ] **Pricing**: `on-request` in both zones. Switch Zone 2 to `"from"` only if the figure is confirmed
- [ ] **Package inclusions** (`src/content/milestone/packages.ts`): fill them in when confirmed
- [ ] Nine Zone 2 gallery photos listed in the content are missing on the old site (see README); add them if
      you have the originals

## 5. Real content instead of samples

- [ ] Add real case studies in `src/content/case-studies/` (`isSample: false`, `consentGiven: true` only with
      the family's permission) and register them in `index.ts`
- [ ] When enough real case studies exist, set `SHOW_SAMPLE_CONTENT: false` in `src/config/features.ts`
      (the Zone 1 and Zone 3 sample entries then disappear; an empty Zone 3 Our Works page turns `noindex`)
- [ ] Add real photos: files in `public/images/` and paths in `src/content/media.ts` (Zone 1 hero and about,
      Zone 3 hero, about and stage images); Zone 3 gallery in `src/content/weddings/gallery.ts`
- [ ] Add real testimonials only with permission: `src/content/main/home.ts` (Zone 1),
      `src/content/weddings/testimonials.ts` (Zone 3). Zone 2 testimonials already exist
- [ ] Add team members if wanted (`src/content/main/about.ts`, `src/content/weddings/about.ts`)
- [ ] Leave `ENABLE_REVIEW_SCHEMA` off unless there is a good reason (Google does not show stars for a
      business's own testimonials)

## 6. Deploy to Hostinger

- [ ] Create a Node.js application (Node 22.9 or newer)
- [ ] Upload the code (or pull from git), set the environment variables in the panel, then run
      `npm ci` and `npm run build` on the server (this uses `output: "standalone"` and copies the static
      files into `.next/standalone`). The build needs internet access to download the Google fonts
- [ ] Start command: `npm start` (runs `node --env-file-if-exists=.env .next/standalone/server.js` from the
      project root, so `logs/` is created there). The port comes from the `PORT` variable
- [ ] Visit every zone home, a blog post, a case study and `/privacy-policy`
- [ ] Check `https://iraivievents.in/robots.txt` shows `Allow: /` and a `Sitemap:` line
- [ ] Check `https://iraivievents.in/sitemap.xml` lists the three zones' real routes and no 404s
- [ ] Check page source: `<meta name="robots" content="index, follow">`, canonical URLs use
      `https://iraivievents.in`
- [ ] Confirm HTTPS works and `http://` and `www.` redirect to the one canonical address

## 7. Search Console and redirects

- [ ] Verify the property in Google Search Console (the GSC meta tag is already in the site)
- [ ] Submit `https://iraivievents.in/sitemap.xml`
- [ ] **Redirects from old URLs**: list the URLs of the old site that had traffic (for example the old
      single-page milestone site) and 301-redirect each to its closest new page (for example the old home to
      `/60th-wedding-thirukadaiyur`). Hostinger's redirect settings or a server rule can do this. Test each
      redirect after launch
- [ ] Add the Google Business Profile link to the new site if one exists, and keep the name, address and
      phone identical to the site (`src/config/contact.ts`)

## 8. After launch

- [ ] Run Lighthouse (mobile) on the home pages and the contact pages and compare with
      `docs/performance.md`
- [ ] Watch `logs/error.*.log` for `enquiry.failed` in the first week
- [ ] Re-check Search Console coverage after a few days for excluded or erroring pages
