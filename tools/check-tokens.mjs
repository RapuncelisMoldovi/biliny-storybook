#!/usr/bin/env node
// Fails when a colour literal appears outside the generated token file, or when a
// component references a custom property that no token defines.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src");
const tokenFiles = new Set(["tokens.css", "tokens.ts", "tokens.json"]);
const ignored = [/fixtures[\\/]data[\\/]/, /fixtures\.lock\.json$/];

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "node_modules") continue;
      walk(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

const defined = new Set();
const defineSource = readFileSync(join(src, "tokens/tokens.css"), "utf8");
for (const match of defineSource.matchAll(/(--[a-z0-9-]+)\s*:/g)) defined.add(match[1]);

// Houdini registered properties are defined where they are declared, not in tokens.css.
for (const file of walk(src)) {
  if (!file.endsWith(".css")) continue;
  for (const match of readFileSync(file, "utf8").matchAll(/@property\s+(--[a-z0-9-]+)/g)) {
    defined.add(match[1]);
  }
}

const problems = [];
let scanned = 0;

for (const file of walk(src)) {
  const name = file.split(/[\\/]/).pop();
  if (tokenFiles.has(name) || ignored.some((pattern) => pattern.test(file))) continue;
  if (!/\.(css|tsx?|mdx?)$/.test(name)) continue;
  const text = readFileSync(file, "utf8");
  const display = relative(root, file).replace(/\\/g, "/");
  scanned += 1;

  for (const match of text.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    problems.push(`${display}: colour literal ${match[0]}`);
  }
  for (const match of text.matchAll(/\brgba?\(/g)) {
    problems.push(`${display}: rgb()/rgba() literal`);
  }
  for (const match of text.matchAll(/var\((--[a-z0-9-]+)/g)) {
    if (!defined.has(match[1])) problems.push(`${display}: unknown token ${match[1]}`);
  }
}

if (problems.length) {
  console.error(`tokens: ${problems.length} problem(s)`);
  for (const problem of problems) console.error("  " + problem);
  process.exit(1);
}
console.log(`tokens: ok (${scanned} files, ${defined.size} custom properties)`);
