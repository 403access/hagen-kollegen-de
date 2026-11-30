# SEO vs. AEO vs. GEO vs. LLMO — current state and change plan

**Object:** the relaunch of <https://hagen-kollegen.de/> (`site/`), a two-office law
firm in Ulm and Günzburg
**Analysis date:** 30 November 2026
**Basis:** audit of this repository (17 HTML documents, JSON-LD, `robots.txt`,
`sitemap.xml`, deployment config, QA scripts) plus external research published
between November 2023 and November 2026
**Property status:** **pre-launch.** The GitHub Pages preview is deliberately
`noindex, nofollow` and ships no sitemap. As of the last retrieval documented in
[`01-analysis.md`](01-analysis.md), the public domain still serves the old
frameset.
**Implementation status:** the P0 technical layer is implemented; see
[`10-search-visibility-implementation.md`](10-search-visibility-implementation.md).

---

## 1. Executive summary

### 1.1 The short version

The four labels describe **one pipeline**, not four channels:

> crawl → index → retrieve → synthesise → cite → remember → visit

* **SEO** gets you into the pipeline.
* **AEO** makes a passage usable as an answer.
* **GEO** makes the passage retrievable, citable and trustworthy inside a
  generated answer.
* **LLMO** is a vendor label for the part of GEO that concerns brand memory in a
  model — what the assistant says about you when it does not cite a page at all.

You cannot skip SEO to do GEO. If a page is not crawled, indexed and retrieved,
its formatting, schema and "AI optimisation" are irrelevant.

### 1.2 Where this property stands

The new build is a **better technical foundation than most law-firm sites in
Germany**: static HTML, server-rendered content, one `<h1>` per page, unique
metadata, canonical URLs, sitemap, breadcrumbs, clean internal links, no
JavaScript dependency, no cookies. Classic technical SEO is close to solved.

It is **not yet an AI-search asset**, for four reasons:

1. **It is invisible today.** The preview is `noindex`; the last documented
   retrieval still shows the old frameset on the live domain. Current AI
   visibility is effectively zero.
2. **The entity layer is almost absent.** There is one `LegalService` block (the
   only organisation node) and breadcrumbs. There is no explicit `WebSite`,
   `Person`, `Service`, `FAQPage` or `sameAs`, and no `@id` link between the
   practice areas, the lawyers and the firm as one entity.
3. **The content is clean but thin.** Practice pages carry 253–302 words of
   unique copy and three FAQs, not the 500–700 words the concept promised.
   Profiles carry 116–164 words. That is enough to describe the firm, not enough
   to be retrieved for the questions people actually ask.
4. **There is no measurement.** No analytics, no log pipeline, no prompt panel,
   no attribution field in the contact form. You cannot tell whether any of this
   works.

### 1.3 What the evidence says to do

The 2026 research points away from "GEO tricks" and towards fundamentals:

* **Retrieval dominates.** A 2026 study of 158,099 AI answers and 468,037
  citations found that retrieval rank explains roughly **27–32%** of which page
  gets cited, while all page properties together explain about **2.8%**. Pages
  whose titles and paragraphs match the question are cited more; brand pages are
  cited **1.71×** more; shorter pages are cited more. FAQ blocks, schema and
  speed help **across** sites, not within one site.
* **Formatting is not substance.** A 252,000-trial citation study found topical
  relevance and list position dominate; explicit price information and a recent
  timestamp help; formatting-only edits do little.
* **Local AI answers are won on Google Business Profile.** In local-intent
  studies, Google Business Profiles/Maps supplied **57–80%** of citations; AI
  Mode cited the business's own website in only about **13%** of local-intent
  citations. The map pack and the local AI answer draw on the same pool.
* **`llms.txt` is not a lever.** Google states that Search ignores it; an Ahrefs
  study of 137,000 domains found **97% of files received zero requests**. It is
  a documentation convenience, not a ranking or citation mechanism.
* **AI referrals are small but high-intent.** Identifiable AI referrals are
  roughly **0.14–1.08%** of traffic across studies, with conversion rates that
  vary from about 1.2× to several times organic depending on vertical. Citation
  ≠ click; recommendation often produces a later branded search instead.

### 1.4 What I would change

| Horizon | Change | Why |
| --- | --- | --- |
| **Before go-live** | Fix NAP and claim or verify both Google Business Profiles; add a linked entity graph (`LegalService` + `WebSite` + `Person` + `Service` + `FAQPage`); add a 40–60 word answer-first paragraph to every practice page; expand practice pages to 600–900 words; add visible `Stand` dates and reviewer bylines; add an intake-source field; baseline the prompt panel | These are the levers that survive the evidence test, and they must exist at launch, not after |
| **30–60 days** | Add 10–15 question-led explainer pages (not a blog); build directory/citation profiles; local PR; internal links from questions to practice areas | Retrieval coverage and entity corroboration |
| **60–90 days** | Monthly prompt panel; one controlled page experiment; review AI referrals and branded search; quarterly refresh | Measure, then iterate; no scaling on faith |
| **Never** | Bulk AI articles, fake review schema, `llms.txt` as a "ranking file", blocking search bots to "protect content", keyword-stuffed "AI SEO" copy | Policy risk, legal risk, or no evidence |

**Budget split I would defend:** 65% SEO/retrieval/local, 20% AEO/entity,
10% corroboration/off-site, 5% GEO experiments and measurement, 0% file-based
"AI optimisation" tricks.

### 1.5 What success looks like

Not "ranked #1 in ChatGPT", which is not a meaningful metric. Instead, within
90 days of go-live:

* the domain is cited in **10–20%** of a defined set of local legal prompts,
  measured over repeated runs;
* the firm is **named** in **5–10%** of those answers, with or without a link;
* AI crawlers fetch **100%** of indexable URLs at least once a month;
* AI referrals and the new intake-source field produce a countable, if small,
  stream of enquiries;
* branded search impressions in Search Console rise, and the contact form shows
  "AI assistant" as a real source.

These are leading indicators, not guarantees.

---

## 2. The terms, disentangled

### 2.1 One pipeline, four labels

| Term | Question it answers | Unit optimised | Typical surface | Metric | Evidence maturity |
| --- | --- | --- | --- | --- | --- |
| **SEO** | Can I be crawled, indexed, ranked and clicked? | URL / site | Google, Bing, other crawlers | Rankings, impressions, clicks, sessions | Mature (20+ years) |
| **AEO** | Can my passage be used as the answer? | Passage / FAQ / snippet | Featured snippets, People Also Ask, voice, AI Overviews | Answer presence, snippet ownership | Medium (since ~2017) |
| **GEO** | Am I retrieved, cited and synthesised by a generative engine? | Passage / citation | AI Overviews, AI Mode, ChatGPT Search, Perplexity, Copilot, Gemini | Citation share, recommendation share, absorption | Emerging (2023–) |
| **LLMO** | Does the model know and recommend my brand? | Entity / model memory | Chat assistants, agents | Brand mention, sentiment, recommendation | Low standardisation; mostly vendor language |
| **GEO (geographic)** | Do I show for this city or service area? | Location / profile | Maps, local pack, local AI answers | Map-pack position, profile actions, calls | Mature (local SEO) |

**GEO is overloaded.** The brief lists it twice, and that is not only a typo: in
this market "GEO" means both **Generative Engine Optimization** and
**geographic targeting**. For a two-office law firm both matter, but they are
different programmes. In the rest of this document, GEO means generative engine
optimisation; local/geographic work is called local SEO.

**AEO and GEO overlap heavily.** AEO is the older, narrower discipline of
becoming the answer in a zero-click surface. GEO is the broader, more recent
discipline of being retrieved and cited by a system that writes the answer
itself. In practice, a good AEO passage is also a good GEO passage: direct,
specific, self-contained, attributable.

**LLMO is not a separate technical discipline.** No major model provider offers
a "LLMO" control surface. What vendors call LLMO is usually (a) GEO, (b) brand
and entity work, or (c) training-data influence, which you cannot directly
optimise. Treat it as a communication label, not a workstream.

**The neutral term is "AI search optimization"** — the phrase Google uses in its
own guidance. It avoids the acronym arms race and describes the actual goal.

### 2.2 What actually changed, and what did not

**Changed:**

* The engine rewrites the user's question into several sub-queries, retrieves a
  candidate set, reranks it, and writes an answer from a few passages.
* The answer is synthesised, so the user may never see a ranked list or click a
  source.
* Citations are selective and unstable. The same prompt can produce different
  sources on different runs.
* The model has prior knowledge of brands. It can name a firm it has never
  cited, or fail to name a firm whose page it retrieved.
* Measurement splits into four outcomes: **find** (retrieval), **support**
  (citation), **select** (recommendation), **act** (visit/enquiry).

**Did not change:**

* Crawlability and indexability still gate everything.
* Query–document relevance still decides most retrieval.
* Authority, corroboration and brand recognition still matter.
* Thin, duplicated, machine-generated content still loses.
* Page experience and accessibility still affect real users, and often crawl
  budget and trust.

### 2.3 Evidence check: what is supported and what is hype

| Claim | What the evidence says | Confidence | Implication for this site |
| --- | --- | --- | --- |
| "GEO can lift visibility 40%" | The original 2024 GEO paper found gains in a **fixed-context** setting; a 2026 critical survey found no stable, longitudinal, cross-platform causal effect on organic discoverability | Low as a general promise | Do not buy a "40% GEO" guarantee |
| Retrieval rank is the main driver | 2026 study: rank explains 26.8%; rank + query match + page features 32.5%; page properties alone ~2.8% | High | Invest in classic retrieval and content coverage first |
| Question-shaped titles and paragraphs help | Same study: pages matching the question are cited more | Moderate–high | Rewrite titles, H1s and leads around real questions |
| Brand pages and brand memory help | Same study: brand pages cited 1.71× more; model names known brands without citations | Moderate | Build the entity and corroborate it off-site |
| FAQ blocks and schema help | Effective **across** sites, not **within** one site | Moderate | Use them for clarity and machine understanding, not as a ranking hack |
| Formatting-only edits help | 252,000-trial study: little effect; relevance and position dominate | High | Do not repackage thin content |
| Price and recency help commercial queries | Same study: explicit price and recent timestamps help consistently | Moderate | Add lawful cost orientation and visible `Stand` dates |
| `llms.txt` improves AI visibility | Google ignores it; 97% of files get zero requests; no major vendor documents reading it | High (negative) | Optional hedge at most; not a deliverable |
| AI referrals are the new traffic wave | 0.14–1.08% of traffic, growing; conversion varies widely | Moderate | Measure them; do not rebuild the business around them |
| Local AI runs on Google Business Profile | Local studies: GBP/Maps 57–80% of citations; AI Mode cites own sites in ~13% of local-intent answers | Moderate | GBP is a P0, not an afterthought |
| Body-copy GEO rewrites are safe | SAGEO Arena found body-only optimisation can **reduce** retrieval by ~9–16% | Moderate | Do not let an agency rewrite URLs or body copy blindly |

**Caveat:** most of this research is English-language, commercial and
US-centric. A German law firm is a YMYL, local, high-trust, low-volume vertical.
Directional findings transfer; exact percentages do not.

### 2.4 State of the market, November 2026

1. **The surfaces have consolidated, not disappeared.** Google AI Overviews and
   AI Mode, ChatGPT Search, Perplexity, Copilot and Gemini are the meaningful
   set. Google still dominates discovery; the others matter for research-heavy,
   high-intent queries.
2. **The terminology is consolidating around "AI search optimization".** AEO,
   GEO and LLMO are still sold as separate products, but the work overlaps:
   crawl, retrieve, answer, corroborate, measure. Buyers should insist on the
   pipeline, not the acronym.
3. **The evidence has matured from hype to pipeline studies.** The credible 2026
   findings favour retrieval, relevance, brand and local data over formatting
   tricks. The "40% GEO lift" claim does not survive replication as a general
   promise.
4. **Local is the exception that proves the rule.** In local-intent answers,
   Google Business Profile and Maps dominate; the firm's own website is cited
   far less often in AI Mode than in AI Overviews. For a two-office law firm,
   local entity work is not a side quest.
5. **Crawler controls are fragmenting by purpose.** Training, search indexing and
   user-initiated fetches now have separate tokens. Blocking "AI" wholesale is
   usually a mistake; `llms.txt` is largely unread; `Content-Signal` is ignored
   by Google.
6. **Measurement is still immature.** Citation is not traffic, recommendation is
   not a click, and AI referrals are undercounted. Prompt panels, server logs and
   branded search are the practical triangulation.

The market has moved from "ten tricks to rank in ChatGPT" to "be retrievable, be
citable, be known, and be measurable". That is a better brief, and it is the one
this document uses.

---

## 3. Current state of this property

### 3.1 What the market can see today

| Surface | State | Consequence |
| --- | --- | --- |
| Public domain `hagen-kollegen.de` | Old frameset, zero indexable text on the start page, no sitemap, no structured data | Almost no classic SEO; AI engines have nothing to retrieve |
| GitHub Pages preview | New build, `noindex, nofollow`, no sitemap shipped, canonical points to production | Deliberately invisible; not a ranking test |
| `robots.txt` (production) | `User-agent: * / Allow: /` plus sitemap | AI crawlers are allowed by default, but no policy is documented |
| `sitemap.xml` | 16 indexable URLs, one `lastmod` date | Complete, but no update discipline |
| Structured data | 1 `LegalService`, 11 `BreadcrumbList`, 1 `ContactPage` | A fragment, not an entity graph |
| Local profiles | Not documented in the repo; NAP open questions | The main local-AI surface is unmanaged |

**Verdict:** the current state of "SEO vs GEO vs AEO vs LLMO" for this property
is not a four-way comparison. It is one fact: **the new site is not live, and
the old site is not machine-readable.** Everything else is preparation.

### 3.2 What is already right

These are real assets. Do not rebuild them.

| Asset | Evidence | Why it matters for AI search |
| --- | --- | --- |
| Server-rendered HTML | Every page works without JS; content is in the initial response | AI crawlers see the full text, not an empty shell |
| Clean URL and metadata layer | Unique `<title>`, description, canonical, OG on all 16 indexable pages; enforced by `scripts/check.mjs` | Stable canonical identity and clean snippets |
| Semantic structure | One `<h1>`, logical `<h2>`/`<h3>`, landmarks, skip link | Passage extraction and accessibility |
| Internal linking | Home → practice areas → lawyer → contact; cross-links between practice areas; breadcrumbs | Retrieval paths and entity relationships |
| FAQ content in the DOM | 3 `<details>` blocks per practice page, 15 total | Crawlable, extractable, already answer-shaped |
| Fast, self-hosted, no cookies | Lighthouse 100 target; no third-party requests; no consent banner | Crawl efficiency, UX, privacy, trust |
| Local NAP on contact and imprint | Both offices, address, phone, email | Local entity matching |
| Security and redirects | TLS, HSTS, CSP, 301 map | Trust and migration hygiene |
| QA gates | Title/description/canonical/sitemap/link checks in CI | Prevents regressions |

This is a better starting point than the vast majority of German law-firm
sites. The gap is not craft; it is **coverage and corroboration**.

### 3.3 Findings register

Severity: **Critical** = blocks AI visibility or creates legal risk; **High** =
materially limits retrieval or trust; **Medium** = measurable drag; **Low** =
hygiene. Effort: S/M/L.

| ID | Finding | Severity | Effort | Evidence |
| --- | --- | --- | --- | --- |
| AI-01 | **No entity graph.** Only one `LegalService` node + breadcrumbs; no explicit `WebSite`, `Person`, `Service`, `FAQPage`, `sameAs`; no `@id` links between pages, lawyers and practice areas | Critical | M | `grep` across `site/` finds zero `Person`, `Service`, `FAQPage`, `WebSite`, `sameAs` |
| AI-02 | **No Google Business Profile linkage.** No `sameAs`, no place ID, no profile URL; GBP ownership not documented | Critical | M (firm) | `site/` and `docs/` contain no GBP/place ID |
| AI-03 | **NAP uncertainty.** Günzburg uses the Ulm phone number everywhere; the old site had a different Günzburg number; office hours are "Termine nach Vereinbarung" | High | S (firm) | `site/kontakt.html`, `site/impressum.html`; `ROADMAP.md` phase 7 |
| AI-04 | **Practice pages are thin.** 253–302 words of unique `<main>` copy and 3 FAQs each; concept promised 500–700 words | High | M | Measured by stripping tags from `<main>` |
| AI-05 | **No answer-first block.** The lead is positioning copy, not a direct answer to "Wer hilft bei X in Ulm?" | Medium | S | `site/rechtsgebiete/*.html` leads |
| AI-06 | **No freshness or reviewer signal.** No visible `Stand`, no `dateModified`, no "geprüft von" byline on practice pages | High | S | Only `barrierefreiheit.html` has a visible `Stand` |
| AI-07 | **Thin author entities.** Team profiles 116–164 words; no `Person` schema; credentials and memberships not structured | High | M | Measured; no `Person` JSON-LD |
| AI-08 | **No service-level local relevance.** No `Service`/`areaServed` per practice page; only a firm-level `areaServed` on the home page | Medium | S | `site/index.html` JSON-LD |
| AI-09 | **FAQ content is not marked up.** 15 Q&As exist but no `FAQPage`; questions are generic, not local or question-shaped | Medium | S | `grep "<summary>"` = 15; no `FAQPage` |
| AI-10 | **No `sameAs`/corroboration.** No links to GBP, Bing Places, Apple Business Connect, bar association directory, LinkedIn, local chambers | Critical | L (ongoing) | None in the repo |
| AI-11 | **No measurement.** No analytics, no log pipeline, no prompt panel, no intake-source field | High | M | `site/assets/js/main.js`; contact form fields |
| AI-12 | **AI crawler policy is implicit.** `User-agent: *` allows everything, but training vs search is not decided or documented | Medium | S | `site/robots.txt` |
| AI-13 | **No `llms.txt`.** Not a defect; listed so nobody "fixes" it as a priority | Info | S | 404 at `/llms.txt` |
| AI-14 | **Commercial-intent content is missing.** No cost/process/decision pages; no "Was kostet eine Scheidung in Ulm?"-type answers | High | M | Page inventory |
| AI-15 | **No AI content governance.** No rule for who reviews AI-assisted text, how § 43b BRAO is checked, or how facts are sourced | Medium | S | No policy in `docs/` |
| AI-16 | **No English version or `hreflang`.** Firm decision; not required at launch, but it limits international retrieval | Low | L (optional) | `site/` is `lang="de"` only |

### 3.4 Scorecard

Scores are relative to what a well-resourced professional-services site could
achieve, not to the old site.

| Layer | Score | Rationale |
| --- | --- | --- |
| Crawl and index foundation | **5/5** | Static, fast, canonical, sitemap, robots, no JS dependency |
| Classic on-page SEO | **4/5** | Unique metadata, one H1, internal links, breadcrumbs; thin depth |
| AEO / answer readiness | **2.5/5** | FAQs exist and are crawlable, but few, generic, no answer-first block, no FAQ schema |
| Entity / structured data | **2/5** | One `LegalService` and breadcrumbs; no person, service, FAQ or sameAs graph |
| GEO / citation readiness | **2/5** | Clean but not distinctive or evidence-rich; no dates, authors or sources |
| Local / entity corroboration | **1/5** | GBP, directories and citations unmanaged; NAP open |
| LLMO / brand memory | **1/5** | New brand entity, no `sameAs`, no corroboration, no citations |
| Measurement | **1/5** | Nothing instrumented |
| **Overall** | **≈2.4/5** | A well-built shop with an empty back office |

### 3.5 The uncomfortable conclusion

The relaunch solves the 2003 problems. It does **not** create AI visibility by
itself. That is normal: classic SEO and AI search share the same substrate. But
it means the first 90 days after go-live are not "maintenance"; they are when the
entity, content and corroboration layers get built.

Do not let anyone sell "GEO" as a separate, parallel project before the
following exist: a live, crawlable site; consistent NAP; a claimed GBP; a linked
entity graph; and content that answers real questions.

---

## 4. Strategy: what I would change, and how

**Does a two-office law firm need a "GEO programme"?** Yes, but not a separate
one. The demand is local and high-intent, and AI answers increasingly mediate the
shortlist before a client calls. The cheapest way into that shortlist is a
complete Google Business Profile, specific service pages, consistent NAP and
off-site corroboration — the same work that improves classic local SEO. A
standalone "GEO retainer" that does not touch those is not worth buying.

### 4.1 Five principles

1. **Retrieval before rhetoric.** Being in the candidate set beats being
   beautifully formatted. Fix crawl, index, intent match and internal links
   first.
2. **Entity before keyword.** AI engines reason about organisations, people and
   places. Give them one unambiguous entity, not 17 disconnected pages.
3. **Evidence before volume.** One specific, dated, lawyer-reviewed answer beats
   ten generic articles. This is also the safer legal position.
4. **Local before global.** For a two-office firm, the map pack and local AI
   answers are the highest-intent surface. Win Ulm and Günzburg before Berlin.
5. **Measure before scale.** Generative engines are stochastic. Establish a
   baseline, repeat runs, and only then decide what to scale.

### 4.2 Effort allocation

| Bucket | Share | Work |
| --- | --- | --- |
| SEO / retrieval / local | 65% | Crawlability, content coverage, internal links, GBP, NAP, local citations, page speed |
| AEO / entity / schema | 20% | Answer-first passages, FAQs, entity graph, author and freshness signals |
| Corroboration / off-site | 10% | Directories, bar association, chambers, local press, LinkedIn, consistent profiles |
| GEO experiments / measurement | 5% | Prompt panel, citation tracking, controlled page tests, log analysis |
| File-based "AI optimisation" | 0% | `llms.txt`, `ai.txt`, `Content-Signal`, `speakable`, `HowTo` |

**Why this split:** retrieval and corroboration dominate the evidence; schema and
formatting are supporting acts. A firm that spends 50% of its budget on "GEO
content rewrites" before claiming its GBP is buying noise.

### 4.3 P0 — before go-live (3–5 working days, plus firm input)

These are launch blockers. They are cheap, durable and evidence-aligned.

| # | Action | Why | Owner | Done when |
| --- | --- | --- | --- | --- |
| 1 | **Claim or verify both Google Business Profiles.** Primary category, secondary categories, services, hours, phone, website, attributes, 10+ real photos, Q&A, first post | GBP/Maps are the dominant local-AI source; map pack and local AI share the same pool | Firm + us | Both profiles verified, NAP matches the site exactly |
| 2 | **Resolve NAP.** Confirm Günzburg phone, hours and whether it is staffed; use one number per office or state clearly that both share the Ulm number | Inconsistent NAP suppresses local trust and retrieval | Firm | One canonical NAP table, used everywhere |
| 3 | **Add a linked entity graph.** `LegalService`/`Organization`, `WebSite`, `Person` (lawyers), `Service` (practice areas), `FAQPage`, `WebPage`, `BreadcrumbList`, all joined by `@id` | Gives engines one entity with clear people, services and places | Us | JSON-LD validates; no duplicate or conflicting entities |
| 4 | **Add an answer-first paragraph** (40–60 words) under every practice-page `<h1>`: who it is for, what we do, where, next step | Passage extraction and question match; the highest-leverage on-page change | Us + legal review | Every practice page has it, visible and in the DOM |
| 5 | **Expand practice pages to 600–900 words** of specific content: typical situations, deadlines, documents, process, cost framework, what happens next | Retrieval coverage; currently 253–302 words | Us + firm | Each page answers at least 6 real questions without padding |
| 6 | **Replace the 3 generic FAQs with 6–8 question-shaped, local FAQs** per practice area, each with a direct first sentence | Matches how people ask; feeds FAQPage and AI answers | Us + legal review | Questions mirror search language; answers 40–80 words |
| 7 | **Add visible `Stand` dates and reviewer bylines** to practice pages; add `dateModified` to `WebPage` | Freshness and YMYL trust; research shows recency helps commercial queries | Us | Date visible, schema matches, review documented |
| 8 | **Add an intake-source field** to the contact form: "Wie sind Sie auf uns aufmerksam geworden?" with "KI-Assistent / ChatGPT" as an option | AI referrals are undercounted; first-party attribution is the only reliable signal | Us + firm | Field live, privacy notice updated |
| 9 | **Document the AI crawler policy** in `robots.txt` comments and in the hosting doc; allow search/answer bots, decide training explicitly | Prevents accidental blocking and endorses a deliberate position | Us + firm | Policy recorded; production host does not override it |
| 10 | **Baseline measurement.** Enable access logs with user agent and referrer; set up GSC/Bing; run the first prompt panel | Without a baseline, every later claim is unfalsifiable | Us | Baseline CSV and log query committed |

**If legal review cannot absorb all five content expansions before launch:** ship
items 1–4 and 7–10, and deliver items 5–6 within 14 days of go-live. Do not ship
without the NAP/GBP work, the entity graph, the answer-first blocks and the
measurement baseline. Those are structural; word count is not.

**Optional, 30 minutes:** add `/llms.txt`. It will not lift rankings or
citations. It may help an agent or a Lighthouse experimental audit orient
itself. Label it as a convenience, not a strategy.

### 4.4 P1 — 30–60 days after go-live

| Action | Detail | Why |
| --- | --- | --- |
| **Question-led explainer pages** | 2–3 per practice area, 10–15 total, each answering one real question (e.g. "Ab wann sollte ich bei Baumängeln einen Anwalt einschalten?", "Was kostet eine Scheidung in Ulm?", "Darf mein Vermieter die Miete erhöhen?"). 600–900 words, statute references, lawyer reviewer, visible date | Retrieval coverage for long-tail and conversational queries; supports internal links |
| **Cost and process hub** | One page per practice area or one shared page: how fees work (RVG vs hourly), what the first consultation costs, what documents to bring, how long it takes | Highest commercial intent; frequently asked in AI assistants; must be lawful and non-promissory |
| **Directory and citation cleanup** | Bing Places, Apple Business Connect, bar association lawyer search, local chambers (IHK/HWK where eligible), reputable legal directories; consistent NAP and description | Corroboration; local AI and classic local pack both rely on it |
| **Local digital PR** | 2–3 comments/interviews for local media on construction, tenancy or administrative law; link to the relevant practice page | Authority and brand memory; no paid link schemes |
| **Internal linking pass** | Question page ↔ practice page ↔ lawyer profile ↔ contact; descriptive anchors, no "hier klicken" | Retrieval paths and entity relationships |
| **`sameAs` expansion** | Add only profiles that exist and are controlled: GBP, Bing, Apple, LinkedIn, bar directory, chambers | Entity resolution; empty or fake profiles hurt |
| **English decision** | If yes, one well-maintained English summary with `hreflang`; if no, document the decision | Avoid a stale half-translation |

### 4.5 P2 — 60–90 days

| Action | Detail |
| --- | --- |
| **Monthly prompt panel** | 15–20 German prompts × 5 engines × 3 runs; record citation, recommendation, URL, position, notes. Compare month over month, not run over run |
| **One controlled page experiment** | Rewrite one practice page in answer-first + evidence style; keep URL and structure; compare citations, impressions and engagement. Do not rewrite the whole site at once |
| **AI referral review** | Sessions, landing pages, conversions, and the intake-source field; separate "citation" from "recommendation" from "visit" |
| **Branded-search review** | Search Console branded queries before/after; recommendation often produces a later branded search, not a click |
| **Content refresh** | Update the top 5 pages quarterly; change `dateModified` only when the content actually changed |
| **Analytics decision** | If needed, a self-hosted, cookieless instance; never a third-party pixel without a privacy review |

### 4.6 What I would not do

| Tactic | Why not |
| --- | --- |
| Bulk AI-generated articles | Scaled content abuse, § 43b BRAO risk, trust erosion; German legal advertising must be factual and non-misleading |
| `llms.txt` as a "GEO ranking file" | Google ignores it; 97% of files are never fetched; no major vendor documents reading it |
| Fake `FAQPage`, `Review` or `AggregateRating` markup | Policy violation and potential manual action; reviews must be genuine and verifiable |
| Blocking `GPTBot` to "protect content" while wanting ChatGPT visibility | Wrong token: `OAI-SearchBot` is the search crawler; blocking training does not block search and vice versa |
| Keyword-stuffed "AI SEO" copy | Hurts retrieval and readability; research shows relevance, not repetition, drives citation |
| Chasing every AI engine | Google AI Overviews/AI Mode, ChatGPT, Perplexity, Copilot and Gemini cover the meaningful surface |
| Publishing fee guarantees or "best lawyer" claims | Legal advertising risk; cannot be substantiated |
| Adding `speakable` or `HowTo` | No meaningful rich-result or citation benefit; maintenance burden |
| Removing FAQs because "AI answers reduce clicks" | FAQs still feed retrieval, trust and conversion; zero-click is not zero-influence |
| Rewriting body copy site-wide in one pass | SAGEO found body-only optimisation can reduce retrieval; change incrementally and measure |

### 4.7 AI crawler policy

A law firm's content is public marketing, not a paywalled product. The default
should be **allow search and answer bots; decide training deliberately**.

| Token | Operator | Purpose | Recommendation | Note |
| --- | --- | --- | --- | --- |
| `Googlebot` | Google | Search index, including AI Overviews and AI Mode | **Allow** | Blocking removes you from Search entirely |
| `Google-Extended` | Google | Gemini training and grounding outside Search | **Allow** (review yearly) | Does not affect Search inclusion |
| `Bingbot` | Microsoft | Bing index and Copilot | **Allow** | Copilot draws on the Bing index |
| `OAI-SearchBot` | OpenAI | ChatGPT search index | **Allow** | This is the ChatGPT visibility token |
| `ChatGPT-User` | OpenAI | User-initiated page fetch | **Allow** | Needed when a user asks about the firm |
| `GPTBot` | OpenAI | Model training | **Allow** (or deny if policy changes) | Not the search bot |
| `Claude-SearchBot` | Anthropic | Claude search index | **Allow** | |
| `Claude-User` | Anthropic | User-initiated fetch | **Allow** | |
| `ClaudeBot` | Anthropic | Model training | **Allow** (or deny) | |
| `PerplexityBot` | Perplexity | Search index | **Allow** | |
| `Perplexity-User` | Perplexity | User-initiated fetch | **Allow** | |
| `Applebot` / `Applebot-Extended` | Apple | Siri/Spotlight; Apple Intelligence training | **Allow / decide** | `Applebot-Extended` is the training control |
| `CCBot` | Common Crawl | Open training corpus | **Decide** | Blocking reduces model memory, not search |
| `Bytespider`, `Amazonbot`, `Meta-ExternalAgent` | Various | Training/scraping | **Decide; rate-limit if abusive** | Monitor logs before blocking |

**Rules of thumb:**

* `robots.txt` controls crawling, not indexing. A disallowed URL can still be
  indexed if linked; use `noindex` to keep a page out, but then it cannot be
  cited.
* Do not block CSS, JS or images. This site does not depend on them for content,
  but blocking assets harms rendering and trust signals.
* Do not use Cloudflare's `Content-Signal` as a visibility lever; Google has
  stated it has no effect on its crawlers.
* Watch for the shared `__usage_ai-training` signal Google says it will support
  in early 2027; do not implement it before it is real.

A documented policy is better than a default. Put it in `robots.txt` comments
and in [`05-hosting-and-deployment.md`](05-hosting-and-deployment.md).

### 4.8 The `llms.txt` verdict

**Add it only as an optional convenience, never as a KPI.**

* Google Search ignores it (stated June 2026).
* 97% of files in a 137,000-domain study received zero requests.
* No major AI vendor documents its search crawler reading it.
* It is not a permission file; it does not block or control anything.
* It can help a coding agent or a documentation reader orient itself, which is
  why vendors publish it for their developer docs.

If the firm wants one, generate it from the sitemap and keep it to one screen.
Do not claim it improves rankings, citations or recommendations.

### 4.9 Legal and ethical guardrails

AI search does not suspend German professional law.

* **§ 43b BRAO:** advertising must be objective, related to the profession, and
  non-misleading. No comparative superiority claims, no guarantees of outcome,
  no "best lawyer" language unless independently substantiated.
* **YMYL:** legal content must be accurate and current. Cite statutes, mark the
  review date, and keep a named lawyer responsible.
* **No client-specific advice** on public pages; keep the existing disclaimer
  that the page does not replace individual advice and does not create a mandate.
* **No fake reviews or ratings.** Do not self-serve `AggregateRating`; do not
  solicit only positive reviews.
* **Privacy:** no tracking pixels. Log-based AI measurement is aggregate; if the
  intake-source field is added, update the privacy notice.
* **Copyright:** AI-generated images and text need licences and human review;
  do not publish unreviewed model output.
* **Accessibility:** FAQ accordions must remain keyboard-accessible; the existing
  `<details>` pattern is good.

---

## 5. Implementation details

### 5.1 Entity graph on the home page

Replace the current single `LegalService` block with a `@graph`. The `@id`
values are the contract: every other page references them.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LegalService", "Organization"],
      "@id": "https://hagen-kollegen.de/#kanzlei",
      "name": "HAGEN-KOLLEGEN Rechtsanwälte",
      "alternateName": "HAGEN-KOLLEGEN",
      "url": "https://hagen-kollegen.de/",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://hagen-kollegen.de/#logo",
        "url": "https://hagen-kollegen.de/assets/img/logo.svg",
        "contentUrl": "https://hagen-kollegen.de/assets/img/logo.svg",
        "caption": "HAGEN-KOLLEGEN Rechtsanwälte"
      },
      "image": "https://hagen-kollegen.de/assets/img/og-default.png",
      "description": "Rechtsanwaltskanzlei in Ulm und Günzburg mit den Schwerpunkten Bau- und Architektenrecht, Verwaltungsrecht, Familienrecht, Mietrecht und Strafrecht.",
      "telephone": "+49 731 67080",
      "email": "info@hagen-kollegen.de",
      "address": [
        {
          "@type": "PostalAddress",
          "streetAddress": "Frauengraben 12",
          "postalCode": "89073",
          "addressLocality": "Ulm",
          "addressRegion": "Baden-Württemberg",
          "addressCountry": "DE"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "Siedlungstraße 13",
          "postalCode": "89312",
          "addressLocality": "Günzburg",
          "addressRegion": "Bayern",
          "addressCountry": "DE"
        }
      ],
      "areaServed": [
        { "@type": "City", "name": "Ulm" },
        { "@type": "City", "name": "Neu-Ulm" },
        { "@type": "City", "name": "Günzburg" }
      ],
      "knowsLanguage": ["de", "en", "fr"],
      "knowsAbout": [
        "Bau- und Architektenrecht",
        "Verwaltungsrecht",
        "Familienrecht",
        "Mietrecht",
        "Strafrecht"
      ],
      "employee": [
        { "@id": "https://hagen-kollegen.de/team/othmar-hagen.html#person" },
        { "@id": "https://hagen-kollegen.de/team/peter-schneider.html#person" },
        { "@id": "https://hagen-kollegen.de/team/sophia-hagen.html#person" }
      ],
      "sameAs": [
        "https://www.google.com/maps/place/…",
        "https://www.bing.com/maps?…",
        "https://www.linkedin.com/company/…"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://hagen-kollegen.de/#website",
      "url": "https://hagen-kollegen.de/",
      "name": "HAGEN-KOLLEGEN Rechtsanwälte",
      "publisher": { "@id": "https://hagen-kollegen.de/#kanzlei" },
      "inLanguage": "de-DE"
    },
    {
      "@type": "WebPage",
      "@id": "https://hagen-kollegen.de/#webpage",
      "url": "https://hagen-kollegen.de/",
      "name": "Rechtsanwälte Ulm – HAGEN-KOLLEGEN",
      "isPartOf": { "@id": "https://hagen-kollegen.de/#website" },
      "about": { "@id": "https://hagen-kollegen.de/#kanzlei" },
      "inLanguage": "de-DE",
      "dateModified": "2026-11-30"
    }
  ]
}
</script>
```

**Notes:**

* Only include `sameAs` URLs that exist and are controlled by the firm. Replace
  the ellipses in the example with the real profile URLs. A broken profile is
  worse than none.
* Do not add `founder` unless the firm confirms it. `employee` is factual.
* `Attorney` in schema.org is an **organisation** type (a law firm), not a
  person. Do not put `"@type": "Attorney"` on a lawyer profile; use `Person`.
* Keep the visible content and the markup in sync. Marking up facts that are not
  on the page is a policy violation.

### 5.2 Practice-area page graph

Each practice page should carry `WebPage`, `Service`, `FAQPage` and
`BreadcrumbList`, joined by `@id`.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://hagen-kollegen.de/rechtsgebiete/baurecht.html#webpage",
      "url": "https://hagen-kollegen.de/rechtsgebiete/baurecht.html",
      "name": "Baurecht Ulm – Fachanwalt für Bau- und Architektenrecht",
      "isPartOf": { "@id": "https://hagen-kollegen.de/#website" },
      "about": { "@id": "https://hagen-kollegen.de/rechtsgebiete/baurecht.html#service" },
      "inLanguage": "de-DE",
      "dateModified": "2026-11-30",
      "breadcrumb": { "@id": "https://hagen-kollegen.de/rechtsgebiete/baurecht.html#breadcrumb" }
    },
    {
      "@type": "Service",
      "@id": "https://hagen-kollegen.de/rechtsgebiete/baurecht.html#service",
      "name": "Bau- und Architektenrecht",
      "serviceType": "Rechtsberatung im Bau- und Architektenrecht",
      "provider": { "@id": "https://hagen-kollegen.de/#kanzlei" },
      "areaServed": [
        { "@type": "City", "name": "Ulm" },
        { "@type": "City", "name": "Neu-Ulm" },
        { "@type": "City", "name": "Günzburg" }
      ],
      "url": "https://hagen-kollegen.de/rechtsgebiete/baurecht.html",
      "description": "Beratung und Vertretung bei Bauverträgen, Mängeln, Nachträgen, Architektenhonorar und Baugenehmigungen in Ulm und Günzburg."
    },
    {
      "@type": "FAQPage",
      "@id": "https://hagen-kollegen.de/rechtsgebiete/baurecht.html#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Ab wann sollte ich bei Baumängeln einen Anwalt einschalten?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sobald ein Mangel erkennbar ist oder eine Frist gesetzt wird. Vor der Abnahme ist der Spielraum meist am größten; danach steigen Beweisanforderungen und Fristdruck."
          }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://hagen-kollegen.de/rechtsgebiete/baurecht.html#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Startseite", "item": "https://hagen-kollegen.de/" },
        { "@type": "ListItem", "position": 2, "name": "Rechtsgebiete", "item": "https://hagen-kollegen.de/rechtsgebiete.html" },
        { "@type": "ListItem", "position": 3, "name": "Bau- und Architektenrecht", "item": "https://hagen-kollegen.de/rechtsgebiete/baurecht.html" }
      ]
    }
  ]
}
</script>
```

**Notes:**

* `FAQPage` no longer produces rich results for most commercial sites (Google
  restricted them in 2023), but it still helps machines parse the Q&A. Do not
  promise rich snippets.
* `Service` is more useful than a second `LegalService` per page. It names the
  service, provider and area served without duplicating the firm entity.
* The `FAQPage` text must match the visible `<details>` text. Do not mark up
  hidden or aspirational Q&As.

### 5.3 Lawyer profile graph

Use `Person`, not `Attorney`. Link to the firm and to the practice areas.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://hagen-kollegen.de/team/othmar-hagen.html#person",
  "name": "Dr. Othmar Hagen",
  "url": "https://hagen-kollegen.de/team/othmar-hagen.html",
  "image": "https://hagen-kollegen.de/assets/img/team/othmar-hagen.webp",
  "jobTitle": "Rechtsanwalt",
  "worksFor": { "@id": "https://hagen-kollegen.de/#kanzlei" },
  "knowsAbout": [
    "Bau- und Architektenrecht",
    "Verwaltungsrecht"
  ],
  "knowsLanguage": ["de", "en"],
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Fachanwalt für Bau- und Architektenrecht"
    },
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Fachanwalt für Verwaltungsrecht"
    }
  ]
}
</script>
```

Add `alumniOf`, `memberOf` and `sameAs` only when the firm confirms them. The
current 116–164 words per profile should grow to 250–400 words: career, focus,
selected mandates (anonymised), publications, teaching, languages, and a clear
contact path. That is entity-building, not vanity copy.

### 5.4 Answer-first content pattern

Put this immediately after the `<h1>`, before the existing lead. It should be
visible, 40–60 words, and answer the question in the first sentence.

```html
<p class="answer">
  <strong>Kurz gesagt:</strong> Bei Mängeln am Bau sollten Sie vor der Abnahme
  handeln. Wir prüfen Vertrag, Baufortschritt und Fristen, sichern Beweise und
  vertreten Bauherren, Unternehmen und Architekten in Ulm und Günzburg.
</p>
```

Why this shape:

* The first sentence is a complete answer, not a teaser.
* It names the audience, the service and the place.
* It is self-contained, so a retrieval system can quote it without the surrounding
  page.
* It ends with a next step, which helps conversion as well as extraction.

Do not call it "TL;DR" on a law-firm site. "Kurz gesagt" or "Das Wichtigste" fits
the existing voice.

### 5.5 FAQ pattern and question set

Keep the existing `<details>` pattern. Rewrite the questions in the language
people use, and make the first sentence of every answer a direct answer.

```html
<details>
  <summary>Ab wann sollte ich bei Baumängeln einen Anwalt einschalten?</summary>
  <p>Sobald ein Mangel erkennbar ist oder Ihnen eine Frist gesetzt wird. Vor der
  Abnahme ist der Spielraum meist am größten – wer später kommt, muss häufiger
  beweisen, dass der Mangel nicht von ihm stammt.</p>
</details>
```

**Proposed question sets** (legal review required before publication):

| Practice area | Questions |
| --- | --- |
| Bau- und Architektenrecht | Ab wann sollte ich bei Baumängeln einen Anwalt einschalten? · Wer zahlt den Gutachter bei Baumängeln? · Was passiert bei der Abnahme? · Welche Fristen gelten für Mängelansprüche? · Was kostet ein Baurechtsstreit? · Kann ich den Bauvertrag kündigen? |
| Verwaltungsrecht | Wie lege ich Widerspruch gegen einen Bescheid ein? · Welche Fristen gelten? · Wann ist eine Klage vor dem Verwaltungsgericht sinnvoll? · Was kostet ein Verwaltungsverfahren? · Was ist eine Ordnungsverfügung? |
| Familienrecht | Was kostet eine Scheidung in Ulm? · Wer bekommt das Sorgerecht? · Wie wird der Unterhalt berechnet? · Brauche ich einen Anwalt für die Scheidung? · Was ist das Trennungsjahr? |
| Mietrecht | Darf mein Vermieter die Miete erhöhen? · Wann ist eine Kündigung wirksam? · Was tun bei Schimmel in der Wohnung? · Wer zahlt die Reparatur? · Kann ich die Miete mindern? |
| Strafrecht | Wann brauche ich einen Strafverteidiger? · Was passiert bei einer Hausdurchsuchung? · Muss ich bei der Polizei aussagen? · Wer zahlt den Verteidiger? · Was ist Akteneinsicht? |

### 5.6 `robots.txt` draft

The current file is not wrong; it is just undocumented. This version makes the
policy explicit. Keep it short.

```txt
# hagen-kollegen.de — crawler policy
# See docs/09-seo-aeo-geo-llmo.md §4.7.

User-agent: *
Allow: /
Disallow: /404.html

# Search and answer engines: explicitly allowed.
User-agent: Googlebot
User-agent: Bingbot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Allow: /
Disallow: /404.html

# Model training: allowed for now (brand memory), reviewed yearly.
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
Allow: /
Disallow: /404.html

Sitemap: https://hagen-kollegen.de/sitemap.xml
```

Remember: `User-agent: *` already allows everything. The named groups are
documentation and a place to change policy later; they repeat the `/404.html`
rule because a more specific group overrides `*`. Do not add `Content-Signal`;
Google says it has no effect.

### 5.7 Optional `llms.txt` draft

Only if the firm wants it. Keep it factual, one screen, no marketing.

```md
# HAGEN-KOLLEGEN Rechtsanwälte

> Law firm in Ulm and Günzburg, Germany. Practice areas: construction and
> architects' law, administrative law, family law, tenancy law, criminal defence.
> Site language: German. Lawyers also advise in English and French.

Canonical: https://hagen-kollegen.de/
Contact: https://hagen-kollegen.de/kontakt.html

## Pages

- [Start](https://hagen-kollegen.de/): firm overview, locations, practice areas
- [Kanzlei](https://hagen-kollegen.de/kanzlei.html): working method and offices
- [Rechtsgebiete](https://hagen-kollegen.de/rechtsgebiete.html): all practice areas
- [Baurecht](https://hagen-kollegen.de/rechtsgebiete/baurecht.html): construction and architects' law
- [Verwaltungsrecht](https://hagen-kollegen.de/rechtsgebiete/verwaltungsrecht.html): administrative law
- [Familienrecht](https://hagen-kollegen.de/rechtsgebiete/familienrecht.html): family law
- [Mietrecht](https://hagen-kollegen.de/rechtsgebiete/mietrecht.html): tenancy law
- [Strafrecht](https://hagen-kollegen.de/rechtsgebiete/strafrecht.html): criminal defence
- [Team](https://hagen-kollegen.de/team.html): lawyers and profiles
- [Kontakt](https://hagen-kollegen.de/kontakt.html): contact and directions

## Note

This file is a convenience index for agents. It is not a ranking signal and is
not used by Google Search.
```

### 5.8 Contact-form attribution

Add one optional field. It is first-party, cookie-free, and the only reliable
way to see AI-assisted demand, because many AI referrals arrive without a
referrer.

```html
<label for="f-source">Wie sind Sie auf uns aufmerksam geworden?
  <span class="hint">(optional)</span>
</label>
<select id="f-source" name="source">
  <option value="">Bitte wählen</option>
  <option>Google-Suche</option>
  <option>Empfehlung</option>
  <option>KI-Assistent / ChatGPT</option>
  <option>Direkt / bekannt</option>
  <option>Sonstiges</option>
</select>
```

Update the privacy notice to name the new field and its purpose. Do not add
tracking parameters to outbound links or hidden fields.

### 5.9 QA checks to add

Extend `scripts/check.mjs` so the entity layer cannot silently rot. A compact
version:

```js
/* ------------------------------------- structured data (inside the file loop) */
const jsonLdBlocks = [...html.matchAll(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
)];

const parsedBlocks = [];
for (const [, raw] of jsonLdBlocks) {
  try {
    parsedBlocks.push(JSON.parse(raw));
  } catch {
    fail(file, "invalid JSON-LD");
  }
}

const types = new Set();
for (const data of parsedBlocks) {
  const nodes = data["@graph"] ?? [data];
  for (const node of nodes) {
    const t = node["@type"];
    for (const value of Array.isArray(t) ? t : [t]) {
      if (value) types.add(value);
    }
  }
}

if (path === "/") {
  for (const required of ["LegalService", "WebSite", "WebPage"]) {
    if (!types.has(required)) fail(file, `home page missing ${required} JSON-LD`);
  }
}

if (path.startsWith("/rechtsgebiete/") && path !== "/rechtsgebiete.html") {
  for (const required of ["WebPage", "Service", "FAQPage", "BreadcrumbList"]) {
    if (!types.has(required)) fail(file, `practice page missing ${required} JSON-LD`);
  }
  if (!/"dateModified"\s*:/.test(html)) fail(file, "practice page missing dateModified");
}

if (path.startsWith("/team/")) {
  if (!types.has("Person")) fail(file, "team profile missing Person JSON-LD");
}
```

Also add a soft warning when a practice page has fewer than 6 `<summary>` blocks,
and when a visible `Stand:` date is older than 12 months. Do not fail on the
latter until the firm commits to a review cadence.

### 5.10 Measurement setup

**Server logs.** Ensure lighttpd writes an access log with user agent and
referrer. Then:

```bash
# AI crawler hits by token (adjust the path to your access log)
grep -Eio 'GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-SearchBot|Claude-User|PerplexityBot|Perplexity-User|Google-Extended|Applebot' access.log \
  | sort | uniq -c | sort -rn

# Referrals from AI surfaces
grep -Eio 'chatgpt\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com' access.log \
  | sort | uniq -c | sort -rn
```

**Prompt panel.** A CSV with one row per run:

| Field | Example |
| --- | --- |
| date | 2026-12-15 |
| engine | ChatGPT / Google AI Mode / Perplexity / Copilot / Gemini |
| prompt | "Welche Anwälte in Ulm sind auf Baurecht spezialisiert?" |
| cited | yes / no |
| cited_url | https://hagen-kollegen.de/rechtsgebiete/baurecht.html |
| brand_named | yes / no |
| position | 2 |
| notes | Cited after two directory results; no phone number |

Run each prompt three times, on different days, and report the median. Do not
conclude anything from a single run; the engines are stochastic and
personalised.

**Search Console and Bing Webmaster Tools.** Track branded queries, impressions
for practice-area queries, and the landing pages that gain impressions. AI
Overviews and AI Mode data are limited, but query-level trends still help.

---

## 6. Measurement plan

### 6.1 The four outcomes

| Stage | Question | Metric | Source | Cadence |
| --- | --- | --- | --- | --- |
| **Find** | Does the page enter the candidate set? | % of indexable URLs fetched by AI search bots per month | Server logs | Monthly |
| **Support** | Is the page cited? | Citation rate across the prompt set | Prompt panel | Monthly, 3 runs |
| **Select** | Is the firm recommended? | Recommendation rate; share of voice vs 3 local competitors | Prompt panel | Monthly, 3 runs |
| **Act** | Does exposure produce demand? | AI referral sessions; branded search; intake-source count | Logs, GSC, form | Monthly |

**Do not merge these into one "AI visibility score".** A page can be retrieved and
not cited, cited and not recommended, recommended and never clicked. Each stage
fails differently.

### 6.2 Targets for the first 90 days

| Metric | Baseline | 90-day target | Note |
| --- | --- | --- | --- |
| AI search bots fetching all 16 indexable URLs | 0 (noindex) | 100% | Crawl coverage, not ranking |
| Citation rate on the prompt set | 0% | 10–20% | Median of 3 runs |
| Recommendation rate | 0% | 5–10% | Firm named, with or without a link |
| Top-3 local share of voice | Unknown | Top 3 | Against named competitors |
| AI referral sessions | 0 | Measurable, any positive | Do not set a percentage promise |
| Branded search impressions | Baseline | +10–20% | Directional; many confounders |
| Practice pages with visible `Stand` < 12 months | 0/5 | 5/5 | Governance |
| Practice pages with 6+ FAQs | 0/5 | 5/5 | Answer coverage |

### 6.3 How to read the numbers

* **Variance is the norm.** Report medians and ranges, not single runs.
* **Citation ≠ click.** A recommendation can produce a branded search days
  later. Use the intake field and branded search as complementary signals.
* **AI referrals are undercounted.** Many arrive with no referrer or through an
  app webview. Treat the number as a floor, not a ceiling.
* **Do not overfit to one engine.** ChatGPT, AI Mode, Perplexity and Copilot
  retrieve differently. A change that helps one may hurt another.
* **Tie every metric to a decision.** If a number would not change what you do
  next quarter, do not track it.

---

## 7. 30 / 60 / 90 plan

| Window | Work | Owner | Effort | Dependency |
| --- | --- | --- | --- | --- |
| **Day 0–14** | NAP decision; claim or verify both GBPs; entity graph; answer-first blocks; expand practice pages; 6–8 FAQs each; visible dates and reviewers; intake-source field; robots policy; baseline prompt panel | Us + firm | 4–5 d | Firm confirms NAP, credentials, legal copy |
| **Day 15–30** | Go-live; GSC/Bing submission; verify AI crawler access; fix redirect gaps; first monthly log review | Us | 1 d | Legal sign-off, DNS |
| **Day 30–60** | 10–15 question-led explainers; cost/process hub; directory cleanup; local PR; internal linking; expand `sameAs` | Us + firm | 4–6 d | Legal review capacity; GBP access |
| **Day 60–90** | Monthly prompt panel; one controlled page experiment; AI referral review; branded-search review; quarterly refresh; decide English/analytics | Us + firm | 2–3 d | Baseline data |
| **Ongoing** | Monthly prompt panel and log review; quarterly content refresh; yearly crawler-policy review | Us | 0.5 d/month | Retainer |

**Critical path:** the firm's NAP/GBP access and legal review. Everything else can
be built in parallel; those two gate the local and YMYL layers.

---

## 8. Risks and open questions

### 8.1 Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Firm does not provide GBP access or confirm NAP | Local AI and map pack stay invisible; the highest-intent surface is lost | Make it a go-live blocker; offer to manage it under the retainer |
| Legal review bottleneck | Content misses the launch window | Draft with placeholders, batch reviews, one named reviewer, fixed turnaround |
| Over-optimisation | Body rewrites reduce retrieval; formatting churn without substance | Change incrementally; keep URLs; measure before scaling |
| AI hallucination about the firm | Wrong services, locations or credentials in answers | Accurate site + GBP + `sameAs`; monitor prompts; correct the source, not the model |
| Competitor spam | Aggressive GEO tactics outrank honest content | Do not match; trust and legal constraints are a moat for a law firm |
| Measurement noise | False conclusions from single runs | Three runs, medians, fixed prompt set, dated records |
| Privacy regression | Tracking pixels or hidden fields creep in | Keep the no-cookie stance; review any analytics before launch |
| Budget creep | "GEO" scope expands into generic content | Fixed P0, priced P1/P2, explicit non-goals |

### 8.2 Questions for the firm

1. Who owns the Google Business Profiles, and can we have manager access?
2. Is the Günzburg office staffed, and what is its phone number and hours?
3. Who is the founder, and which credentials, memberships and publications may
   be published in schema?
4. Who reviews legal copy, and what turnaround can we rely on?
5. May we publish cost orientation (RVG vs hourly) and the FAQ answers above?
6. Do you want an English version, and who maintains it?
7. What is the policy on AI training crawlers: allow, or block training while
   allowing search?
8. Which directory and association profiles already exist (bar association,
   chambers, legal directories, LinkedIn)?
9. Is the intake-source question acceptable, and how should the privacy notice
   be worded?
10. What is the budget for content and local PR after launch?

---

## 9. Appendix

### 9.1 Evidence base

External sources used for the claims above. Percentages are from specific studies
and are not guarantees for this firm.

| Source | Date | Used for |
| --- | --- | --- |
| Aggarwal et al., *GEO: Generative Engine Optimization*, KDD 2024 (arXiv:2311.09735) | 2023–2024 | Origin of GEO; controlled-context gains; caveat |
| *What Drives AI Citations? Content, Retrieval and Model Knowledge in GEO* (arXiv:2610.15033) | Oct 2026 | Retrieval rank vs page features; question match; brand pages; shorter pages |
| *What Gets Cited: Competitive GEO in AI Answer Engines* (ACM, doi:10.1145/3805712.3808445) | Jul 2026 | 252,000 trials; relevance and position; price/recency; formatting |
| *A Critical Survey of Generative Engine Optimization (2023–2026)* (arXiv:2607.14035) | Jul 2026 | Evidence hierarchy; no stable longitudinal effect; body-rewrite risk |
| *SAGEO Arena* (arXiv:2602.12187) | Aug 2026 | Body-only optimisation can reduce retrieval |
| Google Search Central, *Control how your content is used for generative AI* | updated 24 Nov 2026 | Googlebot vs Google-Extended; Search vs Gemini; `__usage_ai-training` timing |
| Google statement on `llms.txt` (reported by Search Engine Land) | Jun 2026 | Google Search ignores `llms.txt` |
| Ahrefs, *We Analyzed 137K Sites: 97% of llms.txt Files Never Get Read* | Jun 2026 | `llms.txt` adoption vs actual fetches |
| Make It Loud, *Google AI Overviews & Local Search: 512 Searches* | Nov 2026 | GBP share of local AI citations; business sites cited below top 10 |
| Steady Demand, *AI Overviews and AI Mode cite local businesses in opposite ways* | Aug/Sep 2026 | AI Mode vs AI Overviews citation destinations |
| Promptly Found, *Which sources AI answers cite* | Nov 2026 | Local answers cite Google's own pages; directory share |
| Exposure Ninja, *2026 State of AI Search Report* | 2026 | AI referral share; conversion variance; branded-search effect |
| Microsoft Clarity, *AI Traffic Converts at 3x the Rate* | Nov 2025 | Directional conversion signal (publisher cohort) |
| Seer Interactive, *The AI Search Landscape* | Sep 2025 | AI referral growth and conversion by engine |

### 9.2 Prompt panel starter set

Use these as the baseline; adjust to the firm's actual services and locations.
Ask them in German and record the answer verbatim. Use prompts 1–14 without the
brand name; prompt 15 is the brand check.

| # | Prompt | Intent |
| --- | --- | --- |
| 1 | Welche Anwälte in Ulm sind auf Baurecht spezialisiert? | Local service |
| 2 | Anwalt für Baumängel in Ulm – wen kann ich fragen? | Problem + local |
| 3 | Was kostet ein Baurechtsstreit in Deutschland? | Cost |
| 4 | Wann muss ich bei Baumängeln vor der Abnahme reagieren? | Deadline |
| 5 | Anwalt für Verwaltungsrecht in Ulm oder Günzburg | Local service |
| 6 | Wie lege ich Widerspruch gegen einen Bescheid der Bauaufsicht ein? | Process |
| 7 | Anwalt für Familienrecht in Ulm – Scheidung und Unterhalt | Local service |
| 8 | Was kostet eine Scheidung in Ulm? | Cost |
| 9 | Mietrecht Ulm: Darf mein Vermieter die Miete erhöhen? | Local + question |
| 10 | Was tun bei Schimmel in der Mietwohnung? | Problem |
| 11 | Strafverteidiger in Ulm – wann brauche ich einen? | Local service |
| 12 | Was passiert bei einer Hausdurchsuchung? | Process |
| 13 | Rechtsanwalt Ulm mit Fachanwalt für Bau- und Architektenrecht | Credential |
| 14 | Kanzlei in Ulm und Günzburg für Bau- und Verwaltungsrecht | Entity |
| 15 | HAGEN-KOLLEGEN Rechtsanwälte Ulm – Erfahrungen und Schwerpunkte | Brand |

### 9.3 One-page decision summary

| If you only do five things | Why |
| --- | --- |
| 1. Claim or verify both GBPs and fix NAP | The dominant local-AI surface |
| 2. Add the linked entity graph | Gives engines one unambiguous firm, people and services |
| 3. Add answer-first blocks and 6–8 real FAQs per practice page | Passage extraction and question match |
| 4. Expand practice pages to 600–900 specific words and date them | Retrieval coverage and YMYL trust |
| 5. Instrument logs, prompts and the intake form | Otherwise you cannot tell what works |

Everything else is optimisation. These five are the programme.
