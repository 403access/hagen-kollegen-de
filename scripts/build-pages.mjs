#!/usr/bin/env node
/**
 * Builds a preview copy of site/ for GitHub Pages.
 *
 * Differences to the production build (which is just site/ as-is):
 *   1. every page gets <meta name="robots" content="noindex, nofollow">
 *   2. robots.txt allows crawling (so the noindex is actually seen) but
 *      carries no sitemap
 *   3. sitemap.xml is not shipped
 *   4. root-absolute URLs are prefixed with BASE_PATH, because a GitHub Pages
 *      project site lives under /<repository>/
 *
 * Usage:
 *   node scripts/build-pages.mjs
 *   BASE_PATH=/my-repo OUT_DIR=/tmp/preview node scripts/build-pages.mjs
 */
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, dirname, relative, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDocs } from "./build-docs.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "site");
const OUT = process.env.OUT_DIR
  ? (isAbsolute(process.env.OUT_DIR) ? process.env.OUT_DIR : join(ROOT, process.env.OUT_DIR))
  : join(ROOT, "_site");

let base = (process.env.BASE_PATH ?? "").replace(/\/+$/, "");
if (base && !base.startsWith("/")) base = "/" + base;

if (existsSync(OUT)) rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

cpSync(SRC, OUT, { recursive: true, filter: (src) => !src.includes("__MACOSX") });
rmSync(join(OUT, "sitemap.xml"), { force: true });

const NOINDEX =
  '<meta name="robots" content="noindex, nofollow">\n' +
  '<meta name="googlebot" content="noindex, nofollow">';

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = walk(OUT);
let pages = 0;

for (const file of files) {
  if (file.endsWith(".html")) {
    let html = readFileSync(file, "utf8");

    // 1. strip any existing robots meta (the 404 page has one) …
    html = html.replace(/<meta name="robots"[^>]*>\s*/g, "");
    html = html.replace(/<meta name="googlebot"[^>]*>\s*/g, "");

    // 2. … and add the preview one right after the viewport declaration
    html = html.replace(
      /(<meta name="viewport"[^>]*>)/,
      `$1\n${NOINDEX}`
    );

    // 3. make root-absolute URLs work under /<repo>/
    if (base) {
      html = html.replace(
        /\b(href|src|srcset)="\/(?!\/)/g,
        (_m, attr) => `${attr}="${base}/`
      );
    }

    if (!html.includes('content="noindex')) {
      throw new Error(`noindex injection failed for ${relative(ROOT, file)}`);
    }
    writeFileSync(file, html);
    pages++;
  }

  if (file.endsWith("site.webmanifest")) {
    let json = readFileSync(file, "utf8");
    if (base) {
      json = json.replace(/"\/assets\//g, `"${base}/assets/`);
      json = json.replace(/"start_url":\s*"\/"/, `"start_url": "${base}/"`);
    }
    writeFileSync(file, json);
  }
}

// 4. staging robots.txt: allow crawling so the noindex meta is visible to bots
writeFileSync(
  join(OUT, "robots.txt"),
  [
    "# Preview deployment — not the production site.",
    "# Every page carries <meta name=\"robots\" content=\"noindex, nofollow\">.",
    "# Crawling is intentionally allowed so that crawlers can read the noindex.",
    "User-agent: *",
    "Allow: /",
    "",
  ].join("\n")
);

// 5. do not let GitHub Pages run Jekyll over the output
writeFileSync(join(OUT, ".nojekyll"), "");

// 6. render docs/ to /docs/ (noindex, confidential documents excluded)
const docs = buildDocs({ base, outDir: OUT });
console.log(`  docs: ${docs.pages} pages${docs.skipped.length ? `, kept private: ${docs.skipped.join(", ")}` : ""}`);

// 7. sanity check: no unprefixed root-absolute references left
const leftovers = [];
for (const file of walk(OUT)) {
  if (!/\.(html|css|js|webmanifest)$/.test(file)) continue;
  const text = readFileSync(file, "utf8");
  const matches = text.match(/(?:href|src|srcset|url\()"\/(?!\/)/g);
  if (matches) leftovers.push(`${relative(OUT, file)}: ${matches.length}`);
}
if (leftovers.length) {
  console.error("✖ root-absolute URLs not rewritten:\n  " + leftovers.join("\n  "));
  process.exit(1);
}

const indexed = walk(OUT).filter((f) => f.endsWith(".html")).length;
console.log(`✔ preview built: ${indexed} pages, noindex on all, base path "${base || "/"}"`);
console.log(`  output: ${relative(ROOT, OUT)}`);
