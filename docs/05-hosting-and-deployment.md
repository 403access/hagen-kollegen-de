# Hosting, deployment and handover

Everything we could determine about the current hosting, what the new site needs,
and how to put it into production without losing the domain, the mailboxes or
the search rankings.

---

## 1. Summary

| Question | Answer |
| --- | --- |
| Where is the site hosted? | A shared lighttpd "gate" server of a German provider: `gatet49.wagner-net.com`, IPv4 `80.153.10.69`, AS3320 Deutsche Telekom, Leipzig. DNS is managed at **INWX** (`ns.inwx.de`). Mail runs through `mail.wagner-net.com`. |
| Can the site stay there? | **Yes.** A static site is the ideal workload for lighttpd. But the current configuration is at defaults: no compression, no cache headers, HTTP/1.1 only, TLS 1.0/1.1 enabled, no security headers. |
| What must change? | Six server directives (see §4). They must be applied by the hoster, because a shared server rarely allows the customer to edit `lighttpd.conf`. |
| What if the hoster cannot? | The site still works and scores well, but loses ~15 % transfer size, HSTS and HTTP/2. Moving to a static host is a 2-hour job with the deploy script in this repository — decision criteria in §3. |
| What must **not** change? | The `MX` records, SPF, and the mailbox host. Changing hosting must not touch mail. The site and mail are separate services on the same domain. |

The complete, byte-level evidence for every statement is in
[`research/RETRIEVAL.md`](../research/RETRIEVAL.md).

---

## 2. Current setup, verified

```
                        ┌──────────────────────────────┐
   Browser ──HTTPS──▶   │  gatet49.wagner-net.com      │
                        │  lighttpd/1.4.73             │
                        │  80.153.10.69 (AS3320 DTAG)  │
                        │  Let's Encrypt (RSA, YR1)    │
                        └───────────┬──────────────────┘
                                    │ serves
                        ┌───────────▼──────────────────┐
                        │  /var/.../hagen-kollegen.de  │
                        │  21 files, 332 KB, frameset  │
                        └──────────────────────────────┘

   DNS (INWX)                          Mail
   ├── A      hagen-kollegen.de → 80.153.10.69   MX 5  gatet49.wagner-net.com
   ├── A      test.*            → same host      MX 10 mail.wagner-net.com
   ├── NS     ns{,2,3}.inwx.*                    SPF  ~all
   └── CAA    none                               DMARC none, DKIM not found
```

### 2.1 What we measured

| Item | Value | Assessment |
| --- | --- | --- |
| Server | `lighttpd/1.4.73` | Fine for static files; version is from 2022, patch level unknown |
| Protocol | HTTP/1.1 (`http_version=1.1`) | HTTP/2 module not enabled |
| Compression | no `Content-Encoding` | 332 KB sent where ~90 KB would suffice |
| Caching | `ETag` + `Last-Modified` only | no `Cache-Control`, no immutable assets |
| TLS | 1.0, 1.1, 1.2, 1.3 accepted | TLS 1.0/1.1 must be disabled |
| Certificate | `CN=hagen-ra.de`, SANs include `hagen-kollegen.de`, `www`, `test`, `hagen-ra.de`, `www.hagen-ra.de`, `www.test` | Valid until 2027-02-13, renewal appears automated |
| HSTS | absent | SSL-stripping possible on first visit |
| Security headers | none | no CSP, nosniff, referrer policy |
| Redirects | `http→https` 302, `www→apex` 302, `hagen-ra.de→apex` 302 | must be 301 |
| `test.hagen-kollegen.de` | public, identical content | duplicate content + information disclosure |
| IPv6 | no AAAA | not a defect, but a gap |
| Mail auth | SPF present, **no DMARC**, **no DKIM selector found** | spoofing of `info@` is possible |
| Legacy URLs | `/hagen-d.htm` → 404 | 20 years of links lost |

### 2.2 What we cannot see

* The contract with the hoster (term, price, SLA, whether the customer may edit
  the vhost config).
* Whether `test.` is used as a staging environment by anyone.
* Whether backups exist and are tested.
* The DKIM setup of the mail provider (it may exist under a selector we did not
  guess — ask `wagner-net` for the selector and the public key).
* Whether `hagen-ra.de` is still used in printed material.

Each of these is a question in the handover checklist (§9).

---

## 3. Hosting options

| Criterion | A · Stay with the current host (recommended for launch) | B · Move to a static host (Netlify, Cloudflare Pages, Vercel, GitHub Pages) | C · Move to a managed German host |
| --- | --- | --- | --- |
| Effort | 1–2 h with hoster support | 2–4 h + DNS | 4–8 h |
| Cost | already paid | 0–20 €/month | 5–30 €/month |
| TLS | Let's Encrypt, already automated | automatic | automatic |
| HTTP/2 + Brotli | needs hoster | included | usually |
| CDN | no | yes | optional |
| Control | low (shared config) | high (headers via file) | medium |
| Mail stays untouched | **yes** | yes (mail is separate) | yes |
| Data processing agreement | exists? (verify) | new DPA needed (Art. 28) | new DPA needed |
| Risk of downtime at cut-over | very low | low | low |

**Recommendation:** launch on the current host. The site is static, the
certificate works, mail stays where it is, and the migration risk is minimal.
Use the launch to get the six server directives applied. Re-evaluate a move
after 90 days, using the real numbers (traffic, conversion, maintenance effort)
rather than assumptions.

If the hoster cannot apply the directives, option B is the cheapest way to get
HTTP/2, Brotli, a global CDN and per-request headers — but it introduces a new
processor and therefore a new Art. 28 GDPR agreement and a privacy-policy update.

---

## 4. Target configuration

The full file is [`deploy/lighttpd.conf`](../deploy/lighttpd.conf). In short:

| # | Directive | Effect |
| --- | --- | --- |
| 1 | `ssl.openssl.ssl-conf-cmd` with `MinProtocol TLSv1.2` | TLS 1.0/1.1 off (BSI TR-02102-2) |
| 2 | `Strict-Transport-Security: max-age=31536000; includeSubDomains` | no SSL stripping |
| 3 | `deflate.mimetypes` + level 9 | ~70 % smaller HTML/CSS/SVG |
| 4 | `Cache-Control` per path | fonts/images immutable, HTML 1 h |
| 5 | CSP, nosniff, referrer policy, permissions policy, frame options | XSS/clickjacking hardening |
| 6 | `url.redirect` with code 301 | canonical host, legacy URLs |
| 7 | `server.error-handler-404 = "/404.html"` | designed 404 instead of lighttpd's English default |
| 8 | `index-file.names = ("index.html")` | deterministic directory index |
| 9 | `mod_h2` (request from hoster) | HTTP/2 multiplexing |

### 4.1 Request to the hoster (copy & send)

> Sehr geehrte Damen und Herren,
>
> für die Website hagen-kollegen.de (vhost auf gatet49.wagner-net.com) bitten wir
> um folgende Anpassungen der Server-Konfiguration:
>
> 1. TLS: Mindestversion TLS 1.2, TLS 1.0 und 1.1 deaktivieren.
> 2. HSTS-Header: `Strict-Transport-Security: max-age=31536000; includeSubDomains`.
> 3. Komprimierung für `text/html`, `text/css`, `text/javascript`,
>    `application/json`, `image/svg+xml` aktivieren (gzip oder brotli).
> 4. `Cache-Control` für `/assets/`: ein Jahr, `immutable`; für HTML: eine Stunde.
> 5. Security-Header: `X-Content-Type-Options: nosniff`,
>    `Referrer-Policy: strict-origin-when-cross-origin`,
>    `Content-Security-Policy` gemäß beiliegender Datei.
> 6. Alle Weiterleitungen `http→https`, `www→ohne www` und `hagen-ra.de→hagen-kollegen.de`
>    mit Statuscode **301** statt 302.
> 7. Individuelle 404-Seite (`/404.html`) statt der Standard-Fehlerseite.
> 8. Prüfen, ob HTTP/2 (mod_h2) für den vhost aktiviert werden kann.
> 9. `test.hagen-kollegen.de` aus dem DNS entfernen oder mit Passwortschutz versehen.
>
> Die vollständige Konfiguration liegt als `lighttpd.conf` bei. Bitte teilen Sie
> uns mit, welche Punkte in der Shared-Umgebung umsetzbar sind.
>
> Mit freundlichen Grüßen

Everything that cannot be applied server-side is documented in the config file
with a fallback note, so nothing silently disappears.

---

## 5. DNS plan (INWX)

| Record | Type | Current | Target | TTL |
| --- | --- | --- | --- | --- |
| `hagen-kollegen.de` | A | 80.153.10.69 | unchanged | 3600 → 300 before cut-over |
| `hagen-kollegen.de` | AAAA | – | add hoster IPv6 if available | 3600 |
| `www.hagen-kollegen.de` | CNAME | to apex | unchanged (301 at server) | 3600 |
| `test.hagen-kollegen.de` | A | 80.153.10.69 | **delete** (or protect) | – |
| `hagen-ra.de` | A | 80.153.10.69 | unchanged + 301 | 3600 |
| `baurecht-ulm.de` | A | 134.119.247.123 (ispgateway) | **301 to `/rechtsgebiete/baurecht.html`**, keep the domain one year | 3600 |
| `MX` | MX | wagner-net | **unchanged** | – |
| `TXT` SPF | TXT | `v=spf1 include:_spf.mail.wagner-net.com ~all` | unchanged | – |
| `_dmarc` | TXT | – | `v=DMARC1; p=none; rua=mailto:dmarc@hagen-kollegen.de; adkim=r; aspf=r` | 3600 |
| DKIM | TXT | not found | selector + public key from the mail provider | 3600 |

Notes:

* Lower the TTL to 300 **48 hours before** the cut-over, raise it back to 3600
  a week later.
* `baurecht-ulm.de` currently answers 404 over HTTP and presents a self-signed
  certificate over HTTPS. It is no longer served from its old CMS host. Do not
  point it at the lighttpd server as a second vhost; redirect it there instead.
* Do not change MX, SPF or DKIM in the same window as the web cut-over. If
  something breaks, you want to know which change caused it.
* DMARC starts at `p=none` and is tightened to `quarantine`, then `reject`,
  after two weeks of clean aggregate reports.

---

### 5.1 Consolidating `baurecht-ulm.de`

The domain was a ReNoStar CMS site, last archived on 2026-08-08, and is offline
today. Two options:

| Option | Effort | Effect |
| --- | --- | --- |
| **A · Retire it (recommended)** | 30 min | Add a vhost for `baurecht-ulm.de` on the lighttpd host with a single 301 to `https://hagen-kollegen.de/rechtsgebiete/baurecht.html`, keep the registration one year, then let it expire |
| B · Revive it as a microsite | 2–3 days | Separate content, separate maintenance, competing with the main site — not recommended for a three-lawyer firm |

If ReNoStar still invoices a CMS licence, cancel it in writing and confirm the
cancellation. The archived imprint still names the vendor.

## 6. Redirects

[`deploy/redirects.conf`](../deploy/redirects.conf) lists 27 legacy URLs, each
with a single 301 to its new target. `scripts/check-redirects.mjs` runs in CI
and fails if a target does not exist.

Rules:

1. One hop only. `/hagen-d.htm` → `/team/othmar-hagen.html`, never via `/`.
2. 301, not 302.
3. `hagen-ra.de` keeps the path (`/foo` → `https://hagen-kollegen.de/foo`).
4. `test.` is not redirected; it is removed.
5. Assets (old JPGs, `CSScriptLib.js`) are not redirected — a 404 page is honest
   and cheaper than maintaining dead assets.

---

## 6a. Preview deployment on GitHub Pages (noindex)

A clickable preview is published from this repository, so the firm can review
the site before anything touches the production host or the DNS. The working
documents are published alongside it.

| | |
| --- | --- |
| **Site URL** | <https://403access.github.io/hagen-kollegen-de/> |
| **Docs URL** | <https://403access.github.io/hagen-kollegen-de/docs/> |
| **Source** | `site/`, built by `scripts/build-pages.mjs`; `docs/*.md`, rendered by `scripts/build-docs.mjs` |
| **Workflow** | `.github/workflows/deploy-pages.yml` (push to `main`, or manual dispatch) |
| **Indexing** | **disabled** — `<meta name="robots" content="noindex, nofollow">` on all pages, no sitemap, no sitemap entry in `robots.txt` |
| **Canonical** | still `https://hagen-kollegen.de/…`, i.e. search engines are told where the real page is |
| **Search Console** | not submitted, never will be |

How the preview build differs from production:

1. It injects `noindex, nofollow` (and the same for Googlebot) into every page.
2. It prefixes root-absolute URLs with `/<repository>/`, because a GitHub Pages
   project site is served from a sub-path. Without this, CSS and images 404.
3. It ships a staging `robots.txt` that *allows* crawling — deliberately, so
   crawlers can actually read the `noindex`. Blocking crawling in `robots.txt`
   would hide the `noindex` and allow URL-only indexing.
4. It drops `sitemap.xml` and `.nojekyll`s the output.
5. The workflow asserts that the number of `noindex` pages equals the number of
   HTML pages before it publishes.

The docs preview renders every working document to plain HTML under `/docs/`,
with a shared sidebar and stylesheet. Cross-document links are rewritten from
`.md` to `.html`; links to files outside the Pages artifact (`../research/`,
`../deploy/`) point at GitHub. **Every file in `docs/` is published**, including
the offer (`06-angebot.md`), the outreach e-mail (`07-anschreiben.md`) and the
legal checklist. Treat `docs/` as public content.

Each document is also printed to an A4 PDF (`/docs/<name>.pdf`) with a running
header, page numbers and a print stylesheet. The PDFs are generated in the same
build with the Chrome that is preinstalled on the runner; locally, set
`CHROME_PATH` if Chrome is not in a standard location, or `PDF=0` to skip PDFs.

Notes:

* The preview URL is public (GitHub Pages cannot do basic auth on a free plan).
  It is protected only by being unlinked and `noindex`. Everything in `docs/` is
  published to it, so do not commit secrets, unpublished personal data or
  anything the firm would not want a third party to read — `noindex` and an
  unlisted URL are not access control.
* To remove the preview: Settings → Pages → unpublish, or delete the workflow
  and the `gh-pages` environment. The production runbook below is unaffected.
* To promote this pipeline to production (only if the firm wants to host on
  GitHub): add a `CNAME` with the real domain, run the build without
  `BASE_PATH`, remove the noindex injection, and keep the canonical URLs.

## 7. Deployment runbook

### 7.1 Preconditions

- [ ] Client signed off the content and the legal checklist is complete
- [ ] `node scripts/check.mjs --strict` passes (no `data-placeholder` left)
- [ ] `node scripts/check.mjs && npx html-validate "site/**/*.html"` passes
- [ ] `npx lhci autorun` passes
- [ ] SSH/SFTP access to the host, or the hoster's upload credentials
- [ ] DNS access at INWX
- [ ] A local copy of the current site (`research/current-site/` is one)

### 7.2 Staging

1. Upload `site/` to a protected staging path, e.g.
   `/var/www/hagen-kollegen.de/staging/`.
2. Protect it with HTTP basic auth (`.htpasswd`) or keep it on
   `test.hagen-kollegen.de` **with** basic auth and `noindex`.
3. Run `./deploy/verify.sh https://test.hagen-kollegen.de` (adapt the expected
   301 targets, since staging does not canonicalise to production).
4. Walk through the site on a phone, with a keyboard only, and with JavaScript
   disabled.
5. Get written sign-off from the firm.

### 7.3 Cut-over (30–45 minutes)

```bash
# 1. Lower TTL to 300 at INWX, 48 h before.

# 2. Deploy the release (atomic symlink swap, keeps the old tree)
DEPLOY_HOST=... DEPLOY_USER=... ./deploy/deploy.sh

# 3. Point the document root at the new tree (first time only)
#    server.document-root = "/var/www/hagen-kollegen.de/current"

# 4. Verify from the outside
./deploy/verify.sh

# 5. Submit the sitemap
#    Search Console → Sitemaps → https://hagen-kollegen.de/sitemap.xml
```

### 7.4 Post-cut-over checks (first hour)

| Check | Expected |
| --- | --- |
| `https://hagen-kollegen.de/` | 200, new design |
| `http://hagen-kollegen.de/` | 301 to https |
| `https://www.hagen-kollegen.de/` | 301 to apex |
| `https://hagen-kollegen.de/startd.html` | 301 to `/` |
| `https://hagen-kollegen.de/impress-d.html` | 301 to `/impressum.html` |
| `https://hagen-kollegen.de/xyz` | 404 with the new error page |
| `curl -I` | HSTS, CSP, nosniff, gzip |
| Mail to `info@` | arrives (unchanged) |
| Contact form | opens the mail client with the prepared message |
| Phone links | dial on a real phone |

### 7.5 Rollback

```bash
./deploy/deploy.sh rollback     # symlink to the previous release
```

or, if the first deployment replaced the document root directly:

```bash
ssh host 'ln -sfn /var/www/hagen-kollegen.de/site.legacy /var/www/hagen-kollegen.de/current'
```

Rollback does **not** touch DNS, so it takes effect immediately. Keep
`site.legacy/` for 30 days.

---

## 8. Go-live checklist

- [ ] All legal placeholders replaced and approved (5 imprint, 2 privacy)
- [ ] Hoster name and log retention in the privacy policy
- [ ] Portraits delivered or placeholders accepted for launch
- [ ] Practice-area copy approved by the responsible lawyer
- [ ] Addresses, phone numbers and opening hours confirmed for both offices
- [ ] `test.` removed from DNS
- [ ] 301 map applied and verified (`deploy/verify.sh`)
- [ ] TLS 1.0/1.1 disabled, HSTS active
- [ ] Compression and cache headers active
- [ ] Sitemap submitted to Google and Bing
- [ ] Google Business Profile updated with the new URL
- [ ] `robots.txt` crawler policy live: search/answer bots allowed, training decision recorded
- [ ] JSON-LD validated on production with Rich Results Test and schema.org validator
- [ ] Access log records user agent and referrer; AI crawler/referrer review scheduled
- [ ] Answer-first blocks and FAQ copy approved by the responsible lawyer
- [ ] DMARC `p=none` active, reports monitored
- [ ] Backups: confirm the hoster's schedule and restore procedure
- [ ] Handover call done, credentials transferred (§9)

---

## 9. Handover

### 9.1 Access and ownership

| Asset | Owner after handover | Where | Notes |
| --- | --- | --- | --- |
| Domain `hagen-kollegen.de` | Firm | INWX account | Ensure the firm's e-mail is the account owner |
| Domain `hagen-ra.de` | Firm | INWX | Keep or let expire deliberately |
| DNS zone | Firm (or hoster as technical contact) | INWX | Two-factor authentication on |
| TLS certificate | Hoster (automated) | Let's Encrypt | Renewal monitoring |
| Web space / SSH | Firm + hoster | `gatet49.wagner-net.com` | Named accounts, no shared passwords |
| Mailboxes | Firm | `mail.wagner-net.com` | Unchanged |
| Source code | Firm | this repository | MIT-free, no license dependency |
| Fonts | Firm | `site/assets/fonts/` | SIL OFL, self-hosted, redistribution allowed |
| Images | Firm | `site/assets/img/` | Minster drawing: rights to confirm |
| Analytics / Search Console | Firm | Google account | Add the agency as a user, not the other way round |
| Google Business Profile (Ulm, Günzburg) | Firm | Google account | Claimed/verified; add the agency as manager only if retained |

### 9.2 Who does what

| Task | Firm | Agency (optional care plan) |
| --- | --- | --- |
| Content changes | ✓ (HTML blocks documented) | on request |
| Legal texts | ✓ (approval) | drafting updates |
| Hosting, TLS, backups | hoster | monitoring |
| Deployments | ✓ (script) | on request |
| Security updates of the toolchain | – | ✓ (CI only, no runtime) |
| Monthly check of Search Console | ✓ | ✓ |
| AI crawler/referrer log review and prompt panel | – | ✓ (care plan) |
| Annual review of imprint and privacy | ✓ | ✓ |

### 9.3 Maintenance calendar

| When | What |
| --- | --- |
| Monthly | Uptime + TLS expiry check, 404 log review, Search Console errors, AI crawler/referrer log review, prompt panel |
| Quarterly | `npm audit`, update `html-validate`/`lhci`, re-run Lighthouse, refresh the top content pages |
| Yearly | Review imprint, privacy policy, insurance details, professional titles |
| On change | New lawyer, new office, new practice area → update team, imprint, sitemap |

### 9.4 How to change content without a developer

The site is plain HTML. A phone number appears in the header, the footer and on
some pages; the reliable way is a project-wide search:

```bash
grep -rn "0731 67080" site/
```

Then edit the occurrences, run `npm run check`, and deploy. Every page has the
same skeleton, so a new practice-area page is a copy of an existing one with
the text replaced — the checker will tell you what is missing.

---

## 10. Übergabe an die Kanzlei (one page, German)

**Was Sie erhalten**

1. Die fertige Website als Dateien im Ordner `site/` — ohne Baukasten, ohne
   Abo, ohne versteckte Abhängigkeiten.
2. Diese Dokumentation: Aufbau, Deployment, Rollback, Wartung.
3. Ein Prüfskript, das vor jeder Veröffentlichung Titel, Beschreibungen,
   Links, Alternativtexte und die Lighthouse-Werte kontrolliert.
4. Eine Liste der Weiterleitungen von allen alten Adressen auf die neuen.

**Was Sie tun müssen**

1. Die fünf gelb markierten Angaben im Impressum ergänzen lassen
   (Rechtsform, Vertretungsberechtigte, USt-IdNr., Berufshaftpflicht,
   Verantwortlicher nach § 18 MStV).
2. Den Hosting-Anbieter um die sechs Server-Einstellungen bitten
   (Vorlage in Abschnitt 4.1).
3. Porträts in guter Auflösung liefern (mindestens 1200 px).
4. Die Texte der Rechtsgebiete freigeben.

**Was Sie nicht mehr brauchen**

* Adobe GoLive, Framesets, Tabellenlayouts.
* Ein CMS, das gewartet werden muss.
* Cookie-Banner, weil es keine Cookies gibt.
* Externe Schriftarten von Google.

**Wie Sie Änderungen veröffentlichen**

```bash
npm run check          # prüft alles
./deploy/deploy.sh     # lädt hoch und schaltet um
```
