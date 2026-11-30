# Before / after comparison

![Startseite auf einem 390-px-Bildschirm](assets/screenshots/vergleich-mobil.png)

*Left: the current site at 390 px. Right: the new site at the same width. No
zoom, no scrolling sideways.*

Measured on 29 November 2026. "Before" values come from the public site
([`research/`](../research/)), "after" values from this repository served
locally with `python3 -m http.server` and audited with Lighthouse 12 and
`scripts/check.mjs`.

---

## 1. The numbers

| Metric | Before | After | Change |
| --- | ---: | ---: | --- |
| Pages with indexable content | **1** (and it has no text) | **17** | +16 |
| Words on the start page (HTML) | **0** | ~600 | – |
| Unique page titles | 2 | 17 | +15 |
| Meta descriptions | 0 | 16 | +16 |
| `<h1>` elements | 0 | 17 (one per page) | +17 |
| Structured data blocks | 0 | 10 core pages with a linked graph (`LegalService`, `WebSite`, `Person`, `Service`, `FAQPage`); breadcrumbs on the rest | +10 |
| Answer-first blocks | 0 | 5 (40–45 words each) | +5 |
| FAQ Q&As | 0 | 15 (3 per practice page; target 6–8) | +15 |
| AI crawler policy | none | documented in `robots.txt` | – |
| Intake attribution | none | optional source field incl. AI assistant | – |
| Internal links to practice areas | 0 | 33 | +33 |
| First-load weight (start page) | ~198 KB (311 KB incl. favicon) | **187 KB** | −6 % / −40 %, with 600 words of content instead of 0 |
| Requests | 13, one of them a 404 (`CSScriptLib.js`) | 10, all 200 | – |
| JavaScript | ~14 KB GoLive runtime, dead | **2.9 KB**, all progressive | −79 % |
| CSS | 0 (inline `<font>`) | 25.8 KB, one file | – |
| Favicon | **113 KB** | 0.7 KB SVG + 4 KB PNG | −96 % |
| Third-party requests | 0 | **0** | equal |
| Cookies | 0 | **0** | equal |
| Lighthouse Performance (mobile) | not measurable (`NO_FCP`) | **100** | – |
| Lighthouse Performance (desktop, sub-page) | 100 | **100** | equal |
| Lighthouse Accessibility | **63** (imprint) | **100** | +37 |
| Lighthouse Best Practices | 86 | **100** | +14 |
| Lighthouse SEO | **82** | **100** | +18 |
| LCP (mobile, throttled) | – | 1.8 s | – |
| CLS | – | **0** | – |
| TBT | – | **0 ms** | – |
| Usable at 390 px width | **no** (fixed 590 px table, clipped) | **yes** (no horizontal overflow) | – |
| HTTPS enforced | 302, TLS 1.0/1.1 accepted | 301, TLS 1.2/1.3 only (target config) | – |
| Security headers | none | CSP, HSTS, nosniff, referrer, permissions | – |
| Legacy URLs redirected | 0 (all 404) | 12+ mapped 301s | +12 |

Lighthouse is a proxy, not proof. The qualitative differences below matter more
than the scores.

---

## 2. By dimension

### 2.1 Structure and findability

| | Before | After |
| --- | --- | --- |
| Architecture | Frameset: `kopf.html` + `buttonsd.html` + content frame | Flat, semantic documents, one URL per topic |
| Start page for a crawler | 772 bytes of frame markup, empty `<noframes>` | Full page: positioning, 5 practice areas, team, 2 locations, CTA |
| Depth | 3 clicks, no context | 2 clicks from home to any practice area |
| Titles | "Rechtsanwaltskanzlei Hagen-Kollegen" on 5 of 6 pages | Unique, intent-driven, ≤ 70 chars |
| Descriptions | none | unique, 120–160 chars |
| Canonicals | none | absolute, self-referencing |
| Sitemap / robots | 404 / 404 | present and validated by CI |
| Structured data | none | linked `LegalService`/`WebSite`/`Person`/`Service`/`FAQPage` graph with stable `@id`s |
| Answer-first content | none | 40–45 word "Kurz gesagt" block on every practice page |
| FAQ markup | none | 15 visible Q&As marked up as `FAQPage` |
| AI crawler policy | none | search/answer crawlers allowed; training documented and reviewed yearly |
| Local entity data | inconsistent NAP, no GBP linkage | NAP on site; GBP and `sameAs` remain firm-dependent |
| Legacy URLs | 404 | 301 map, path-preserving for `hagen-ra.de` |
| Duplicate hosts | `test.` public, 302s | `test.` removed from DNS, 301 to apex |

### 2.2 Mobile and usability

| | Before | After |
| --- | --- | --- |
| Viewport | none → browser renders at 980 px | `width=device-width, initial-scale=1` |
| Layout | fixed 590/611 px tables | CSS grid, fluid from 320 px |
| Body text | 12 px Arial | 17 px Source Sans 3, fluid scale, 66ch measure |
| Navigation | 3 image buttons in a 164 px frame | Sticky header, 4 text links + phone + CTA |
| Phone | plain text | `tel:` link in header, footer, every card |
| Contact | `mailto:` behind an image | Contact page with form, hours, two offices, directions |
| Conversion path | none | CTA in header, hero, every practice page, CTA band |
| Printing | sidebar + clipped content | dedicated print stylesheet |
| Deep links | open an orphaned frame | full page with navigation |

### 2.3 Accessibility

| | Before | After |
| --- | --- | --- |
| `lang` | missing | `lang="de"` |
| Landmarks | none | `header`, `nav`, `main`, `footer` |
| Headings | `<font size="5"><b>` only | one `h1`, sequential `h2`/`h3` |
| Brand as text | name only inside a JPEG | text lockup + `aria-label` |
| Images | missing alt on logo, arrows, decorative backgrounds | alt on content images, empty alt + `aria-hidden` for decoration |
| Keyboard | frames break tab order and focus | skip link, visible focus, logical order |
| Contrast | passes (red on white) | passes at 4.5:1+, checked in the token table |
| Motion | hover script | `prefers-reduced-motion` respected |
| Font size | 12 px | 17 px minimum, 200 % zoom tested |
| Lighthouse a11y | 63 | 100 |

### 2.4 Performance and delivery

| | Before | After |
| --- | --- | --- |
| HTML | 0.8–7.8 KB, but no content | 8–14 KB with content |
| Images | JPEG/GIF, 55 px portraits used at 55 px, 492 px at 55 px | WebP, correct dimensions, lazy below the fold |
| Fonts | system Arial (fast, but no identity) | 2 self-hosted variable fonts, 61 KB total, preloaded |
| Compression | none | `mod_deflate` in target config |
| Caching | `ETag` only | `Cache-Control: max-age=31536000, immutable` for assets |
| Protocol | HTTP/1.1 | HTTP/2 (target config) |
| Favicon | 113 KB | 0.7 KB SVG |

### 2.5 Legal and compliance

| | Before | After |
| --- | --- | --- |
| Imprint | no legal form, no representatives, invalid VAT ID, BRAGO (repealed 2004), dead BRAK link, no insurance, no § 18 MStV, Günzburg missing | § 5 DDG + § 18 MStV + DL-InfoV structure; RVG instead of BRAGO; working links; 5 tracked placeholders for firm-only facts; CI blocks release while they exist |
| Privacy | one sentence | Art. 13 GDPR: controller, hosting/logs, contact, form, recipients, retention, rights, complaint authority, TLS |
| Advertising | protected-title confusion ("Rechtsanwältin für Strafrecht", "Fachanwalt für Baurecht und Architektenrecht") | "Tätigkeitsschwerpunkt Strafrecht"; correct statutory title "Bau- und Architektenrecht" |
| Dispute resolution | absent | § 36 VSBG statement; no obsolete ODR link |
| Accessibility statement | none | present |
| Cookies / consent | none (correct) | none (still correct), documented |
| Data minimisation | date of birth published | removed |

### 2.6 Operations

| | Before | After |
| --- | --- | --- |
| Build | none, hand-edited GoLive output | none, hand-editable HTML |
| Dependencies | Adobe GoLive runtime (dead) | zero at runtime; three dev tools in CI |
| Checks | none | HTML validation, content/SEO/a11y/link checks, JSON-LD and answer-block checks, Lighthouse budget |
| Search visibility | none | entity graph, crawler policy, intake attribution and a measurement plan (prompt panel, logs, GSC/Bing) |
| Change cost | high (frames + tables + fonts) | low (one CSS file, copy blocks) |
| Rollback | unknown | keep previous `DocumentRoot`, one directive |

---

## 3. What the new site deliberately does *not* change

* **The brand.** Same red, same wordmark rhythm, same Minster motif — now as a
  system instead of three JPEGs.
* **The fee model and the way the firm works.** No invented pricing, no
  invented USPs, no stock photography.
* **The domain and the mail setup.** `hagen-kollegen.de` stays canonical;
  mailboxes are untouched.
* **The number of lawyers.** Three profiles, no invented team members.

---

## 4. Remaining gaps after this delivery

These are known, documented and owned:

| Gap | Impact | Owner | Where |
| --- | --- | --- | --- |
| 5 legal placeholders (legal form, representatives, VAT ID, insurance, § 18 MStV) | Site cannot go live | Firm | `legal-checklist.md` |
| Hosting placeholders (hoster name, log retention) | Privacy policy incomplete | Firm + hoster | `legal-checklist.md` |
| Portraits are 55–492 px | Team page looks soft on retina | Firm | Roadmap phase 7 |
| No English version | Lost international enquiries | Firm decision | Roadmap phase 9 |
| No analytics | No conversion data | Optional, privacy-first only | Roadmap phase 9 |
| No online booking | More phone calls | Deliberate (BFSG) | `02-concept.md` §13 |
| `baurecht-ulm.de` still 404 | Dead inbound links, possible CMS cost | Firm decision | `05-hosting-and-deployment.md` §5.1 |

---

## 5. How to reproduce the numbers

```bash
npm install
node scripts/check.mjs          # 17 pages, 0 errors; warnings listed in 08-qa.md
npx html-validate "site/**/*.html"
npx lhci autorun                # budget assertions on 3 templates
```

The "before" numbers can be reproduced from the archived snapshot with any
static server plus Lighthouse; the start page will still fail with `NO_FCP`.
