# Snapshot of the current website — sources and method

**Retrieval date:** 2026-11-29, 22:05–23:10 UTC
**Target:** <https://hagen-kollegen.de/>
**Purpose:** evidence base for `docs/01-analysis.md`. Everything in
`research/current-site/` is an unmodified byte-for-byte copy of what the public
server delivered at that time. `research/evidence/` holds machine-readable test
output.

> This folder is an archive. Do not "fix" these files — they are the proof of
> the *status quo* and are needed for before/after comparisons.

## Method

| Step | Tool | What it produced |
| --- | --- | --- |
| Fetch entry document | `curl -sSL https://hagen-kollegen.de/` | 772 bytes, ISO-8859-1 frameset |
| Crawl linked resources | custom Python 3 BFS crawler, `https://hagen-kollegen.de/` only, 300-URL cap, `href`/`src` only | 21 resources (see inventory) |
| Response metadata | `curl -sSI`, `ETag`/`Last-Modified` | full header set |
| DNS / mail | `dig` A, AAAA, NS, MX, TXT, CAA, `_dmarc`, `_domainkey` | registrar, mail host, missing DMARC |
| TLS | `openssl s_client`, `curl --tlsv1.x` | certificate SANs, protocol support |
| Rendering | Chrome headless `--screenshot`, 1440×900 and 390×844 | `docs/assets/screenshots/ist-*.png` |
| Quality | Lighthouse 12 (`--preset=desktop`) | `research/evidence/lighthouse-subpage.json` |
| History | Wayback CDX API | former trilingual site (d/e/f), `.htm` → `.html` migration |

The crawler only followed links that are actually published on the site.
No directory listing, admin area, CMS back end, mailbox or DNS zone was
accessed. That is intentional: the analysis describes the *publicly observable*
state, which is the same view a client, a court, a competitor or a crawler gets.

## Inventory (all files as served)

| Resource | Bytes | `Last-Modified` |
| --- | ---: | --- |
| `/` (frameset) | 772 | 2018-07-08 |
| `kopf.html` | 324 | 2017-04-18 |
| `buttonsd.html` | 7.838 | 2024-03-27 |
| `startd.html` | 5.405 | 2023-07-03 |
| `impress-d.html` | 3.726 | – |
| `datenschutz-d.html` | 1.983 | – |
| `hagen-d.html` | 7.045 | – |
| `schneider-d.html` | 5.293 | – |
| `sophiahagen.html` | 6.659 | – |
| `Kopf.jpg` | 32.988 | 2017-04-18 |
| `turm.jpg` | 39.525 | – |
| `sophiahagen.jpg` | 65.938 | – |
| `Hagen2.jpg` | 21.831 | – |
| `Schneider2.jpg` | 22.598 | – |
| `h.jpg` | 22.552 | – |
| `p.jpg` | 38.789 | – |
| `Buttons/d4.gif`, `d6.gif`, `d7.gif` | 515 / 383 / 364 | 2016 |
| `Pfeil.gif`, `Pfeil1.gif` | 879 / 137 | – |
| `favicon.ico` | **113.459** | 2017-04-18 |
| **Total** | **≈ 332 KB** | |

Referenced but **missing** (404):

* `CSScriptLib.js` — imported by `startd.html` from Adobe GoLive; every page
  load triggers a 404 and a JS reference error.
* `starte.html`, `startf.html`, `buttonse.html`, `buttonsf.html` — the English
  and French versions the site once had; the frame-set actions still point at
  them.

## Response headers (verbatim, `/`)

```http
HTTP/1.1 200 OK
Content-Type: text/html
ETag: "807437152"
Last-Modified: Sun, 08 Jul 2018 13:18:00 GMT
Content-Length: 772
Accept-Ranges: bytes
Date: Sun, 29 Nov 2026 22:05:54 GMT
Server: lighttpd/1.4.73
```

Observations: no `Content-Encoding` (no gzip/brotli), no `Cache-Control`,
no `Strict-Transport-Security`, no `Content-Security-Policy`,
no `X-Content-Type-Options`, no `Referrer-Policy`, HTTP/1.1 only.
`Content-Type` carries no `charset` even though the markup is ISO-8859-1.

## Hosting / DNS / TLS facts

| Item | Value |
| --- | --- |
| IPv4 | `80.153.10.69` (no AAAA → IPv4 only) |
| Reverse DNS | `gatet49.wagner-net.com` |
| Network | AS3320 Deutsche Telekom AG, Leipzig (DE) |
| Nameservers | `ns.inwx.de`, `ns2.inwx.de`, `ns3.inwx.eu` (INWX) |
| MX | `5 gatet49.wagner-net.com`, `10 mail.wagner-net.com` |
| SPF | `v=spf1 include:_spf.mail.wagner-net.com ~all` |
| DMARC | **none** |
| DKIM | no selector found under common names |
| CAA | none |
| Certificate | CN `hagen-ra.de`, Let's Encrypt (YR1), valid 2026-11-15 → 2027-02-13 |
| SANs | `hagen-kollegen.de`, `www.hagen-kollegen.de`, `test.hagen-kollegen.de`, `hagen-ra.de`, `www.hagen-ra.de`, `www.test.hagen-kollegen.de` |
| TLS versions accepted | 1.0, 1.1, 1.2, 1.3 |
| `http://` → `https://` | `302 Found` (HTTP/1.0) instead of `301` |
| `www.` → apex | `302 Found` |
| `hagen-ra.de` → `hagen-kollegen.de` | `302 Found` |

`test.hagen-kollegen.de` resolves to the same host and serves the identical
site publicly.

## Lighthouse (desktop, sub-page `impress-d.html`)

The start page cannot be measured at all: Lighthouse aborts with
`NO_FCP — The page did not paint any content`, caused by the frameset.
The sub-page scores:

| Category | Score |
| --- | ---: |
| Performance | 100 |
| Accessibility | **63** |
| Best Practices | 86 |
| SEO | **82** |

Failing audits: `viewport`, `meta-description`, `html-has-lang`, `image-alt`,
`link-name`, `font-size` (12 px body text), plus the "no `<h1>` / no heading
structure" family. Performance is high only because the pages are almost empty;
it says nothing about the real mobile experience (see screenshot).

## Historical context (Wayback Machine)

* 2001–2018: trilingual site (`Deutsch/`, `English/`, `Francais/`), then a
  `.htm` → `.html` migration.
* Old URLs such as `/hagen-d.htm` return **404** today (no 301 redirects), so
  any accumulated links and rankings from 20 years of indexing were dropped.
* The English and French trees are no longer reachable; the language switch
  buttons were removed but their target files were never deleted from the
  frame actions.

## Later addition (not part of the original site)

`research/assets/minster_hd.jpeg` — a 640 × 1664, 751 KB high-resolution scan of
the Ulm Minster engraving, supplied by the client on 2026-11-30. It replaces the
160 px extraction from `turm.jpg` (which was a 2.5× upscale of a 2003 asset) as
the master for the web version.

## Additional finding: `baurecht-ulm.de`

A search-engine review surfaced a second domain of the same firm. Checked on the
same day:

```text
http://www.baurecht-ulm.de/      → 404 Not Found (nginx, 14 bytes)
https://www.baurecht-ulm.de/     → self-signed cert CN=webslave.ispgateway.de
http://baurecht-ulm.de/          → 301 to http://www.baurecht-ulm.de/ → 404
A record                         → 134.119.247.123 (ispgateway / ISPConfig)
```

The Wayback snapshot from 2026-08-08 still shows a ReNoStar CMS site with its own
imprint: VAT ID `DE 147 045 349`, Günzburg phone `08221 30006`, postal code
`89308`, and the same outdated BRAGO/BRAK references as the main site. The
archived copy is kept in `research/evidence/baurecht-ulm-impressum-2026-08-08.html`.

## What this snapshot cannot tell us

Deliberately listed, because the offer must not promise what was not verified:

* Server configuration, backup regime, update policy of the host.
* Whether a CMS, statistics tool or tracking is active behind the scenes
  (no evidence of any in the public HTML).
* Contractual relationship with the hoster/mail provider (`wagner-net.com`).
* Whether `hagen-ra.de` and `test.hagen-kollegen.de` are intentionally public.
* The firm's actual professional titles, insurance details, legal form and
  VAT ID — these must be confirmed by the client (see `docs/legal-checklist.md`).
