#!/usr/bin/env node
/**
 * Renders docs/*.md into static HTML for the GitHub Pages preview.
 *
 * Called by scripts/build-pages.mjs, so `node scripts/build-pages.mjs` produces
 * both the site preview and the documentation preview.
 *
 * Output: <out>/docs/index.html + <out>/docs/<slug>.html + docs/assets/
 *
 * Rules:
 *   - every page is noindex/nofollow, like the site preview
 *   - links between docs are rewritten from .md to .html
 *   - links into the repository (../research/, ../deploy/, ../README.md) point
 *     at GitHub, because those paths are not part of the Pages artifact
 *   - client-facing commercial documents (offer, outreach e-mail, legal
 *     checklist) are NOT published unless DOCS_INCLUDE_CONFIDENTIAL=1
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "docs");

/** Commercial / client-facing documents that stay out of the public preview. */
const CONFIDENTIAL = new Set([
  "06-angebot.md",
  "07-anschreiben.md",
  "legal-checklist.md",
]);

const DESCRIPTIONS = {
  "01-analysis.md": "Status quo: technical, UX, SEO, legal, accessibility, hosting",
  "02-concept.md": "Target state: information architecture, page types, design system",
  "03-comparison.md": "Before/after matrix with measurable targets",
  "04-corporate-identity.md": "Corporate identity extracted from the old site, refined design system",
  "05-hosting-and-deployment.md": "Hosting findings, deployment runbook, rollback, handover",
  "06-angebot.md": "Offer, ready to send",
  "07-anschreiben.md": "Outreach e-mail, ready to send",
  "08-qa.md": "Test matrix and measured results",
  "09-seo-aeo-geo-llmo.md": "SEO vs. AEO vs. GEO vs. LLMO: audit and change plan",
  "10-search-visibility-implementation.md": "P0 implementation: entity graph, answer blocks, robots, intake, QA",
  "legal-checklist.md": "Sign-off checklist for the firm before go-live",
};

const REPO = process.env.GITHUB_REPOSITORY || "403access/hagen-kollegen-de";
const BRANCH = "main";

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function slugify(html) {
  const slug = html
    .replace(/<[^>]+>/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  // HTML ids must begin with a letter
  return /^\p{L}/u.test(slug) ? slug : `h-${slug}`;
}

marked.use({
  gfm: true,
  renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      const id = slugify(text);
      return `<h${depth} id="${id}">${text}<a class="heading-anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a></h${depth}>\n`;
    },
  },
});

function firstHeading(markdown, fallback) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

/** Links to repository files that are not part of the Pages output. */
function repoUrl(path, isDirectory) {
  const clean = path.replace(/^(\.\.\/)+/, "").replace(/\/+$/, "");
  return `https://github.com/${REPO}/${isDirectory ? "tree" : "blob"}/${BRANCH}/${clean}`;
}

function rewriteLinks(markdown, published) {
  return markdown.replace(/\]\(([^)\s]+)(#[^)\s]+)?\)/g, (match, target, hash = "") => {
    // external, mail, anchor-only and absolute URLs stay untouched
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/|#)/i.test(target)) return match;

    const [path, query = ""] = target.split("?");
    const suffix = (query ? `?${query}` : "") + hash;

    if (path.startsWith("../")) {
      const isDirectory = path.endsWith("/");
      return `](${repoUrl(path, isDirectory)}${hash})`;
    }

    if (path.endsWith(".md")) {
      const name = basename(path);
      const github = !published.has(name);
      return github
        ? `](${repoUrl(`docs/${path}`, false)}${hash})`
        : `](${path.replace(/\.md$/, ".html")}${suffix})`;
    }

    return match;
  });
}

function layout({ title, body, nav, base, isIndex = false }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="googlebot" content="noindex, nofollow">
<title>${isIndex ? "hagen-kollegen.de — Documentation" : `${esc(title)} · Docs`}</title>
<link rel="stylesheet" href="docs.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="docs-top">
  <a class="docs-brand" href="index.html">
    <span class="docs-brand-mark">HK</span>
    <span class="docs-brand-text"><strong>hagen-kollegen.de</strong><small>Relaunch documentation</small></span>
  </a>
  <nav class="docs-topnav" aria-label="Preview">
    <a href="${base}/">Site preview →</a>
  </nav>
</header>
<div class="docs-shell">
  <aside class="docs-sidebar">
    <nav aria-label="Documents">
      <p class="docs-sidebar-title">Documents</p>
      <ul>${nav}</ul>
    </nav>
    <p class="docs-sidebar-note">Noindex preview. Not the production site.</p>
  </aside>
  <main id="main" class="docs-main">
${body}
    <footer class="docs-footer">
      <p>${isIndex ? "" : `<a href="index.html">← All documents</a> · `}<a href="${base}/">Site preview</a> · <a href="https://github.com/${REPO}">Repository</a></p>
      <p>Every page is served with <code>noindex, nofollow</code>. Canonical site: <a href="https://hagen-kollegen.de/">hagen-kollegen.de</a>.</p>
    </footer>
  </main>
</div>
</body>
</html>
`;
}

function postProcess(html) {
  return html
    // marked emits HTML boolean attributes with empty values
    .replace(/<input([^>]*?)disabled=""/g, "<input$1disabled")
    .replace(/<input([^>]*?)checked=""/g, "<input$1checked")
    // markdown table alignment -> CSS instead of the deprecated align attribute
    .replace(/ align="(left|right|center)"/g, ' style="text-align: $1"')
    // escape stray ampersands such as "Q&As;" but keep the entities we use intact
    .replace(
      /&(?!(?:#\d+|#x[0-9a-fA-F]+|[aouAOU]uml|szlig|amp|lt|gt|quot|apos|nbsp|shy|mdash|ndash|hellip|laquo|raquo|copy|reg|euro|times|rarr);)/g,
      "&amp;"
    );
}

export function buildDocs({ base = "", outDir }) {
  const includeConfidential = process.env.DOCS_INCLUDE_CONFIDENTIAL === "1";
  const files = readdirSync(SRC)
    .filter((file) => file.endsWith(".md"))
    .filter((file) => includeConfidential || !CONFIDENTIAL.has(file))
    .sort();

  const docs = files.map((file) => {
    const markdown = readFileSync(join(SRC, file), "utf8");
    const title = firstHeading(markdown, basename(file, ".md"));
    return {
      file,
      markdown,
      title,
      slug: basename(file, ".md"),
      description: DESCRIPTIONS[file] ?? "",
    };
  });

  const published = new Set(docs.map((doc) => doc.file));
  const out = join(outDir, "docs");
  if (existsSync(out)) rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  const navFor = (current) =>
    docs
      .map((doc) => {
        const currentAttr = doc.file === current ? ' aria-current="page"' : "";
        return `<li><a href="${doc.slug}.html"${currentAttr}>${esc(doc.title)}</a></li>`;
      })
      .join("\n        ");

  // 1. render every document
  for (const doc of docs) {
    const html = postProcess(marked.parse(rewriteLinks(doc.markdown, published)));
    const body = `    <article class="prose">\n${html}\n    </article>`;
    writeFileSync(
      join(out, `${doc.slug}.html`),
      layout({
        title: doc.title,
        body,
        nav: navFor(doc.file),
        base,
      })
    );
  }

  // 2. index page
  const cards = docs
    .map(
      (doc) => `      <li>
        <a href="${doc.slug}.html">
          <span class="card-num">${esc(doc.slug.slice(0, 2))}</span>
          <span class="card-body">
            <span class="card-title">${esc(doc.title)}</span>
            <span class="card-desc">${esc(doc.description)}</span>
          </span>
          <span class="card-arrow" aria-hidden="true">→</span>
        </a>
      </li>`
    )
    .join("\n");

  const indexBody = `    <div class="docs-intro">
      <p class="eyebrow">Relaunch package</p>
      <h1>Documentation</h1>
      <p class="lede">Analysis, concept, implementation and handover for the new
      <a href="https://hagen-kollegen.de/">hagen-kollegen.de</a>. This is a
      non-indexed preview of the working documents.</p>
    </div>
    <ul class="docs-cards">
${cards}
    </ul>`;

  writeFileSync(
    join(out, "index.html"),
    layout({
      title: "Documentation",
      body: indexBody,
      nav: navFor(null),
      base,
      isIndex: true,
    })
  );

  // 3. stylesheet and assets
  copyFileSync(join(SRC, "assets", "docs.css"), join(out, "docs.css"));
  const assets = join(SRC, "assets");
  for (const entry of readdirSync(assets)) {
    if (entry === "docs.css") continue;
    const source = join(assets, entry);
    const target = join(out, "assets", entry);
    mkdirSync(dirname(target), { recursive: true });
    if (statSync(source).isDirectory()) copyDir(source, target);
    else copyFileSync(source, target);
  }

  return { pages: docs.length + 1, skipped: includeConfidential ? [] : [...CONFIDENTIAL].filter((f) => existsSync(join(SRC, f))) };
}

function copyDir(from, to) {
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from)) {
    const source = join(from, entry);
    const target = join(to, entry);
    if (statSync(source).isDirectory()) copyDir(source, target);
    else copyFileSync(source, target);
  }
}
