#!/usr/bin/env node
/**
 * Verifies that every redirect in deploy/redirects.conf points at a file that
 * exists in site/ — a redirect to a 404 is worse than no redirect at all.
 */
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = join(ROOT, "site");

const lines = readFileSync(join(ROOT, "deploy/redirects.conf"), "utf8").split("\n");
const errors = [];
let checked = 0;

for (const line of lines) {
  const row = line.trim();
  if (!row || row.startsWith("#")) continue;

  const parts = row.split(/\s+/);
  if (parts.length < 3) continue;

  const [from, to, status] = parts;
  if (status !== "301" && status !== "302" && status !== "410") {
    errors.push(`unknown status "${status}" for ${from}`);
    continue;
  }
  if (to === "-" || status === "410") continue;
  if (from.includes("*")) continue;

  checked++;
  const target = to === "/" ? join(SITE, "index.html") : join(SITE, to);
  if (!existsSync(target)) errors.push(`${from} → ${to}: target does not exist`);
}

const hosts = (readFileSync(join(ROOT, "deploy/redirects.conf"), "utf8").match(/^#[a-z]+:\/\//gm) || []).length;

for (const e of errors) console.error(`✖ ${e}`);
if (errors.length) process.exit(1);
console.log(`✔ ${checked} redirects point at existing files${hosts ? ` (${hosts} host rules are documented, not automated)` : ""}.`);
