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
