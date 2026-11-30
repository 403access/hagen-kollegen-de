#!/usr/bin/env node
/**
 * Zero-dependency quality gate for the static site.
 *
 *   node scripts/check.mjs            → checks content, SEO, a11y and links
 *   node scripts/check.mjs --strict   → additionally fails on leftover
 *                                       [data-placeholder] markers, i.e. on
 *                                       legally unconfirmed facts.
 *
 * Used by CI on every push and by deploy/deploy.sh before a production upload.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, dirname, posix } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = join(ROOT, "site");
const STRICT = process.argv.includes("--strict");

const errors = [];
const warnings = [];

const fail = (file, msg) => errors.push(`${relative(ROOT, file)}: ${msg}`);
const warn = (file, msg) => warnings.push(`${relative(ROOT, file)}: ${msg}`);

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (entry === "node_modules" || entry.startsWith(".")) return [];
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = walk(SITE);
const htmlFiles = files.filter((f) => f.endsWith(".html"));
const rel = (f) => "/" + relative(SITE, f).split("\\").join("/");

/* ------------------------------------------------------------------ pages */
const titles = new Map();
const descriptions = new Map();

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const path = rel(file);
  const is404 = path === "/404.html";

  const lang = html.match(/<html[^>]*\slang="([^"]+)"/);
  if (!lang || lang[1] !== "de") fail(file, 'missing or wrong <html lang="de">');

  const title = html.match(/<title>([^<]+)<\/title>/);
  if (!title) {
    fail(file, "missing <title>");
  } else {
    const t = title[1].trim();
    if (t.length > 70) fail(file, `<title> is ${t.length} chars (max 70)`);
    if (titles.has(t)) fail(file, `duplicate <title> with ${titles.get(t)}`);
    titles.set(t, path);
  }

  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  if (!desc) {
    fail(file, "missing meta description");
  } else {
    const d = desc[1].trim();
    if (d.length < 50) fail(file, `meta description too short (${d.length})`);
    if (d.length > 170) fail(file, `meta description too long (${d.length})`);
    if (descriptions.has(d)) fail(file, `duplicate meta description with ${descriptions.get(d)}`);
    descriptions.set(d, path);
  }

  if (!is404 && !/<link rel="canonical" href="https:\/\/hagen-kollegen\.de[^"]*">/.test(html)) {
    fail(file, "missing absolute canonical URL");
  }

  if (!/<meta name="viewport" content="width=device-width, initial-scale=1">/.test(html)) {
    fail(file, "missing viewport meta");
  }

  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) fail(file, `expected exactly one <h1>, found ${h1s.length}`);

  if (!/class="skip-link"/.test(html)) fail(file, "missing skip link");
  if (!/<main id="main">/.test(html)) fail(file, 'missing <main id="main">');
  if (!/aria-label="Hauptnavigation"/.test(html)) fail(file, "missing labelled main navigation");

  // images: alt attribute is mandatory (empty allowed for decorative images)
  for (const img of html.match(/<img\b[^>]*>/g) || []) {
    if (!/\salt=/.test(img)) fail(file, `<img> without alt: ${img.slice(0, 80)}`);
    if (!/\swidth="/.test(img) || !/\sheight="/.test(img)) {
      fail(file, `<img> without width/height: ${img.slice(0, 80)}`);
    }
  }

  // no protocol-relative or insecure external assets
  if (/(?:src|href)="http:\/\//.test(html)) fail(file, "insecure http:// link or asset");
  if (/<script[^>]+src="https?:/.test(html)) fail(file, "third-party script");
  if (/href="#"/.test(html)) fail(file, 'empty link href="#"');

  // structured data: parse it and require the entity graph per page type
  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const parsedJsonLd = [];
  for (const [, raw] of jsonLdBlocks) {
    try {
      parsedJsonLd.push(JSON.parse(raw));
    } catch {
      fail(file, "invalid JSON-LD");
    }
  }

  const schemaTypes = new Set();
  for (const data of parsedJsonLd) {
    for (const node of data["@graph"] ?? [data]) {
      for (const type of [].concat(node["@type"] ?? [])) {
        if (type) schemaTypes.add(type);
      }
    }
  }

  if (path === "/") {
    for (const type of ["LegalService", "WebSite", "WebPage"]) {
      if (!schemaTypes.has(type)) fail(file, `missing ${type} JSON-LD`);
    }
  }

  if (path.startsWith("/rechtsgebiete/") && path !== "/rechtsgebiete.html") {
    for (const type of ["WebPage", "Service", "FAQPage", "BreadcrumbList"]) {
      if (!schemaTypes.has(type)) fail(file, `missing ${type} JSON-LD`);
    }
    if (!/"dateModified"\s*:/.test(html)) fail(file, "missing dateModified");
    if (!/class="answer"/.test(html)) fail(file, "missing answer-first paragraph");

    const faqCount = (html.match(/<summary>/g) || []).length;
    if (faqCount < 6) warn(file, `only ${faqCount} FAQ entries (target: 6+)`);

    const faqPage = parsedJsonLd
      .flatMap((data) => data["@graph"] ?? [data])
      .find((node) => node["@type"] === "FAQPage");
    if (faqPage && (faqPage.mainEntity?.length ?? 0) !== faqCount) {
      fail(file, `FAQPage has ${faqPage.mainEntity?.length ?? 0} entries but page has ${faqCount} <summary> blocks`);
    }
  }

  if (path.startsWith("/team/")) {
    for (const type of ["WebPage", "Person", "BreadcrumbList"]) {
      if (!schemaTypes.has(type)) fail(file, `missing ${type} JSON-LD`);
    }
    if (!/"dateModified"\s*:/.test(html)) fail(file, "missing dateModified");
  }

  // placeholder tracking (legal facts that only the firm can confirm)
  const placeholders = html.match(/data-placeholder="([^"]+)"/g) || [];
  if (placeholders.length) {
    const keys = placeholders.map((p) => p.match(/"([^"]+)"/)[1]);
    const msg = `contains ${placeholders.length} unconfirmed legal placeholder(s): ${keys.join(", ")}`;
    STRICT ? fail(file, msg) : warn(file, msg);
  }

  // internal links must resolve
  for (const m of html.matchAll(/href="(\/[^"#]*)"/g)) {
    const href = m[1];
    if (href.startsWith("//")) continue;
    const target = join(SITE, href);
    const candidates = [target, join(target, "index.html")];
    if (!candidates.some((c) => existsSync(c) && statSync(c).isFile())) {
      fail(file, `broken internal link: ${href}`);
    }
  }
}

/* --------------------------------------------------- cross-page consistency */
const REQUIRED_NAV = ["/kanzlei.html", "/rechtsgebiete.html", "/team.html", "/kontakt.html"];
const REQUIRED_LEGAL = ["/impressum.html", "/datenschutz.html", "/barrierefreiheit.html"];

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  for (const href of [...REQUIRED_NAV, ...REQUIRED_LEGAL]) {
    if (!html.includes(`href="${href}"`)) fail(file, `navigation/footer is missing ${href}`);
  }
  if (!/assets\/css\/style\.css/.test(html)) fail(file, "stylesheet not linked");
  if (!/assets\/js\/main\.js/.test(html)) fail(file, "main.js not linked");
}

/* --------------------------------------------------------------- sitemap */
const sitemapPath = join(SITE, "sitemap.xml");
if (!existsSync(sitemapPath)) {
  fail(sitemapPath, "missing sitemap.xml");
} else {
  const sitemap = readFileSync(sitemapPath, "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const base = "https://hagen-kollegen.de";
  for (const loc of locs) {
    const p = loc.replace(base, "");
    const target = p === "/" ? join(SITE, "index.html") : join(SITE, p);
    if (!existsSync(target)) fail(sitemapPath, `sitemap entry without file: ${p}`);
  }
  const indexable = htmlFiles
    .filter((f) => rel(f) !== "/404.html")
    .filter((f) => !readFileSync(f, "utf8").includes('name="robots" content="noindex"'))
    .map((f) => (rel(f) === "/index.html" ? "/" : rel(f)));
  for (const p of indexable) {
    if (!locs.includes(base + p)) fail(sitemapPath, `indexable page missing from sitemap: ${p}`);
  }
}

/* ---------------------------------------------------------------- robots */
const robotsPath = join(SITE, "robots.txt");
if (!existsSync(robotsPath)) {
  fail(robotsPath, "missing robots.txt");
} else {
  const robots = readFileSync(robotsPath, "utf8");
  if (!/Sitemap: https:\/\/hagen-kollegen\.de\/sitemap\.xml/.test(robots)) {
    fail(robotsPath, "robots.txt does not reference the sitemap");
  }
}

/* --------------------------------------------------------------- assets */
const css = readFileSync(join(SITE, "assets/css/style.css"), "utf8");
const js = readFileSync(join(SITE, "assets/js/main.js"), "utf8");
if (css.length > 26_000) warn(join(SITE, "assets/css/style.css"), `CSS is ${(css.length / 1024).toFixed(1)} KB (budget 26 KB)`);
if (js.length > 6_000) warn(join(SITE, "assets/js/main.js"), `JS is ${(js.length / 1024).toFixed(1)} KB (budget 6 KB)`);

/* ---------------------------------------------------------------- report */
const label = (n) => (n === 1 ? "1 issue" : `${n} issues`);
for (const w of warnings) console.warn(`⚠️  ${w}`);
for (const e of errors) console.error(`✖  ${e}`);

if (errors.length) {
  console.error(`\n✖ ${label(errors.length)} — build failed.`);
  process.exit(1);
}

console.log(
  `✔ ${htmlFiles.length} pages checked — ${warnings.length ? label(warnings.length) + " (warnings)" : "no issues"}.`
);
if (STRICT && warnings.some((w) => w.includes("placeholder"))) {
  console.error("✖ strict mode: unconfirmed legal placeholders remain.");
  process.exit(1);
}
