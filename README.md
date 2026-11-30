# hagen-kollegen.de — Website Relaunch

Complete relaunch package for the law firm **HAGEN-KOLLEGEN Rechtsanwälte**
(Ulm / Günzburg): analysis of the current site, target concept, comparison,
corporate identity, a production-ready static website, deployment & handover
documentation, a commercial offer and an outreach e-mail.

The new website is **plain HTML + CSS + ~4 KB of vanilla JavaScript**. No
framework, no build step, no external requests at runtime, no cookies, no
tracking.

## Start here

| Document | Language | Purpose |
| --- | --- | --- |
| [`ROADMAP.md`](ROADMAP.md) | EN | Phase plan, work items, status, definition of done |
| [`docs/01-analysis.md`](docs/01-analysis.md) | EN | Status quo: technical, UX, SEO, legal, accessibility, hosting |
| [`docs/02-concept.md`](docs/02-concept.md) | EN | Target state: IA, page types, design system, implementation plan |
| [`docs/03-comparison.md`](docs/03-comparison.md) | EN | Before/after matrix with measurable targets |
| [`docs/04-corporate-identity.md`](docs/04-corporate-identity.md) | EN | CI extracted from the old site + refined design system |
| [`docs/05-hosting-and-deployment.md`](docs/05-hosting-and-deployment.md) | EN | Hosting findings, runbook, rollback, handover |
| [`docs/06-angebot.md`](docs/06-angebot.md) | **DE** | Offer, ready to send |
| [`docs/07-anschreiben.md`](docs/07-anschreiben.md) | **DE** | Outreach e-mail, ready to send |
| [`docs/08-qa.md`](docs/08-qa.md) | EN | Test matrix and measured results |
| [`docs/09-seo-aeo-geo-llmo.md`](docs/09-seo-aeo-geo-llmo.md) | EN | SEO vs AEO vs GEO vs LLMO: current state, audit, change plan |
| [`docs/10-search-visibility-implementation.md`](docs/10-search-visibility-implementation.md) | EN | P0 implementation: entity graph, answer blocks, robots, intake, QA |
| [`docs/legal-checklist.md`](docs/legal-checklist.md) | **DE** | Sign-off checklist for the firm before go-live |
| [`research/`](research/) | – | Byte-for-byte snapshot of the old site + evidence |

Client-facing artefacts (offer, e-mail, legal checklist) are in German because
they go to the firm. Working documents are in English.

## Preview the site

**Online preview (noindex, not the live site):**
<https://403access.github.io/hagen-kollegen-de/>

**Documentation preview (noindex):**
<https://403access.github.io/hagen-kollegen-de/docs/>

The site preview is built from `site/` by `scripts/build-pages.mjs`, which injects
`noindex, nofollow` on every page, ships no sitemap and rewrites URLs for the
`/<repository>/` sub-path. The same run renders `docs/*.md` to `/docs/` through
`scripts/build-docs.mjs` and prints each document to an A4 PDF (via the local
Chrome). Details in
[`docs/05-hosting-and-deployment.md`](docs/05-hosting-and-deployment.md) §6a.

```bash
# local preview
cd site && python3 -m http.server 8080
# → http://localhost:8080

# build exactly what GitHub Pages serves (site + docs)
npm install --no-audit --no-fund   # marked, for the docs build
BASE_PATH=/hagen-kollegen-de OUT_DIR=/tmp/preview node scripts/build-pages.mjs
```

`file://` also works for most pages, but absolute paths (`/assets/...`) need a
server.

## Design variants: Klassisch / Einladend

The editorial theme remains the default. A warmer, more welcoming alternative
is included for side-by-side comparison:

- switch it on any page with the floating **Ansicht** picker,
- or link directly to `?theme=warm` (and `?theme=classic` to go back).

The choice is stored in `localStorage` and applied before first paint. The
variant lives in `site/assets/css/theme-warm.css` and is activated by
`data-theme="warm"` on `<html>`; the picker is created by
`site/assets/js/main.js`. To remove the variant, delete the stylesheet and its
`<link>`, then remove the theme-picker block from `main.js`.

## Quality gates

```bash
node scripts/check.mjs          # zero-dependency content/SEO/a11y/link checks
npx --yes html-validate "site/**/*.html"
npx --yes @lhci/cli autorun     # Lighthouse CI, budget in lighthouserc.json
```

GitHub Actions runs all three on every push (`.github/workflows/ci.yml`).

## Repository layout

```
site/                 the deliverable — deploy this directory as-is
  assets/css/         one stylesheet, design tokens as custom properties
  assets/js/          progressive enhancement only (nav, form, ...)
  assets/img|fonts/   self-hosted, optimised
docs/                 analysis, concept, comparison, offer, runbook
  assets/             screenshots and diagrams used by the docs
research/             archived original site + retrieval evidence
deploy/               lighttpd config, redirect map, deploy script
scripts/              local dev + CI checks
.github/workflows/    CI
```

## Status

Everything that can be built without the firm is complete and committed:
17 pages, CI green, Lighthouse 100 across all four categories, deployment and
handover documented. The search-visibility P0 layer is implemented too: linked
entity graph, answer-first blocks, FAQ markup, crawler policy and intake
attribution (see [`docs/10-search-visibility-implementation.md`](docs/10-search-visibility-implementation.md)).
What is open is listed in [`ROADMAP.md`](ROADMAP.md) phase 7 — it is all
firm-side information (legal data, portraits, sign-offs) plus the go-live
window.

![Start page](docs/assets/screenshots/neu-desktop.png)
