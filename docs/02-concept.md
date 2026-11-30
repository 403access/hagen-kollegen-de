# Concept for the new website

**Target:** a fast, accessible, legally sound website that turns searches into
enquiries — built with plain HTML, CSS and a few kilobytes of vanilla
JavaScript, deployable on the existing hosting.

Companion documents: [analysis](01-analysis.md) ·
[comparison](03-comparison.md) · [CI](04-corporate-identity.md) ·
[hosting & deployment](05-hosting-and-deployment.md)

---

## 1. Objectives

| # | Objective | KPI | Target |
| --- | --- | --- | --- |
| O1 | Be found for local legal services | Indexed pages with unique intent | 17 (today: 1 usable) |
| O2 | Convert visits into contact | Contact actions (call, mail, form) | measurable via server log / Search Console, baseline 0 |
| O3 | Be usable on any device | Lighthouse mobile all categories | ≥ 95 |
| O4 | Remove legal exposure | Open items in `legal-checklist.md` | 0 before go-live |
| O5 | Be maintainable without an agency | Time to change a phone number | < 5 min, one file |
| O6 | Respect visitors | Third-party requests, cookies | 0 / 0 |

Non-objectives: e-commerce, online mandate conclusion, client portal, blog at
launch, marketing automation, multilingual at launch (see roadmap phase 9).

---

## 2. Audiences and jobs

| Persona | Situation | What they need on the site | Entry point |
| --- | --- | --- | --- |
| **Private builder / owner** | Dispute with a contractor, defects, architect fees, building permit refused | "Do they know construction law? Can I afford this? How do I start?" | `rechtsgebiete/baurecht.html` |
| **SME / construction company** | Contract drafting, tender disputes, claims | Competence, speed, a named contact | `rechtsgebiete/baurecht.html`, team |
| **Municipality / public body** | Administrative law, municipal liability | Experience with public law, references to qualifications | `rechtsgebiete/verwaltungsrecht.html` |
| **Family / tenancy client** | Separation, custody, rent dispute, dismissal | Empathy, clear process, costs | `rechtsgebiete/familienrecht.html`, `mietrecht.html` |
| **Criminal defence client** | Urgent, often in crisis, mobile, night | Phone number in one tap, discretion, no forms | `rechtsgebiete/strafrecht.html`, sticky call button |

The design must serve the last persona especially: a person in a criminal-law
emergency will not read a CV. The phone number is one tap away in the header on
every page.

---

## 3. Principles

1. **Content before decoration.** Every page answers a question a client would
   actually ask. No stock photography, no carousels, no "Herzlich Willkommen".
2. **Static by default.** HTML files, one stylesheet, one small script. No
   framework, no build step, no package manager at runtime, no database.
3. **Zero third parties.** Self-hosted fonts and images. No Google Fonts, no
   maps embed, no analytics, no cookie banner — because there is nothing to
   consent to.
4. **Accessible by construction.** Semantic landmarks, one `<h1>`, visible
   focus, 4.5:1 contrast, 16 px minimum, keyboard-first.
5. **Legally explicit.** Facts that only the firm can confirm are marked as
   placeholders in markup and tracked in the legal checklist; CI fails while
   they exist.
6. **Boring technology.** Anything that still works in ten years without an
   update.

---

## 4. Information architecture

```
/                                Startseite — positioning, practice areas, team, locations, CTA
├── /kanzlei.html                Die Kanzlei — self-image, working method, locations
├── /rechtsgebiete.html          Übersicht — 5 practice areas
│   ├── /rechtsgebiete/baurecht.html            Bau- und Architektenrecht (lead discipline)
│   ├── /rechtsgebiete/verwaltungsrecht.html    Verwaltungsrecht
│   ├── /rechtsgebiete/familienrecht.html       Familienrecht
│   ├── /rechtsgebiete/mietrecht.html           Mietrecht
│   └── /rechtsgebiete/strafrecht.html          Strafrecht
├── /team.html                   Team — 3 lawyers
│   ├── /team/othmar-hagen.html
│   ├── /team/peter-schneider.html
│   └── /team/sophia-hagen.html
├── /kontakt.html                Kontakt — 2 offices, form, directions
├── /impressum.html              Impressum (§ 5 DDG, § 18 MStV, DL-InfoV)
├── /datenschutz.html            Datenschutz (Art. 13 GDPR)
├── /barrierefreiheit.html       Erklärung zur Barrierefreiheit
└── /404.html                    Fehlerseite
```

Deliberate omissions at launch: no "Aktuelles", no "Karriere", no fee
calculator, no online booking. Each would need maintenance or trigger the BFSG
(see analysis 4.6) and none is justified by evidence of demand.

### URL and redirect map

Old URLs are flat `.html` files with German abbreviations. They must **not** be
carried over, but every one of them must 301 to its new equivalent. Full map in
[`deploy/redirects.conf`](../deploy/redirects.conf); the essentials:

| Old | New | Note |
| --- | --- | --- |
| `/startd.html` | `/` | |
| `/kopf.html`, `/buttonsd.html` | `/` | frame fragments |
| `/hagen-d.html` | `/team/othmar-hagen.html` | |
| `/schneider-d.html` | `/team/peter-schneider.html` | |
| `/sophiahagen.html` | `/team/sophia-hagen.html` | |
| `/impress-d.html` | `/impressum.html` | |
| `/datenschutz-d.html` | `/datenschutz.html` | |
| `/*.htm` (2001–2018 tree) | matching new page or `/` | 410 only if no equivalent exists |
| `hagen-ra.de/*` | `https://hagen-kollegen.de/*` | 301, path-preserving |
| `test.hagen-kollegen.de/*` | not redirected | taken offline / password-protected |

---

## 5. Page blueprints

### 5.1 Startseite `/`

| Section | Content | Purpose |
| --- | --- | --- |
| Header | Mark + wordmark, nav (Kanzlei · Rechtsgebiete · Team · Kontakt), phone CTA | Orientation, one-tap contact |
| Hero | H1 "Rechtssicherheit für Bau, Verwaltung und Familie." + 2-line intro + 2 CTAs + Minster engraving | Positioning in 5 seconds |
| Credentials strip | Fachanwalt für Bau- und Architektenrecht · Fachanwalt für Verwaltungsrecht · Beratung in DE/EN/FR · Kammer Stuttgart | Proof, scannable |
| Rechtsgebiete | 5 cards, one line each, arrow link | Route to intent |
| Arbeitsweise | 3 steps: Erstkontakt → Erstberatung → Mandat | Removes fear of the unknown |
| Team | 3 medallion cards | Trust |
| Standorte | Ulm + Günzburg cards with address, phone, hours, map link | Local conversion |
| CTA band | "Ihr Anliegen ist dringend?" + phone | Emergency persona |
| Footer | Address, nav, legal links, privacy note | Compliance, navigation |

### 5.2 Rechtsgebiete (overview + 5 detail pages)

Detail page structure:

1. Breadcrumb, `<h1>`, standfirst (2 sentences: what this area is about)
2. "Wobei wir Sie beraten" — 6–8 concrete situations (defects, fees, permits,
   dismissal, custody, rent increase …)
3. "So gehen wir vor" — 3–4 steps, expectation management
4. "Ihr Ansprechpartner" — lawyer card with the relevant qualification
5. "Häufige Fragen" — 3 collapsible Q&A (native `<details>`, no JS)
6. CTA + cross-links to the other practice areas

All copy stays factual: no success rates, no "spezialisiert" unless the title
allows it, no client names. Closing note: information only, no advice in the
individual case.

### 5.3 Team

`/team.html`: intro + 3 cards (portrait medallion, name, role, focus, languages,
"Profil ansehen").
Profile: role line, focus areas as tags, "Schwerpunkte" narrative, career,
languages, memberships, direct contact (mail + tel), link to related practice
area. No date of birth, no private details.

### 5.4 Kontakt

* Two office cards: address, phone, fax, e-mail, "Termine nach Vereinbarung",
  OpenStreetMap link (no embed), parking/transport hint.
* Contact form: name*, e-mail*, phone (optional), practice area (select),
  message*, consent checkbox*. Works without a backend: JS composes a `mailto:`
  with subject and body; without JS the form is replaced by a clear note with
  the direct e-mail/phone. Documented upgrade path to a server-side handler.
* Confidentiality note: no confidential documents by unencrypted e-mail; no
  mandate until confirmed in writing.

### 5.5 Legal pages

`impressum.html` — § 5 DDG (name, legal form, representatives, address,
contact, VAT ID, chamber, professional title + state, professional rules,
insurance), § 18 (2) MStV, dispute-resolution statement (§ 36 VSBG), liability,
copyright. Unconfirmed facts are `data-placeholder` spans.

`datenschutz.html` — controller, hosting/logs, contact form, e-mail, recipients,
retention, rights, complaint authority, TLS, no cookies/tracking, no third
parties.

`barrierefreiheit.html` — measures, known limitations, feedback channel.

---

## 6. Content strategy

**Voice:** clear, calm, concrete. Short sentences. "Sie" throughout. No Latin,
no "juristisches Dienstleistungszentrum", no superlatives.

**Legal guardrails for copy** (§ 43b BRAO, § 6 BORA, UWG):

* Only titles that were actually awarded may be used. "Fachanwalt für Bau- und
  Architektenrecht" and "Fachanwalt für Verwaltungsrecht" are documented on the
  old site. "Rechtsanwältin für Strafrecht" is replaced by "Tätigkeitsschwerpunkt
  Strafrecht" until the FAO title is confirmed.
* No claims about success rates, no "der beste Anwalt", no comparative
  advertising, no misleading specialization.
* No testimonials or client names without written consent.
* No fee statements that could be read as a binding quote; instead a neutral
  explanation that the fee depends on the matter (RVG / hourly / agreement).

**Content the firm must supply:** portraits, office hours, confirmation of
addresses and phone numbers, approval of the practice-area texts.

---

## 7. Design

See [`04-corporate-identity.md`](04-corporate-identity.md). In short: the
existing oxblood wordmark and the Ulm Minster engraving are kept and turned into
a real system — serif display type, generous white space, a paper-toned
background, one accent colour, no gradients, no shadows except a single soft
elevation on hover.

---

## 8. Technical architecture

```
site/
├── index.html
├── kanzlei.html
├── rechtsgebiete.html
├── rechtsgebiete/{baurecht,verwaltungsrecht,familienrecht,mietrecht,strafrecht}.html
├── team.html
├── team/{othmar-hagen,peter-schneider,sophia-hagen}.html
├── kontakt.html
├── impressum.html
├── datenschutz.html
├── barrierefreiheit.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── site.webmanifest
└── assets/
    ├── css/style.css          single stylesheet, custom properties
    ├── js/main.js             ~4 KB, progressive enhancement
    ├── img/                   SVG mark, favicons, engraving, portraits
    └── fonts/                 2 families, latin subset, woff2, self-hosted
```

**No build step.** What is in `site/` is what is deployed. This is a deliberate
trade-off: no templating means headers/footers are repeated — accepted, because
the site is small, changes are rare, and the alternative (a generator or CMS)
reintroduces exactly the maintenance dependency that killed the old site. To
compensate, CI checks cross-page consistency (titles, nav, footer, legal links).

**CSS:** one file, ~12 KB uncompressed. Custom properties for tokens, `clamp()`
for fluid type, CSS grid for layout, no utility framework, no preprocessor.
Mobile-first, breakpoints at 40 rem and 56 rem. Print styles included.

**JS:** ~4 KB, no dependencies, all progressive:

1. Mobile navigation toggle (`aria-expanded`, focus trap not needed — simple
   disclosure).
2. Contact form → `mailto:` composition with validation.
3. `tel:`/external link hints? no.

Everything else — FAQ accordions (`<details>`), hover states, layout, icons —
works without JavaScript.

**Fonts:** Libre Baskerville (headings) and Source Sans 3 (body), latin subset, woff2,
`font-display: swap`, `<link rel="preload">` for the two most used weights.
Self-hosted → no connection to Google, no consent, no layout shift.

**Images:** SVG for logo/mark/icons, WebP for photography with PNG/JPEG
fallback only where needed, explicit `width`/`height`, `loading="lazy"` below
the fold, `decoding="async"`.

**Browser support:** current Chrome, Safari, Firefox, Edge; iOS 15+. No IE.
Degrades gracefully to a readable document without CSS.

---

## 9. Search strategy: SEO, AEO and GEO

* **One intent per URL.** 17 pages, each with a unique `<title>` (≤ 60 chars),
  `meta description` (≤ 155 chars), canonical and OG tags.
* **Entity graph, not disconnected pages.** The home page carries
  `LegalService` + `Organization`, `WebSite` and `WebPage`; team profiles carry
  `Person`; practice pages carry `Service` and `FAQPage`; all are joined by
  stable `@id` values. `Attorney` is not used for people — in schema.org it is
  an organisation type, not a job title.
* **Answer-first.** Each practice page opens with a 40–60 word "Kurz gesagt"
  passage that answers the main question, names the audience and the place, and
  ends with a next step. It is visible HTML, not a hidden block.
* **Questions, not keywords.** Each practice page has 6–8 real questions with
  direct answers, marked up as `FAQPage`. The text must match the visible
  accordion; no invented Q&As.
* **Local signals.** Full NAP for both offices on `/kontakt.html`, consistent
  with the imprint, `areaServed` in `Service`, `sameAs` to verified profiles,
  links to OpenStreetMap, and a claimed Google Business Profile for each office.
* **Technical.** `sitemap.xml`, `robots.txt` with a documented AI crawler policy,
  301 map, trailing-slash policy, lowercase URLs, no parameters, no duplicate
  hostnames.
* **Content depth.** Target 600–900 words of specific, non-boilerplate text per
  practice page after legal review. The launch version ships the answer block
  and the existing Q&As; the expansion is tracked in
  [`10-search-visibility-implementation.md`](10-search-visibility-implementation.md).
* **Measurement.** Google Search Console + Bing Webmaster Tools, server-log
  analysis for AI crawler and referrer traffic, a quarterly prompt panel, and the
  optional intake-source field. No analytics or third-party pixel at launch; if
  desired later, a self-hosted, cookieless instance.

### 9.1 Where AI search fits

Generative engines run the same pipeline as classic search, with two extra steps:
they rewrite the question, retrieve a candidate set, synthesise an answer and
cite only a few sources. The practical consequences:

* **SEO still gates everything.** If the page is not crawled, indexed and
  retrieved, its schema and formatting do not matter.
* **AEO is the answer layer.** Short, self-contained passages and question-shaped
  FAQs are easier to extract.
* **GEO is the citation layer.** Relevance, entity clarity, dates and
  corroboration decide whether the passage survives reranking and is quoted.
* **LLMO is mostly brand memory.** It is not a separate technical discipline;
  it depends on the entity graph and off-site corroboration.

The priorities are therefore retrieval, entity, answer-first content, local
corroboration and measurement — in that order. The full analysis is in
[`09-seo-aeo-geo-llmo.md`](09-seo-aeo-geo-llmo.md); the implemented P0 layer is
documented in
[`10-search-visibility-implementation.md`](10-search-visibility-implementation.md).

**Deliberately excluded:** `llms.txt` as a ranking lever, bulk AI-generated
articles, fake review or rating markup, and blocking search crawlers to "protect"
public marketing content.

Example metadata:

| URL | Title | Description |
| --- | --- | --- |
| `/` | HAGEN-KOLLEGEN Rechtsanwälte Ulm – Bau-, Verwaltungs- und Familienrecht | Rechtsanwälte in Ulm und Günzburg: Fachanwälte für Bau- und Architektenrecht sowie Verwaltungsrecht. Persönliche Beratung, klare Einschätzung, Termine nach Vereinbarung. |
| `/rechtsgebiete/baurecht.html` | Baurecht Ulm – Fachanwalt für Bau- und Architektenrecht | Streit mit Bauunternehmen, Mängel, Architektenhonorar oder Baugenehmigung? Beratung im Bau- und Architektenrecht in Ulm und Günzburg. |

---

## 10. Legal and accessibility strategy

* Legal pages are written from the statutory requirements, not copied from
  templates; every unverifiable fact is a placeholder with an owner.
* `scripts/check.mjs` fails the build while `data-placeholder` exists, so a
  non-compliant page cannot be published by accident.
* Accessibility target **WCAG 2.2 AA**: landmarks, skip link, one `<h1>`,
  logical headings, 4.5:1 contrast, 44 px touch targets, visible focus,
  `prefers-reduced-motion`, form labels and error messages, `lang="de"`.
* BFSG: not applicable today (informational site, small enterprise). Documented
  in the imprint review; if booking/chat is added, the assessment must be redone.

---

## 11. Performance budget

| Metric | Budget | Rationale |
| --- | --- | --- |
| HTML per page | ≤ 45 KB | includes inline SVG sprite |
| CSS | ≤ 20 KB uncompressed | one file, shared cache |
| JS | ≤ 6 KB uncompressed | enhancement only |
| Fonts | ≤ 120 KB total | 4 woff2 files, latin |
| Images per page | ≤ 120 KB | engraving + 3 medallions |
| Total first load | ≤ 300 KB | today: 332 KB with almost no content |
| LCP | < 1.5 s (4G) | text-based hero |
| CLS | < 0.05 | dimensions on all media |
| Requests | ≤ 12 | |

---

## 12. Governance

| Question | Answer |
| --- | --- |
| Who edits content? | Anyone who can edit HTML; documented in the runbook with copy-paste blocks |
| How is it published? | `deploy/deploy.sh` (rsync/SFTP) or drag-and-drop via SFTP; no build |
| How is quality assured? | CI on every push: HTML validation, links, content rules, Lighthouse budget |
| How are legal texts maintained? | Reviewed annually and whenever a title, address or insurance changes; checklist in `legal-checklist.md` |
| What happens after handover? | Optional care retainer (updates, TLS, backup check, 1 h content/month) |

---

## 13. Explicitly out of scope

* Online booking, client portal, document upload, chat (BFSG + § 203 StGB
  implications, separate project).
* Newsletter, blog, social media management.
* Paid ads, SEO off-page campaigns.
* Copywriting for new services the firm does not currently offer.
* Photography (recommended, quoted separately).
