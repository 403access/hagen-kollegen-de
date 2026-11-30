# Roadmap

Project: relaunch of **hagen-kollegen.de**
Model: fixed-scope rebuild, delivered as a static site, followed by an optional
care retainer.

Legend: ✅ done · 🟡 in progress · ⬜ planned · ⏸ waiting for the firm · ➖ optional

---

## 0. At a glance

| # | Workstream | Deliverable | Status | Effort |
| --- | --- | --- | --- | --- |
| 1 | Retrieval & evidence | `research/` snapshot + `RETRIEVAL.md` | ✅ | 0.5 d |
| 2 | Analysis | [`01-analysis.md`](docs/01-analysis.md) | ✅ | 1 d |
| 3 | Roadmap | this document | ✅ | 0.25 d |
| 4 | Concept | [`02-concept.md`](docs/02-concept.md) | ✅ | 1 d |
| 5 | Comparison | [`03-comparison.md`](docs/03-comparison.md) | ✅ | 0.5 d |
| 6 | Corporate identity | [`04-corporate-identity.md`](docs/04-corporate-identity.md) | ✅ | 0.75 d |
| 7 | Website build | [`site/`](site/) | ✅ | 4 d |
| 8 | Quality gates / CI | [`.github/workflows/ci.yml`](.github/workflows/ci.yml) | ✅ | 0.5 d |
| 9 | Hosting, deployment, handover | [`05-hosting-and-deployment.md`](docs/05-hosting-and-deployment.md) | ✅ | 1 d |
| 10 | Offer | [`06-angebot.md`](docs/06-angebot.md) | ✅ | 0.5 d |
| 11 | Outreach | [`07-anschreiben.md`](docs/07-anschreiben.md) | ✅ | 0.25 d |
| 12 | QA report | [`08-qa.md`](docs/08-qa.md) | ✅ | 0.5 d |
| 13 | Legal sign-off | [`legal-checklist.md`](docs/legal-checklist.md) | ⏸ | 0.5 d (firm) |
| 14 | Content sign-off & portraits | – | ⏸ | 1 d (firm) |
| 15 | Go-live & redirect cut-over | runbook §7 | ⬜ | 0.5 d |
| 16 | Post-launch (30/60/90) | – | ➖ | 0.5 d / month |
| 17 | Search visibility P0 | [`09-seo-aeo-geo-llmo.md`](docs/09-seo-aeo-geo-llmo.md), [`10-search-visibility-implementation.md`](docs/10-search-visibility-implementation.md), `site/` | ✅ | 1 d |

Total to go-live: **≈ 12.5 person-days**, of which ≈ 2 days are on the firm's side.

---

## Phase 1 — Evidence & analysis ✅

**Goal:** know exactly what exists before changing anything.

| Task | Output | DoD |
| --- | --- | --- |
| Crawl the site | 21 resources, byte-for-byte | Every linked URL retrieved, nothing 404 except documented cases |
| Capture infrastructure | headers, DNS, MX, TLS, redirects | Values recorded verbatim in `RETRIEVAL.md` |
| Render evidence | desktop + mobile screenshots | Mobile clipping visible in the artefact |
| Measure | Lighthouse JSON | Start page failure documented (`NO_FCP`) |
| Historical research | Wayback CDX | Loss of `.htm` URLs and language versions proven |
| Findings register | `01-analysis.md` | Every finding has ID, severity, effort, evidence |

**Exit criterion:** the "absolute no-go" list is defensible line by line in a
conversation with the client.

---

## Phase 2 — Strategy, concept, design ✅

| Task | Output | DoD |
| --- | --- | --- |
| Information architecture | `02-concept.md` §4 | Every old URL has a target URL or a 410 decision |
| Page blueprints | `02-concept.md` §5 | All 14 page types described with purpose, content and CTA |
| Design system | `04-corporate-identity.md` | Colour, type, spacing, components, logo rules, voice; WCAG contrast verified |
| Technical concept | `02-concept.md` §7–9 | Zero-build static stack justified; deployment target named |
| Comparison | `03-comparison.md` | Before/after per dimension, with measurable targets |

**Exit criterion:** a developer who has never seen the site could build it from
the concept document alone.

---

## Phase 3 — Build ✅

| Task | Output | DoD |
| --- | --- | --- |
| Base layout | `site/assets/css/style.css` | One stylesheet, tokens, responsive from 320 px, print styles |
| Components | header, hero, cards, CTA, footer, forms | Reused on every page, no copy-paste drift |
| Pages | 16 HTML documents | Each with unique title/description/canonical/OG |
| Legal pages | `impressum.html`, `datenschutz.html`, `barrierefreiheit.html` | § 5 DDG, § 18 MStV, DL-InfoV, Art. 13 GDPR; `[PRÜFEN]` markers only where facts are unknown |
| SEO layer | `robots.txt`, `sitemap.xml`, JSON-LD | Valid, absolute URLs, no orphans |
| Enhancement | `site/assets/js/main.js` | ≤ 5 KB, no dependency, everything works without JS |
| Assets | self-hosted fonts, optimised images, SVG logo | No third-party request at runtime |

**Exit criterion:** `python3 -m http.server` serves a complete, working site.

---

## Phase 4 — Quality gates & CI ✅

| Task | Output | DoD |
| --- | --- | --- |
| Content checker | `scripts/check.mjs` | Fails on missing title/description/h1/lang/alt, broken internal links, missing canonical, sitemap drift |
| HTML validation | `html-validate` in CI | Zero errors |
| Lighthouse budget | `lighthouserc.json` | ≥ 95 performance/a11y/best-practices/SEO, LCP < 1.5 s, CLS < 0.05 |
| Structured data | `scripts/check.mjs` | JSON-LD parses; required types per page; answer blocks; FAQ count matches visible Q&As |
| Link check | `linkinator` | No broken internal or external links |
| CI pipeline | `.github/workflows/ci.yml` | Runs on every push and PR; artefacts uploaded |

| QA report | `08-qa.md` | Every automated and manual test documented with its result |

**Exit criterion:** a red pipeline blocks a broken release, and every claim in
the offer is backed by a reproducible test.

---

## Phase 5 — Hosting, deployment, handover ✅

| Task | Output | DoD |
| --- | --- | --- |
| Hosting audit | `05-hosting-and-deployment.md` §2 | Current provider, DNS, mail, TLS documented |
| Target configuration | `deploy/lighttpd.conf` | TLS ≥ 1.2, HSTS, compression, caching, security headers, 301s |
| Redirect map | `deploy/redirects.conf` | Every legacy `.htm`/language URL mapped |
| Deployment runbook | `05-…` §7 | Step-by-step, with verification and rollback |
| Go-live checklist | `05-…` §8 + `legal-checklist.md` | Sign-off by the firm documented |
| Handover | `05-…` §10 | Access, credentials, ownership, maintenance instructions |

**Exit criterion:** someone else can deploy, verify and roll back without
calling us.

---

## Phase 6 — Commercial ✅

| Task | Output | DoD |
| --- | --- | --- |
| Offer | `06-angebot.md` | Scope, exclusions, price, timeline, terms, validity |
| Outreach mail | `07-anschreiben.md` | Short, specific, one call to action, no legalese |

---

## Phase 7 — Client-dependent work ⏸

These block go-live and are owned by the firm.

| # | Task | Owner | Why it matters |
| --- | --- | --- | --- |
| 13 | Confirm legal data: legal form, representatives, VAT ID, insurance, professional titles, § 18 MStV person | Firm | Imprint is abmahnfähig without it |
| 13 | Approve privacy policy and processor agreements (hoster, mail) | Firm | Art. 13/28 GDPR |
| 14 | Supply portraits ≥ 1200 px, landscape 4:5 | Firm/photographer | Current files are 55 px |
| 14 | Confirm office hours, phone numbers per location, whether Günzburg is staffed | Firm | NAP consistency, local SEO |
| 14 | Approve practice-area copy (legal advertising, § 43b BRAO) | Firm | Wording must be factually true |
| 14 | Approve answer-first blocks, FAQs and the intake-source privacy sentence | Firm | § 43b BRAO, Art. 13 GDPR |
| 14 | Confirm the AI crawler/training policy | Firm | Governance; the policy is documented in `robots.txt` |
| 14 | Clear image rights for the Minster drawing and the aerial photo | Firm | Copyright |
| 14 | Decide on English version (phase 9) | Firm | Effort and maintenance |
| 14 | Consolidate `baurecht-ulm.de`: 301 to the new Baurecht page, cancel the old ReNoStar CMS if still billed | Firm | Currently 404 with a self-signed certificate |

---

## Phase 8 — Go-live ⬜

> Before step 1, complete the P0 search-visibility checklist in
> [`docs/09-seo-aeo-geo-llmo.md`](docs/09-seo-aeo-geo-llmo.md) §4.3:
> Google Business Profiles, NAP, entity graph, answer-first blocks, dates and
> measurement baseline. These are launch inputs, not post-launch extras.
> The technical layer is implemented; see
> [`docs/10-search-visibility-implementation.md`](docs/10-search-visibility-implementation.md).

1. Deploy to a staging host, run the full checklist, get written sign-off.
   → **done**: noindex preview at
   <https://403access.github.io/hagen-kollegen-de/> (see `05-…` §6a)
2. Lower DNS TTL to 300 s **48 h before** cut-over.
3. Deploy, switch DNS/`DocumentRoot`, activate 301 map.
4. Verify: HTTPS, HSTS, redirects, forms, mail, sitemap submission.
5. Submit sitemap in Google Search Console + Bing Webmaster Tools.
6. Monitor 404s and server logs for 14 days; fix redirect gaps.
7. Decommission `test.` (or protect it), decide on `hagen-ra.de` (301).

**Rollback:** keep the previous `DocumentRoot` as `site.legacy/` for 30 days;
switch back by one directive — no restore from backup required.

---

## Phase 9 — Post-launch ➖

| When | Task | Why |
| --- | --- | --- |
| Day 1 | Search Console, Bing, sitemap, DMARC policy `p=none` → monitor | Indexing and mail authentication |
| Day 1 | Baseline prompt panel (15 prompts × 5 engines × 3 runs) and AI crawler/referrer log review | Otherwise AI visibility is unfalsifiable |
| Day 7 | Review 404 log, redirect gaps, Core Web Vitals (field data) | Catch what synthetic tests miss |
| Day 30 | Local SEO: Google Business Profile for both offices, NAP audit, Apple Business Connect | Map pack visibility |
| Day 30 | AI citation/recommendation review; fix retrieval gaps | Measure citations separately from traffic |
| Day 30 | Tighten DMARC to `quarantine` after clean reports | Stop spoofing |
| Day 60 | Content review with the firm: which pages convert? | Iterate on copy, not layout |
| Day 90 | Decide on English version, insights/blog, online booking, ongoing AI visibility reporting | Only with evidence of demand |
| ongoing | Care retainer: updates, TLS, backups, monitoring, 1 h content changes/month | Prevents a return to 2018 |

---

## Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Firm does not deliver legal data | Go-live blocked; site stays non-compliant | Explicit checklist, deadline in the offer, staged go-live with legal pages last |
| Portraits never arrive | Team page looks unfinished | Monogram placeholders are shipped and look intentional |
| Hoster cannot provide HTTP/2, HSTS or TLS 1.2-only | Security targets missed | Runbook includes a documented fallback and a migration option |
| Loss of rankings during migration | Traffic dip | Full 301 map, sitemap, Search Console monitoring, 14-day watch |
| AI answers misstate the firm | Wrong services, locations or credentials in answers | Accurate site + GBP + `sameAs`; prompt panel; correct the source, not the model |
| Scope creep (booking, blog, English) | Budget overrun | Phases 9 are explicitly optional and priced separately |
