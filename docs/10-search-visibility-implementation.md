# Search-visibility implementation — P0 technical layer

**Object:** `site/` — HAGEN-KOLLEGEN Rechtsanwälte, Ulm / Günzburg
**Date:** 30 November 2026
**Branch:** `feat/search-visibility-p0`
**Scope:** the technical P0 items from
[`09-seo-aeo-geo-llmo.md`](09-seo-aeo-geo-llmo.md) §4.3. Content expansion,
Google Business Profile work and legal sign-off remain with the firm.

---

## 1. Summary

The site now has a linked entity graph, answer-first passages on every practice
page, visible freshness dates, `FAQPage` markup for the existing Q&As, a
documented AI crawler policy, an intake-source field and CI checks that prevent
the graph from silently disappearing.

No page URLs, titles, descriptions, visible legal text (other than one privacy
sentence) or design layouts were changed. The visible additions are small and
consistent with the existing design. The offer, outreach, concept, comparison,
hosting, QA and legal-checklist documents were aligned in the same branch.

| Area | Status | Where |
| --- | --- | --- |
| Entity graph (`LegalService`, `Organization`, `WebSite`, `WebPage`) | ✅ | `site/index.html` |
| `Service` + `FAQPage` + breadcrumbs per practice area | ✅ | `site/rechtsgebiete/*.html` |
| `Person` profiles for all three lawyers | ✅ | `site/team/*.html` |
| `ContactPage` linked to the firm | ✅ | `site/kontakt.html` |
| Answer-first paragraphs (40–45 words) | ✅ | five practice pages |
| Visible `Stand` dates + `dateModified` | ✅ | five practice pages, home, team, contact |
| AI crawler policy | ✅ | `site/robots.txt` |
| Intake-source field | ✅ | `site/kontakt.html`, `site/assets/js/main.js`, `site/datenschutz.html` |
| QA checks for structured data and answer blocks | ✅ | `scripts/check.mjs` |
| `sameAs` / GBP links | ⏸ waiting for verified profile URLs | – |
| Reviewer byline ("geprüft von") | ⏸ waiting for lawyer sign-off | – |
| 6–8 FAQs and 600–900 words per practice page | ⏸ legal review | – |
| GBP/NAP, prompt panel baseline, go-live measurement | ⏸ firm / live site | – |

---

## 2. What changed

### 2.1 Entity graph

The home page now carries a `@graph` with four linked nodes:

| Node | `@id` | Purpose |
| --- | --- | --- |
| `LegalService` + `Organization` | `https://hagen-kollegen.de/#kanzlei` | The firm as one entity: name, logo, contact, both addresses, service area, languages, practice areas, employees |
| `WebSite` | `https://hagen-kollegen.de/#website` | The site and its publisher |
| `WebPage` | `https://hagen-kollegen.de/#webpage` | The home page, linked to the site and the firm |
| `Person` (×3) | `…/team/<slug>.html#person` | Minimal name, URL, image, job title and `worksFor`; the full profiles repeat the same `@id` |

Every practice page adds:

* `WebPage` with `isPartOf` → `#website`, `about` → its `Service`, `dateModified`
  and `breadcrumb`;
* `Service` with `provider` → `#kanzlei`, `areaServed` (Ulm, Neu-Ulm, Günzburg),
  `serviceType` and a specific description;
* `FAQPage` built from the **visible** `<details>` Q&As;
* `BreadcrumbList` with a stable `@id`.

Every team profile adds `WebPage` + `Person` + `BreadcrumbList`. The contact page
is now a `ContactPage` linked to `#website` and `#kanzlei`.

**Design decisions:**

* **`Person`, not `Attorney`.** In schema.org, `Attorney` is an organisation type
  (a law firm), not an individual lawyer. Using it on a person is a common SEO
  mistake. The firm is `LegalService`/`Organization`; the lawyers are `Person`.
* **`Service` per practice area, not a second `LegalService`.** It names the
  service, provider and area served without duplicating the firm entity.
* **No invented facts.** No `founder`, `award`, `review`, `AggregateRating`,
  `openingHoursSpecification` or `sameAs` was added. Those need firm confirmation
  or verified profiles.
* **Visible and marked-up content match.** `FAQPage` text is generated from the
  visible `<details>` blocks; the checker compares the count.

### 2.2 Answer-first paragraphs

Each practice page now has a `Kurz gesagt` block immediately below the lead:

| Page | Words | Message |
| --- | --- | --- |
| Baurecht | 40 | Act before acceptance; we check contract, progress, deadlines, evidence |
| Familienrecht | 41 | Clarify maintenance, custody, access and assets; accompany out of court or in court |
| Mietrecht | 45 | Check deadlines, contract and documents; represent tenants and landlords |
| Strafrecht | 44 | The first reaction matters; review file, accompany to interview, defend in court |
| Verwaltungsrecht | 41 | Check the objection deadline; object and represent before the administrative courts |

The block is styled with a brand-coloured left border and the existing
`--paper-2` background, so it reads as an answer rather than a new hero.

**Legal review required.** The sentences are factual and non-promissory, but the
firm must approve them under § 43b BRAO before go-live. They are not legal advice
for a specific case and keep the existing disclaimer.

### 2.3 Freshness

Practice pages now show `Stand: November 2026` and carry
`"dateModified": "2026-11-30"` in the `WebPage` node. The same `dateModified` is
on the home page, team profiles and contact page.

**Important:** the visible `Stand` records the editorial update, not a legal
review. Do not add "geprüft von [Name]" until a named lawyer has actually
reviewed the page; that byline is a factual claim.

### 2.4 FAQ markup

All 15 existing Q&As are now `FAQPage` nodes. The text is copied from the visible
`<details>` blocks, not invented. The checker fails if the `FAQPage` count and the
`<summary>` count diverge.

Google restricted FAQ rich results for most commercial sites in 2023, so this is
**machine understanding, not a rich-snippet promise**. It also gives other
engines a clean Q&A structure.

### 2.5 AI crawler policy

`site/robots.txt` now documents the policy instead of relying on
`User-agent: *`:

* all crawlers may fetch the site;
* Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot,
  Claude-User, PerplexityBot and Perplexity-User are explicitly allowed;
* GPTBot, ClaudeBot, Google-Extended and Applebot-Extended are allowed for now
  (brand memory), with a yearly review note;
* `/404.html` stays disallowed;
* the sitemap reference is unchanged.

The named groups repeat the `/404.html` rule because a more specific group
overrides `*`. No `Content-Signal`, `ai.txt` or `llms.txt` was added; the
evidence for those is weak (see analysis §4.7–4.8).

### 2.6 Intake-source field

The contact form now asks:

> Wie sind Sie auf uns aufmerksam geworden? (optional)
> Google-Suche · Empfehlung · KI-Assistent / ChatGPT · Direkt / bekannt · Sonstiges

`main.js` includes the answer in the prepared e-mail as
`Aufmerksam geworden: …`. The privacy notice now explains that this optional
information is processed under Art. 6 (1) (f) GDPR to improve communication
channels. The field is optional, first-party and cookie-free.

**Legal review required** for the new privacy sentence before go-live.

### 2.7 QA checks

`scripts/check.mjs` now:

* parses every `application/ld+json` block and fails on invalid JSON;
* requires `LegalService`, `WebSite` and `WebPage` on the home page;
* requires `WebPage`, `Service`, `FAQPage` and `BreadcrumbList` on practice pages;
* requires `dateModified` and a `class="answer"` paragraph on practice pages;
* requires `WebPage`, `Person` and `BreadcrumbList` on team profiles;
* compares the `FAQPage` entry count with the visible `<summary>` count;
* warns when a practice page has fewer than 6 FAQs.

The FAQ warning is intentional: the current 3 per page are the launch state, and
the target is 6–8 after legal review.

### 2.8 CSS and sitemap

* Added `.page-head .answer` styling (left border, paper background, max width).
* Updated all sitemap `lastmod` values to `2026-11-30`.

---

## 3. Verification

### 3.1 Project checks

```text
npm test
✔ 17 pages checked — 8 issues (warnings).
✔ 27 redirects point at existing files.
html-validate: no errors
```

Warnings are expected and pre-existing in part:

| Warning | Meaning |
| --- | --- |
| `datenschutz.html`: 2 placeholders | Hoster name and log retention are firm-only facts |
| `impressum.html`: 5 placeholders | Legal form, representatives, VAT ID, insurance, § 18 MStV person |
| five practice pages: 3 FAQs | Target is 6+; content expansion awaits legal review |
| `style.css`: 25.8 KB | Budget is 26 KB; the answer block added ~0.2 KB |

### 3.2 Lighthouse

`npm run lighthouse` passes all assertions on the second run. The first run
reported a CLS of `0.0529` against a `0.05` budget on the home page; the second
run passed. CLS is sensitive to font and image timing in the CI environment.
This is a known flake, not a layout change: the home page only gained JSON-LD,
which is not rendered.

### 3.3 Preview build

```text
BASE_PATH=/hagen-kollegen-de OUT_DIR=/tmp/hagen-preview node scripts/build-pages.mjs
✔ preview built: 17 pages, noindex on all, base path "/hagen-kollegen-de"
noindex present on all pages
sitemap omitted
```

### 3.4 JSON-LD parse check

A local script parsed every JSON-LD block and confirmed:

```
index.html                  LegalService, Organization, Person, WebPage, WebSite
rechtsgebiete/*.html        BreadcrumbList, FAQPage, Service, WebPage
team/*.html                 BreadcrumbList, Person, WebPage
kontakt.html                ContactPage
```

### 3.5 What the checks do not prove

* They do not validate against Google's Rich Results Test or schema.org's
  validator. Run both on the production URLs after deployment.
* They do not prove that the firm's facts are correct. `Telephone`, addresses,
  titles and credentials are taken from the existing site and still need the
  firm's sign-off.
* They do not prove that an AI engine will cite the pages. That is measured
  after go-live, not in CI.

---

## 4. What is deliberately not done

| Item | Why not | Next step |
| --- | --- | --- |
| `sameAs` (GBP, Bing, Apple, LinkedIn, bar directory) | No verified URLs in the repo; a broken or fake profile is worse than none | Add after the firm confirms and verifies the profiles |
| "Geprüft von …" byline | Would be a false claim until a lawyer reviews the page | Add with the named reviewer and date after sign-off |
| 6–8 FAQs and 600–900 words per practice page | Legal content; needs § 43b review and firm facts (fees, local courts) | Draft in a separate content pass, review, then update `FAQPage` |
| Google Business Profile / NAP | Firm-owned accounts and facts | P0 firm task; see analysis §4.3 |
| Prompt-panel baseline | Needs the live domain and the final content | Run on day 1 after go-live |
| `llms.txt` | Google ignores it; 97% of files are unread; optional convenience only | Skip, or add later as a non-KPI |
| English / `hreflang` | Firm has not decided | Decide after launch; do not ship a stale half-translation |
| Analytics | The site's no-cookie stance is a feature | Use logs, GSC/Bing and the intake field; only add self-hosted cookieless analytics if needed |

---

## 5. Remaining P0 checklist

| # | Task | Owner | Blocked by |
| --- | --- | --- | --- |
| 1 | Claim/verify both Google Business Profiles; complete categories, services, hours, photos, Q&A | Firm + us | GBP access |
| 2 | Confirm Günzburg phone, hours and staffing; one canonical NAP table | Firm | Firm decision |
| 3 | Approve answer-first texts and the new privacy sentence | Firm | Legal review |
| 4 | Expand practice pages to 600–900 words and 6–8 FAQs | Us + firm | Legal review capacity |
| 5 | Add `sameAs` once profiles exist | Us | Verified URLs |
| 6 | Add reviewer byline once a lawyer signs off | Us + firm | Named reviewer |
| 7 | Validate JSON-LD with Rich Results Test / schema.org validator on production | Us | Go-live |
| 8 | Run the prompt-panel baseline (15 prompts × 5 engines × 3 runs) | Us | Go-live |
| 9 | Enable access-log analysis for AI crawlers and referrers | Us | Hosting access |
| 10 | Submit sitemap in GSC and Bing Webmaster Tools | Us | Go-live |

---

## 6. How to verify and deploy

```bash
# local checks
npm test

# Lighthouse budget
npm run lighthouse

# preview exactly as GitHub Pages serves it
BASE_PATH=/hagen-kollegen-de OUT_DIR=/tmp/hagen-preview node scripts/build-pages.mjs
```

After deployment:

1. Open the home page source and confirm the `@graph` is present and the `@id`
   values use the production domain.
2. Run the home page, one practice page and one team profile through
   <https://search.google.com/test/rich-results> and
   <https://validator.schema.org/>.
3. Check `https://hagen-kollegen.de/robots.txt` returns the policy and the
   sitemap line.
4. Confirm `https://hagen-kollegen.de/sitemap.xml` lists all 16 indexable URLs
   with `lastmod` 2026-11-30.
5. Submit the sitemap in Search Console and Bing Webmaster Tools.
6. Add the intake-source field to the privacy notice review.

**Rollback:** revert the merge commit or deploy the previous `site/` directory.
The changes are additive; no URL or redirect changed, so rollback has no SEO
migration cost.

---

## 7. Files changed

| File | Change |
| --- | --- |
| `site/index.html` | `@graph` with firm, website, page and three people |
| `site/rechtsgebiete/*.html` | `WebPage` + `Service` + `FAQPage` + breadcrumbs; answer block; `Stand` + `dateModified` |
| `site/team/*.html` | `WebPage` + `Person` + breadcrumbs; `dateModified` |
| `site/kontakt.html` | `ContactPage` graph; intake-source field |
| `site/datenschutz.html` | One sentence on the optional source field |
| `site/robots.txt` | Documented crawler policy |
| `site/sitemap.xml` | `lastmod` 2026-11-30 |
| `site/assets/css/style.css` | Answer-block styling |
| `site/assets/js/main.js` | Include the source field in the prepared e-mail |
| `scripts/check.mjs` | JSON-LD, answer-block, date and FAQ-count checks |
| `README.md` | Link to this document and the P0 status |
| `ROADMAP.md` | P0 workstream, structured-data gate, firm approvals, post-launch AI measurement |
| `docs/02-concept.md` | Search strategy rewritten for SEO/AEO/GEO; `Attorney` corrected to `Person` |
| `docs/03-comparison.md` | Before/after rows for entity graph, answer blocks, FAQ markup, crawler policy and intake attribution |
| `docs/05-hosting-and-deployment.md` | Go-live checks for crawler policy, JSON-LD and log review; GBP handover; AI maintenance cadence |
| `docs/06-angebot.md` | Scope item and value proposition for AI-search basics; dates and Lighthouse figure corrected |
| `docs/07-anschreiben.md` | One AI-search sentence; price sentence includes the AI basics |
| `docs/08-qa.md` | Structured-data checks, search-visibility results, new manual checks and CLS note |
| `docs/legal-checklist.md` | Sign-off for answer blocks, FAQs, intake-source privacy sentence and crawler policy |

The documentation changes are descriptive: they record what the site now does,
what remains firm-dependent, and what the offer includes. They do not add a new
commercial scope beyond the fixed-price relaunch; the Google Business Profile
remains the separately priced option.

---

## 8. Sign-off

| Check | Owner | Status |
| --- | --- | --- |
| Technical implementation | Us | ✅ |
| `npm test` | CI | ✅ (warnings documented) |
| Lighthouse | CI | ✅ (one CLS flake, rerun passed) |
| Preview build | Us | ✅ |
| Answer-first copy | Firm / legal | ⏸ |
| Privacy sentence | Firm / legal | ⏸ |
| NAP / GBP | Firm | ⏸ |
| Production JSON-LD validation | Us | ⏸ after go-live |
