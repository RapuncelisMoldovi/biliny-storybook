#!/usr/bin/env node
// The 4 px rule, applied to spacing only: padding, margin, gap and inset offsets.
// Fixed component metrics (a 10 px bar, a 36 px control) are exempt by design.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src");
const SPACING = /(?:^|[;{\s])(padding|margin|gap|row-gap|column-gap|top|right|bottom|left)(?:-[a-z]+)?\s*:\s*([^;{}]+);/g;

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (entry.endsWith(".css")) out.push(full);
  }
  return out;
}

const problems = [];
for (const file of walk(src)) {
  const display = relative(root, file).replace(/\\/g, "/");
  const text = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  for (const match of text.matchAll(SPACING)) {
    const value = match[2];
    if (value.includes("calc(") || value.includes("var(")) continue;
    for (const number of value.matchAll(/(-?\d+(?:\.\d+)?)px/g)) {
      const px = Number(number[1]);
      if (px % 4 !== 0) {
        problems.push(`${display}: ${match[1]}: ${value.trim()} (${px} is not a multiple of 4)`);
      }
    }
  }
}

if (problems.length) {
  console.error(`spacing: ${problems.length} off-grid value(s)`);
  for (const problem of problems) console.error("  " + problem);
  process.exit(1);
}
console.log("spacing: ok (4 px grid)");
