# Analysis of the current website

**Object:** <https://hagen-kollegen.de/> — HAGEN-KOLLEGEN Rechtsanwälte, Ulm / Günzburg
**Analysis date:** 29 November 2026
**Basis:** public snapshot in [`research/current-site/`](../research/current-site/), retrieval evidence in [`research/RETRIEVAL.md`](../research/RETRIEVAL.md)

---

## 1. Executive summary

The firm's website is a **frameset built in Adobe GoLive around 2001–2003** and
last structurally touched in **2018**. The only content update since then is a
one-sentence "Datenschutz" page added in March 2024.

The result is not "an old-fashioned website" — it is a website that fails at the
three things a law firm's site has to do:

1. **Be found.** The start page contains **zero words of indexable text**. Google
   receives 772 bytes of `<frameset>` markup and an empty `<noframes>` block.
   Individual frame documents are indexed — a search for the firm returns
   `sophiahagen.html` with the typo "Sopia Hagen" in the title — but they carry
   no navigation, no meta description and no context. There are no service
   pages, no `<h1>`, no sitemap, no structured data, so nothing can rank for the
   terms that produce mandates. Twenty years of accumulated links were thrown
   away when the site moved from `.htm` to `.html` without redirects. A second
   domain, `baurecht-ulm.de`, is currently broken (see 3.4).
2. **Be usable.** There is no viewport meta tag, the layout is a fixed 590 px
   table with a 164 px sidebar, and body text is 12 px. On a phone the content
   is clipped (see screenshot) — around two thirds of visitors cannot read it
   without pinch-zooming and horizontal scrolling. There is no contact form, no
   opening hours, no directions, no "how do I become a client" path.
3. **Be compliant.** The imprint lacks the legal form and the persons
   authorised to represent the firm, quotes an invalid VAT ID, cites the
   **BRAGO, repealed in 2004**, links to a **404** at the Federal Bar
   Association and omits the Günzburg office entirely. The privacy policy is
   **one sentence** and does not satisfy Art. 13 GDPR. One lawyer is presented
   as "Rechtsanwältin für Strafrecht", which collides with the protected title
   "Fachanwältin für Strafrecht", and the homepage miscites a "Fachanwalt für
   Baurecht und Architektenrecht" (the statutory title is "Fachanwalt für
   **Bau- und** Architektenrecht").

Add the operational picture: TLS 1.0/1.1 still enabled, no HSTS, no DMARC, a
public `test.` subdomain mirroring production, HTTP/1.1 only, no compression,
no cache headers, and a **113 KB favicon**. The site is not merely dated — it is
a liability with a phone number.

**Verdict:** a re-skin is not enough. The correct move is a clean rebuild on a
modern, static, framework-free foundation, with the legal texts rewritten, the
content architecture rebuilt around practice areas, and the hosting/TLS/mail
setup fixed. That is what this repository contains.

---

## 2. Scope, method, limitations

**In scope:** everything a visitor, a search engine or a competitor can see:
HTML, CSS, JS, images, response headers, DNS, TLS certificates, mail
authentication records, HTTP behaviour on legacy URLs, rendered output on
desktop and mobile.

**Out of scope (not observable):** server configuration, backups, patch level
of the host, contract with the hoster, analytics, internal workflows, the
firm's actual titles, insurance and register data.

**Consequence for the offer:** the legal texts in the new site are drafted with
explicit `[PRÜFEN]` markers wherever a fact can only be confirmed by the firm
(see [`legal-checklist.md`](legal-checklist.md)). Nothing is invented.

Method details, raw data and tool versions: [`research/RETRIEVAL.md`](../research/RETRIEVAL.md).

---

## 3. What is there today

### 3.1 Page inventory

Six real pages, three of which are lawyer profiles:

```
/                         frameset: header frame + nav frame + content frame
├── kopf.html             logo banner (a JPEG, 1600 × 93)
├── buttonsd.html         navigation: Impressum | Datenschutz | E-Mail
├── startd.html           "Herzlich Willkommen auf unserer Homepage" + 3 lawyers
├── hagen-d.html          Dr. Othmar Hagen
├── schneider-d.html      Peter Schneider
├── sophiahagen.html      Sophia Hagen
├── impress-d.html        Impressum
└── datenschutz-d.html    Datenschutz (one sentence)
```

No practice-area pages, no firm page, no contact page, no directions, no fees,
no opening hours, no news, no English version. Everything a prospective client
needs to decide "can these people help me, and how do I reach them" is missing.

### 3.2 How it is built

| Layer | Reality |
| --- | --- |
| Markup | No doctype (quirks mode), XHTML-less `<html>`, ISO-8859-1 with `&auml;` entities |
| Layout | Nested `<table>` with `cool`, `gridx`, `gridy` attributes (GoLive), `<spacer type="block">` (Netscape 4) |
| Typography | `<font size="2" face="Arial,...">` inline on every text node, 12 px |
| Navigation | Three GIF buttons with `onMouseOver` image swaps, opened via `<csobj>` and frame `target`s |
| Scripts | ~150 lines of Adobe GoLive `CSAction`/`CSIShow` runtime, plus an import of `CSScriptLib.js` **which returns 404** |
| Encoding | Latin-1; the new content pipeline must be UTF-8 |
| Styling | None. Background images, `bgcolor`, `link` attributes on `<body>` |

This is not "simple HTML". It is generated code from a WYSIWYG editor that
disappeared in 2008, held together by JavaScript that no longer loads.

### 3.3 Hosting and infrastructure

| Item | Finding |
| --- | --- |
| Server | `lighttpd/1.4.73`, HTTP/1.1 only, reverse DNS `gatet49.wagner-net.com` |
| Network | AS3320 Deutsche Telekom AG, Leipzig |
| DNS | INWX (`ns.inwx.de`, `ns2.inwx.de`, `ns3.inwx.eu`) |
| Mail | `mail.wagner-net.com`, SPF present, **no DMARC, no DKIM found** |
| TLS | Let's Encrypt, SANs include `hagen-ra.de` **and `test.hagen-kollegen.de`** |
| TLS versions | 1.0, 1.1, 1.2, 1.3 all accepted |
| Redirects | `http→https`, `www→apex`, `hagen-ra.de→hagen-kollegen.de` are all **302**, not 301 |
| `test.` subdomain | Publicly reachable, serves an identical copy |
| Compression | None (`Content-Encoding` absent) |
| Caching | No `Cache-Control`; only `ETag`/`Last-Modified` |
| Security headers | None (no HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`) |

Interpretation: the site is on a shared hosting "gate" of a regional provider,
managed via INWX DNS. That is workable — lighttpd serves static files very
well — but the configuration is at defaults from a decade ago. Details and the
concrete target configuration are in
[`05-hosting-and-deployment.md`](05-hosting-and-deployment.md).

### 3.4 Second domain: baurecht-ulm.de

During the search-engine review a second domain of the same firm surfaced:

| Item | Finding |
| --- | --- |
| DNS | `www.baurecht-ulm.de` → `134.119.247.123` (ISPConfig/ispgateway, nginx) |
| HTTP | **`404 Not Found`** for the root (14 bytes) |
| HTTPS | **self-signed certificate** `CN=webslave.ispgateway.de`, valid 2023–2050 — i.e. a server default, not a real certificate |
| Apex | `baurecht-ulm.de` 301 → `http://www.baurecht-ulm.de/` → 404 |
| Last known state | Archived 2026-08-08: a CMS site by **ReNoStar GmbH**, titled "Rechtsanwalt Ulm Rechtsberatung Günzburg 0731-67080" |
| Content | Same practice description, same BRAGO reference, same dead BRAK link, same missing legal form and insurance |
| **VAT ID** | **`DE 147 045 349`** — a valid German format. The main site states `DE 88018/50708`, which is **not** a valid VAT ID. |
| Günzburg | `89308 Günzburg`, phone `08221 30006`, fax `08221 21652` — different from the main site, which lists `89312` and the Ulm number |
| Stock imagery | The archived imprint credits Shutterstock and Adobe Stock — licence terms need checking |

Consequences:

* Anyone who follows an old link, a directory entry or a Google Business Profile
  link to `baurecht-ulm.de` hits a **404 or a browser certificate warning**.
* The firm may still be paying for the ReNoStar CMS while the site is offline.
* Two sites with different VAT IDs and different Günzburg phone numbers is the
  opposite of the NAP consistency local search requires.
* The valid VAT ID on the *other* site proves that the value on the main site is
  wrong — not merely outdated.

**Recommendation:** retire the second domain with a 301 to
`https://hagen-kollegen.de/rechtsgebiete/baurecht.html` (path-preserving), cancel
the CMS if it is still billed, and keep the domain registration for one year so
old links and printed material still resolve.

---

## 4. Findings

Severity: **Critical** = must be fixed before anything else / legal or
existential risk · **High** = directly costs enquiries or creates liability ·
**Medium** = measurable loss of quality · **Low** = polish.

Effort: **S** < 1 day · **M** 1–3 days · **L** > 3 days (at agency scale).

### 4.1 Architecture and code quality

| ID | Finding | Severity | Effort |
| --- | --- | --- | --- |
| ARCH-01 | Frameset architecture: the URL never changes, deep links open orphaned sub-pages without navigation, printing and bookmarking break, and the address bar is meaningless. | Critical | L |
| ARCH-02 | Start page contains no text content; `<noframes>` is empty, so non-frame clients and crawlers see nothing. | Critical | M |
| ARCH-03 | Invalid markup: 3 `<frameset>` opened, 2 closed; stray `</a>` in `startd.html`; no doctype → quirks mode rendering. | High | S |
| ARCH-04 | `CSScriptLib.js` is imported but returns **404** on every page load; the GoLive runtime is dead code. | Medium | S |
| ARCH-05 | Latin-1 encoding with HTML entities; blocks modern tooling, search, copy-paste and any non-Latin name. | Medium | S |
| ARCH-06 | Presentation in markup: `<font>`, `bgcolor`, `link`, `background`, layout tables, spacer GIFs. No separation of content and design, so every change is a manual HTML edit. | High | L |
| ARCH-07 | No templating or includes: the header, sidebar and footer are duplicated in every file and already inconsistent (e.g. Günzburg only in the sidebar). | High | M |
| ARCH-08 | No build, lint or validation step; nothing prevents broken links or invalid HTML from shipping. | Medium | S |
| ARCH-09 | Legacy URLs (`/hagen-d.htm`, `/index.htm`, …) return **404** — no redirect map from the 2001–2018 structure. | High | S |

### 4.2 Performance and delivery

| ID | Finding | Severity | Effort |
| --- | --- | --- | --- |
| PERF-01 | No gzip/brotli compression. `Content-Encoding` is absent for HTML, CSS and JS. | Medium | S |
| PERF-02 | No `Cache-Control`; repeat visitors revalidate everything. | Medium | S |
| PERF-03 | HTTP/1.1 only; no HTTP/2 multiplexing, no ALPN negotiation to h2. | Medium | S |
| PERF-04 | `favicon.ico` is **113 KB** — 34 % of the entire site weight for a 16 px icon. | High | S |
| PERF-05 | `sophiahagen.jpg` is 492 × 492 px / 66 KB, displayed at 55 × 55 px. `turm.jpg` is 1600 × 800 / 39 KB as a page background. `Kopf.jpg` is 1600 × 93 / 33 KB, fixed width, no `srcset`. | High | S |
| PERF-06 | Images are JPEG/GIF only — no WebP/AVIF, no responsive variants, no `loading="lazy"` below the fold. | Medium | M |
| PERF-07 | Total page weight is low only because there is almost no content. Lighthouse scores 100 on a sub-page — a false positive, not an achievement. | – | – |
| PERF-08 | The start page cannot be measured at all: Lighthouse aborts with `NO_FCP — the page did not paint any content`. | High | L |

### 4.3 Mobile and user experience

| ID | Finding | Severity | Effort |
| --- | --- | --- | --- |
| UX-01 | No `<meta name="viewport">`. Mobile browsers render at ~980 px and scale down; the fixed 590/611 px tables overflow. On a 390 px screen the headline and lawyer names are cut off mid-word. | Critical | M |
| UX-02 | Body text is 12 px Arial — below every readability guideline and a Lighthouse failure (`font-size`). | High | S |
| UX-03 | Phone numbers are plain text, not `tel:` links; e-mail is a `mailto:` hidden behind an image button. On mobile that is 3 extra taps to call. | High | S |
| UX-04 | No contact form, no appointment request, no "Mandat anfragen" CTA anywhere. | High | M |
| UX-05 | Navigation hides the most important pages: only "Impressum", "Datenschutz", "E-Mail" are in the sidebar. The three lawyer pages are reachable only through small portrait thumbnails on the start page. | High | M |
| UX-06 | No opening hours, no directions, no map, no parking/transport information, no information on the first meeting. | High | M |
| UX-07 | No practice-area pages — a visitor with a construction-law problem cannot see that the firm handles construction law without opening a partner's CV. | High | L |
| UX-08 | "Herzlich Willkommen auf unserer Homepage" — a welcome text addressed to nobody, taking the most valuable space on the page. | Medium | S |
| UX-09 | Inconsistent naming across pages ("Rechtsanwaltskanzlei Hagen-Kollegen", "Rechtsanwälte Hagen-Kollegen", "HAGEN-KOLLEGEN"), and the browser tab for Sophia Hagen reads "Sopia Hagen". | Medium | S |
| UX-10 | No search, no breadcrumbs, no "back" affordance outside the frameset; opening Impressum in a new tab yields a page with no navigation. | Medium | M |
| UX-11 | No dark mode, no print stylesheet — printing a profile produces the sidebar and clipped content. | Low | S |

### 4.4 Accessibility

Lighthouse: **Accessibility 63/100** on the Imprint page, 89 on the start page.
With frames and no text in the entry document, screen-reader experience is worse
than the score suggests.

| ID | Finding | Severity | Effort |
| --- | --- | --- | --- |
| A11Y-01 | No `lang` attribute on `<html>` → screen readers pronounce German with the wrong voice and no dictionary. | Critical | S |
| A11Y-02 | The firm name exists **only inside a JPEG** (`Kopf.jpg`, no `alt`). The page has no textual brand, no `<h1>`, and no headings at all — only `<font size="5"><b>`. | Critical | M |
| A11Y-03 | Layout tables without `<th>`, no landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), no skip link. | High | M |
| A11Y-04 | Missing/meaningless `alt` text: arrow GIFs in the Imprint have none (`link-name` failure), decorative images are not marked as decorative. | High | S |
| A11Y-05 | 12 px text (see UX-02); no `prefers-reduced-motion` handling for the hover script; focus styles are browser defaults and get lost in the frames. | High | S |
| A11Y-06 | Frames: keyboard users tab through one frame, then the next, with no context; browser zoom > 150 % breaks the layout. | High | L |
| A11Y-07 | No accessibility statement, no contact channel for barrier reports. (BFSG likely not applicable — see 4.6 — but accessibility is still the right default and reduces UWG risk.) | Low | S |

### 4.5 SEO and findability

| ID | Finding | Severity | Effort |
| --- | --- | --- | --- |
| SEO-01 | Start page has **no indexable text**. Nothing ranks for "Rechtsanwalt Ulm", "Baurecht Ulm", "Fachanwalt Verwaltungsrecht Ulm". | Critical | L |
| SEO-02 | No `<meta name="description">` on any page. | High | S |
| SEO-03 | Identical `<title>` on all pages except the lawyer profiles; no page-specific titles. | High | S |
| SEO-04 | `<meta name="keywords">` still present (ignored by all engines since ~2009); it signals neglect and exposes a keyword-stuffed list. | Low | S |
| SEO-05 | No `<h1>`/heading hierarchy anywhere. | High | M |
| SEO-06 | No `rel="canonical"`; frame URLs are individually indexable → duplicate content. | High | S |
| SEO-07 | No `robots.txt`, no `sitemap.xml`. | High | S |
| SEO-08 | No structured data (`LegalService`, `Attorney`, `Person`, `PostalAddress`, `BreadcrumbList`). | High | M |
| SEO-09 | No Open Graph / Twitter cards → links shared on LinkedIn or WhatsApp show no title, no image. | Medium | S |
| SEO-10 | No local SEO foundation: inconsistent NAP (Günzburg only in the sidebar, not in the imprint), no map embed/link, no opening hours, no Google Business Profile linkage. | High | M |
| SEO-11 | No internal linking between lawyers ↔ practice areas; no breadcrumbs. | High | M |
| SEO-12 | Custom 404 page is an English XHTML document with no navigation or search — every dead link is a dead end. | Medium | S |
| SEO-13 | `test.hagen-kollegen.de` serves an identical public copy; `hagen-ra.de` redirects with 302. Both dilute the canonical host. | High | S |
| SEO-14 | No `hreflang`/language versions, although two lawyers list English and French and the site was trilingual until 2018. | Medium | L |
| SEO-15 | **`baurecht-ulm.de` is broken**: 404 on the root, self-signed certificate on HTTPS. Any inbound link lands on an error page. | Critical | S |
| SEO-16 | The two domains state **different VAT IDs** and **different Günzburg phone numbers** — conflicting NAP data and a credibility problem. | High | S |

### 4.6 Legal and compliance (Germany)

> This is a technical/editorial assessment, not legal advice. Every item marked
> `[PRÜFEN]` must be confirmed by the firm — see
> [`legal-checklist.md`](legal-checklist.md).

| ID | Finding | Severity | Effort |
| --- | --- | --- | --- |
| LEGAL-01 | **Impressum incomplete under § 5 DDG**: no legal form ("GbR", "PartG mbB", …), no named persons authorised to represent the firm. For a law firm this is the classic abmahnfähig defect. | Critical | S |
| LEGAL-02 | **"Ust.-ID-Nr.: DE 88018/50708" is not a valid German VAT ID.** The format is `DE` + 9 digits; this is a tax-number format with a slash. Either the label or the number is wrong. | Critical | S |
| LEGAL-03 | Imprint cites the **BRAGO**, repealed on 1 July 2004 and replaced by the RVG. The legal notice has therefore not been reviewed for ~20 years. | Critical | S |
| LEGAL-04 | The only external link in the imprint (`brak.de/seiten/06.php`) returns **404**. The mandatory reference to the professional rules leads nowhere. | High | S |
| LEGAL-05 | **No information on professional liability insurance** (insurer, address, territorial scope) — required for regulated professions under § 2 DL-InfoV in conjunction with § 51 BRAO. | Critical | S |
| LEGAL-06 | **No professional designation and state of conferral** ("Rechtsanwalt/Rechtsanwältin, verliehen in der Bundesrepublik Deutschland") — § 2 DL-InfoV. | High | S |
| LEGAL-07 | **No § 18 (2) MStV** responsible person for journalistic/editorial content. | High | S |
| LEGAL-08 | **The Günzburg office is advertised but absent from the imprint.** A secondary office must be listed with address; "Sitz der Kanzlei" must be the statutory seat. | Critical | S |
| LEGAL-09 | No statement on consumer dispute resolution (§ 36 VSBG). For lawyers the correct wording is a clear non-participation statement (the Schlichtungsstelle der Rechtsanwaltschaft exists but participation is voluntary). The old ODR link is correctly absent — the EU ODR platform was shut down on 20 July 2025 (Regulation (EU) 2024/3228), so it must **not** be re-added. | High | S |
| LEGAL-10 | **Privacy policy is one sentence**: "Ihre Rechte nach der DSGVO werden … beachtet." Missing controller identity, purposes, legal bases, recipients/processors (hoster, mail provider), server-log processing, retention, data-subject rights, right to complain (LfDI Baden-Württemberg), SSL note, contact-form processing. Violates Art. 13 GDPR and is a standard target for warnings. | Critical | M |
| LEGAL-11 | **"Rechtsanwältin für Strafrecht"** for Sophia Hagen is dangerously close to the protected title "Fachanwältin für Strafrecht" (§ 43c BRAO, § 6 FAO). Without the FAO qualification this is misleading advertising under § 43b BRAO / § 5 UWG. | Critical | S |
| LEGAL-12 | Homepage claims **"Fachanwalt für Baurecht und Architektenrecht"**; the statutory designation is **"Fachanwalt für Bau- und Architektenrecht"** (the profile page uses the correct form). Inconsistent, therefore inaccurate. | High | S |
| LEGAL-13 | Personal data with no purpose: date of birth ("geboren am 26. Juli 1965") on a public profile. Data minimisation (Art. 5 (1) c GDPR). | Medium | S |
| LEGAL-14 | Two lawyers share the same mobile number `+49 (0)171-3311138`; one of them is presented as the contact for both. Confirm intended. | Low | S |
| LEGAL-15 | No information that unsolicited e-mail does not establish a mandate, no note on confidentiality of unencrypted e-mail — advisable for a firm bound by § 203 StGB. | Medium | S |
| LEGAL-16 | Image rights unclear: the aerial photograph in `Kopf.jpg` and the Minster drawing `turm.jpg` have no provenance or credit. Confirm usage rights before reuse. | Medium | S |
| LEGAL-17 | No cookie banner — **correct**, because no cookies or third-party requests are set. This must stay true in the new site (it does: no tracking, self-hosted assets). | – | – |
| LEGAL-18 | BFSG (in force 28 June 2025): likely **not applicable** — the site is informational, has no online mandate booking, and the firm is a small enterprise (< 10 employees, < €2 m turnover, § 3 (3) BFSG). Accessibility is nevertheless implemented to WCAG 2.2 AA as a quality and risk measure. `[PRÜFEN]` if an online booking or chat is added later — that would trigger the BFSG. | Info | – |

### 4.7 Security and operations

| ID | Finding | Severity | Effort |
| --- | --- | --- | --- |
| SEC-01 | **TLS 1.0 and 1.1 are still accepted.** Deprecated by RFC 8996 and outside BSI TR-02102-2. For a profession bound to confidentiality this is not acceptable. | Critical | S |
| SEC-02 | **No HSTS** → SSL-stripping possible on first visit. | High | S |
| SEC-03 | **No DMARC record and no DKIM selector found** → `info@hagen-kollegen.de` can be spoofed. Fake invoices to clients in the firm's name are a realistic scenario and a reputational/liability risk. | Critical | M |
| SEC-04 | No CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`. | Medium | S |
| SEC-05 | `Server: lighttpd/1.4.73` discloses product and version (released 2022; patch level unknown). | Low | S |
| SEC-06 | Public `test.hagen-kollegen.de` mirror — information disclosure and duplicate content. Should be password-protected or removed from DNS. | High | S |
| SEC-07 | No `security.txt`, no vulnerability contact. | Low | S |
| SEC-08 | No IPv6 (AAAA) record. Not a defect, but a modernisation item. | Low | S |
| OPS-01 | No CMS, no staging workflow, no deployment process → every text change is a manual edit by whoever still understands GoLive output. This is the root cause of 20 years of stagnation. | High | M |
| OPS-02 | No redirect maintenance → legacy URLs dead (ARCH-09). | High | S |
| OPS-03 | No automated checks (HTML validity, links, accessibility, Lighthouse) before publishing. | Medium | M |
| OPS-04 | A second site (`baurecht-ulm.de`) was built on a paid CMS by ReNoStar and is now offline — possibly still billed, definitely unmaintained. | High | S |

### 4.8 Content and brand

| ID | Finding | Severity | Effort |
| --- | --- | --- | --- |
| CONTENT-01 | No description of what the firm actually does, for whom, and how a mandate starts. The site is a business card, not a shop window. | Critical | L |
| CONTENT-02 | Lawyer profiles are CVs: education, memberships, languages — but no answer to "what can you do for me?". | High | M |
| CONTENT-03 | Typo in `<title>`: "Sopia Hagen". | Medium | S |
| CONTENT-04 | No English version despite English/French language skills and an international clientele in a construction/real-estate practice. | Medium | L |
| CONTENT-05 | No trust content: no "Ablauf der Erstberatung", no fee transparency, no references to memberships in a scannable form. | High | M |
| BRAND-01 | The corporate identity is strong but buried: oxblood red wordmark, wide letter-spacing, Ulm Minster engraving. All of it exists only as three JPEGs and is not reusable (no vector logo, no defined colours, no type scale). | High | M |
| BRAND-02 | Portraits are 55 × 55 px — unusable for a modern team page. New photography is required (or monogram placeholders until then). | High | M |
| BRAND-03 | Logo is a raster banner at fixed 1600 × 93 px; on retina and on mobile it is either blurry or forces scrolling. | High | S |

---

## 5. The absolute no-gos

These are the items that justify a relaunch rather than a repair. Each is either
a legal exposure, a hard usability failure or a security defect.

1. **Frameset with an empty `<noframes>`** → the firm is invisible to search
   engines and the site is unusable on mobile. (`ARCH-01`, `ARCH-02`, `SEO-01`)
2. **Imprint that fails § 5 DDG** — no legal form, no representatives, invalid
   VAT ID, repealed BRAGO, dead link, no insurance details, missing second
   office. (`LEGAL-01` … `LEGAL-08`)
3. **One-sentence privacy policy** → Art. 13 GDPR violation. (`LEGAL-10`)
4. **Protected-title confusion** ("Rechtsanwältin für Strafrecht", "Fachanwalt
   für Baurecht und Architektenrecht") → § 43b BRAO / UWG. (`LEGAL-11`, `LEGAL-12`)
5. **No viewport, fixed-width tables, 12 px text** → the majority of visitors
   cannot read the site. (`UX-01`, `UX-02`)
6. **TLS 1.0/1.1 + no HSTS + no DMARC** → confidentiality and spoofing risk for
   a firm bound by § 203 StGB. (`SEC-01` … `SEC-03`)
7. **No textual brand, no `lang`, no headings, missing alt text** → the site is
   effectively inaccessible. (`A11Y-01`, `A11Y-02`)
8. **Public `test.` mirror**, **302s instead of 301s** and a **broken second
   domain** → duplicate content, split signals, lost link equity and dead
   inbound links. (`SEC-06`, `SEO-13`, `SEO-15`, `ARCH-09`)
9. **Dead JavaScript dependency** and a **dead external link in the imprint** —
   visible signs that nobody maintains the site. (`ARCH-04`, `LEGAL-04`)

---

## 6. Improvement potential

Ranked by (impact ÷ effort). The left column is what the relaunch in this
repository already delivers; the right column is what needs the firm's input.

| Immediate, no input needed (this repo) | Needs firm input |
| --- | --- |
| Semantic, responsive, accessible HTML/CSS | Final imprint data (legal form, representatives, VAT ID, insurance) |
| Unique titles, descriptions, canonicals, sitemap, robots | Confirmation of professional titles |
| Structured data + Open Graph | Opening hours, phone numbers per office |
| Practice-area pages with real copy | New portraits (≥ 1200 px) |
| 301 redirect map for all legacy URLs | Decision on English version |
| TLS/HSTS/compression/caching configuration | Approval of the privacy policy |
| CI with HTML, link, a11y and Lighthouse gates | Google Business Profile access |
| Self-hosted fonts, zero third-party requests | Consent to use the Minster drawing / aerial photo |

Realistic effect, to be validated after go-live with Search Console:

* Every page indexable and uniquely describable (today: 1 page with no text).
* Mobile usability: from "clipped" to Lighthouse ≥ 95 on all four categories.
* Six new landing pages for practice areas, each targeting one search intent.
* Legal exposure from the imprint and privacy policy removed.
* A maintainable codebase: one CSS file, no build step, content changes in
  plain HTML by anyone who can edit a text file.

---

## 7. Open questions for the firm

These are asked in the outreach e-mail and must be answered before the legal
pages go live (full list in [`legal-checklist.md`](legal-checklist.md)):

1. Legal form of the practice and the persons authorised to represent it?
2. Correct VAT ID (or is the quoted number a tax number)?
3. Professional liability insurance: insurer, address, territorial scope?
4. Is Sophia Hagen a **Fachanwältin für Strafrecht** or is "Strafrecht" a
   declared **Tätigkeitsschwerpunkt**?
5. Is the Günzburg address a staffed office, a branch, or a correspondence
   address? Which one is the statutory seat?
6. Who is responsible for content under § 18 (2) MStV?
7. Is `hagen-ra.de` still needed, and may `test.` be taken offline?
8. Who hosts and maintains the site today (contract, access, mail setup)?
9. Is `baurecht-ulm.de` still under contract with ReNoStar, and may it be
   redirected to the new site?
10. Which VAT ID is correct — `DE 147 045 349` (from `baurecht-ulm.de`) or the
    number on the current site? Does the Günzburg office have its own phone
    number `08221 30006`?
11. Is Dr. Hagen's admission in 1977 (as listed in the official bar directory)
    to be mentioned on the site?
