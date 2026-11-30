# Corporate identity

What exists, what it is worth, and the system the new site uses.

---

## 1. What the current site actually has

The identity was never documented. It exists as three JPEGs and a handful of
inline attributes.

| Element | Current state | Evidence |
| --- | --- | --- |
| Wordmark | `HAGEN-KOLLEGEN` in upper case, bold Arial, wide letter-spacing, bright red, with `RECHTSANWÄLTE` below in grey, letterspaced | `Kopf.jpg` (1600 × 93 px, raster, no vector master) |
| Brand red | `#CC0000` used for links and headings; the JPEG wordmark samples between `#C0001A` and `#D5051B` due to compression | `index.html`, `impress-d.html`, pixel sampling |
| Neutrals | White background, `#D9D9D9` sidebar, `#DFDFDF` bar, `#787878` subline | `Buttons/d4.gif`, `Kopf.jpg` |
| Motif | Faint engraving of the **Ulm Minster** as a page background | `turm.jpg` (1600 × 800, ~4 % ink coverage) |
| Second motif | Black-and-white aerial photograph of Ulm, cropped into the header | `Kopf.jpg`, left 160 px (not reused) |
| Typography | Arial / Helvetica only; headings 18 px bold red, body 12 px black | inline `<font>` tags |
| Logo usage | Baked into a raster banner; no mark, no favicon (the "favicon" is a 113 KB renamed image) | `favicon.ico` |
| Voice | "Herzlich Willkommen auf unserer Homepage", CV prose, third person | `startd.html`, profiles |

**Assessment:** the raw material is better than the execution.

* The **oxblood red** is distinctive and appropriate for a firm that wants to
  signal seriousness rather than friendliness.
* The **letterspaced uppercase wordmark** with the small grey "RECHTSANWÄLTE"
  line is a recognisable lockup — it just needs to become type, not a JPEG.
* The **Ulm Minster engraving** is a genuinely ownable, locally anchored motif.
  It is also the only asset on the site with any emotional value.

What is missing is everything a system needs: a vector mark, defined colours,
a type scale, spacing, components, usage rules — and any consistency in
application.

---

## 2. Brand core for the relaunch

| | |
| --- | --- |
| **Positioning** | A small, senior firm in Ulm with two certified specialties, serving private clients, companies and public bodies. |
| **Promise** | Clear, personally responsible advice with a realistic assessment — not paperwork. |
| **Claim** | **Recht, das trägt.** |
| **Rationale** | "Tragen" works on three levels: structural (the construction-law heritage), legal (a ruling that holds), and personal (you are not left alone). It is short, German, non-superlative and legally harmless as an image claim. |
| **Personality** | Precise · calm · local · approachable · discreet |
| **Not** | Corporate-law glossy, legal-tech, "wir sind die Besten", stock-photo handshakes |

The claim is used sparingly: in the footer lockup and on the start page as an
eyebrow. The `<h1>` stays descriptive for search and for orientation.

---

## 3. Logo

### 3.1 Lockup

```
[mark]  HAGEN-KOLLEGEN
        R E C H T S A N W Ä L T E
```

* Wordmark set in **Libre Baskerville Bold**, upper case, tracking `0.055em`.
* Subline **Source Sans 3 Semibold**, upper case, tracking `0.34em`, 0.62× the
  wordmark size.
* Mark: a **gothic window / spire** drawn on a 48 × 64 grid, 1.5 px stroke,
  `currentColor`. It abstracts the Minster without copying the engraving, so it
  works at 16 px (favicon) and at 200 px.
* Clear space: at least the height of the mark's arch on all sides.
* Minimum sizes: mark 16 px, lockup 140 px wide.
* Colour: red on paper/white, white on red, single-colour black for print.
  Never place the lockup on the engraving.

### 3.2 Files

| File | Use |
| --- | --- |
| `site/assets/img/mark.svg` | mark only, `currentColor`, inline-friendly |
| `site/assets/img/logo.svg` | full lockup for external use (invoices, letterhead) |
| `site/assets/img/favicon.svg` | 32 × 32 favicon, white mark on red |
| `site/assets/img/apple-touch-icon.png` | 180 × 180, iOS home screen |
| `site/assets/img/og-default.png` | 1200 × 630 social card |

The lockup in the site header is **HTML text**, not an image: it stays crisp at
every zoom level, is readable by screen readers and can be translated.

---

## 4. Colour

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| `--brand` | `#A5121F` | Primary actions, links, accents, logo | 7.3:1 on paper · 7.6:1 with white text |
| `--brand-dark` | `#7C0D18` | Hover/active, large surfaces | 10.5:1 on paper |
| `--ink` | `#15181C` | Body text, headings | 16.8:1 on paper |
| `--ink-soft` | `#4B5158` | Secondary text, captions | 7.4:1 on paper |
| `--paper` | `#FAF8F4` | Page background | – |
| `--paper-2` | `#F2EDE5` | Alternate sections, cards | – |
| `--line` | `#E0D8CB` | Borders, rules | – |
| `--white` | `#FFFFFF` | Cards, header | – |

Rules:

* Red is for **action and emphasis**, never for body text.
* Large red surfaces use `--brand-dark` with white text.
* No gradients, no drop shadows on text, no second accent colour. The Minster
  engraving is tinted with `--brand` or `--ink` at low opacity.
* Every combination above is checked against WCAG 2.2 AA (≥ 4.5:1 for body,
  ≥ 3:1 for large text and UI borders).

Migration note: `#CC0000` is retained **only** in the favicon and print
artefacts if a partner insists; the digital system uses `#A5121F` because
`#CC0000` at small sizes on paper is harsh and fails AA on the tinted
background (`#CC0000` on `#FAF8F4` = 5.4:1 — passes, but the darker red reads
calmer and matches the engraving).

---

## 5. Typography

| Role | Family | Weights | Fallback |
| --- | --- | --- | --- |
| Display / headings | **Libre Baskerville** | 400 (h1/h2, quotes), 700 (h3/h4) | `Georgia, 'Times New Roman', serif` |
| Interface / body | **Source Sans 3** | 400, 600 | `system-ui, -apple-system, 'Segoe UI', sans-serif` |

Both are SIL Open Font License, self-hosted as `woff2` (latin subset) — no
connection to Google, no consent banner, no FOIT (`font-display: swap`).

**Why this pairing.** Baskerville is the typeface of statutes, judgments and
letterpress legal publishing: high stroke contrast, wide capitals, a calm
rhythm. It reads as institutional rather than editorial, which is exactly the
register a Kanzlei needs — authoritative, not playful. Source Sans 3 is a
humanist sans with an unobtrusive, official tone; it keeps 17 px body copy
neutral and legible without the "product UI" feel of a geometric sans.

**Weight logic.** Baskerville is a text face, not a display face: at large
sizes it is set in regular (400) so the thick/thin contrast carries the
authority. Small headings (h3, card titles, table headers) switch to 700 so
they do not disappear next to the body text.

Scale (fluid, `clamp()`):

| Token | Size | Line height | Use |
| --- | --- | --- | --- |
| `--fs-xs` | 0.8125 rem (13 px) | 1.4 | legal notes, labels |
| `--fs-sm` | 0.9375 rem (15 px) | 1.55 | captions, meta |
| `--fs-base` | 1.0625 rem (17 px) | 1.65 | body |
| `--fs-lg` | `clamp(1.125rem, 1.6vw, 1.3125rem)` | 1.55 | lead paragraph |
| `--fs-h3` | `clamp(1.125rem, 1.5vw, 1.3125rem)` | 1.25 | card titles (700) |
| `--fs-h2` | `clamp(1.5rem, 2.9vw, 2.05rem)` | 1.14 | section titles (400) |
| `--fs-h1` | `clamp(2.05rem, 4.3vw, 2.95rem)` | 1.14 | page title (400) |
| `--fs-quote` | `clamp(1.1875rem, 2.2vw, 1.5rem)` | 1.4 | pull quotes (400) |

Rules: body never below 16 px; measure 60–70 characters (`--measure: 66ch`);
no justified text; no all-caps paragraphs; numbers in tables use
`font-variant-numeric: tabular-nums`.

---

## 6. Layout, spacing, shape

* 12-column grid conceptually, implemented with CSS Grid; max content width
  **1160 px**, page gutter `clamp(1.25rem, 4vw, 3rem)`.
* Spacing scale: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 px.
* Section rhythm: 96 px desktop / 64 px mobile.
* Corners: **2 px** radius. Sharp enough to feel architectural, not brutal.
* Borders: 1 px `--line`. Elevation only on interactive hover
  (`translateY(-2px)` + border darkens), and only when
  `prefers-reduced-motion: no-preference`.
* Images: full-bleed or 4:5 / 1:1 crops; no rounded "avatar blobs" except the
  72 px team medallions.

---

## 7. Iconography

* 24 × 24 grid, 1.5 px stroke, round caps and joins, `currentColor`.
* Only functional icons: phone, mail, pin, clock, arrow, check, chevron.
* Icons are always paired with a text label — never the only carrier of meaning.
* One sprite, `site/assets/img/icons.svg`, referenced with `<use>`.

---

## 8. Voice and tone

| Do | Don't |
| --- | --- |
| "Wir prüfen Ihren Fall und sagen Ihnen offen, was realistisch ist." | "Wir setzen Ihre Ansprüche kompromisslos durch." |
| "Fachanwalt für Bau- und Architektenrecht" | "Ihr Spezialist für alle Baufragen" |
| "Tätigkeitsschwerpunkt Strafrecht" (until confirmed) | "Rechtsanwältin für Strafrecht" |
| "Termine nach Vereinbarung" | "Herzlich Willkommen auf unserer Homepage" |
| Short sentences, active voice, "Sie" | Nominal style, Latin, "der Unterzeichner" |
| Concrete situations: "Mängel am Neubau", "Kündigung der Wohnung" | Abstract: "umfassende rechtliche Betreuung" |

Legal guardrails: § 43b BRAO (factual, non-misleading advertising), § 6 BORA,
§ 43c BRAO / § 6 FAO (protected titles). Any claim about qualifications must be
provable.

---

## 9. Applying the system

| Medium | Application |
| --- | --- |
| Website | This repository, `site/` |
| E-mail signature | Wordmark text lockup, name, role, address, phone, no images |
| Letterhead | `logo.svg` top left, red rule 1 px, footer with bank/register data |
| Invoices | Lockup in `--ink`, one red rule, tabular figures |
| Signage / door | Mark + wordmark, white on red or red on white |
| Social preview | `og-default.png`: paper background, engraving right, claim left |

### Asset status

| Asset | Status |
| --- | --- |
| `mark.svg`, `logo.svg`, favicons | **New**, created in this project |
| Wordmark | **New**, set in Libre Baskerville (OFL) |
| Minster engraving | **Existing motif, new master.** `research/assets/minster_hd.jpeg` (640 × 1664, supplied 2026-11-30) replaces the 160 px extraction from `turm.jpg`. Background neutralised to pure white, exported at 440 × 1118 (WebP 68 KB / JPEG fallback) |
| Portraits | **Existing**, 55–492 px only → placeholders until new photography |
| Aerial photo | **Existing**, rights to be confirmed, not reused at launch |
