#!/usr/bin/env node
// One-way copy of the game's content data into the gallery, with a hash lock.
// Usage: node tools/sync-fixtures.mjs --from ../Biliny
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const fromIndex = args.indexOf("--from");
const source = resolve(root, fromIndex >= 0 ? args[fromIndex + 1] : "../Biliny");
const dataDir = join(source, "data");
const outDir = join(root, "src", "fixtures", "data");

mkdirSync(outDir, { recursive: true });
const files = readdirSync(dataDir).filter((file) => file.endsWith(".json"));
if (files.length === 0) {
  console.error("sync-fixtures: no JSON in " + dataDir);
  process.exit(1);
}

const hashes = {};
for (const file of files) {
  const target = join(outDir, file);
  copyFileSync(join(dataDir, file), target);
  hashes[file] = createHash("sha256").update(readFileSync(target)).digest("hex");
}

let commit = "unknown";
try {
  commit = execFileSync("git", ["-C", source, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
} catch {
  console.warn("sync-fixtures: source is not a git checkout, commit left as unknown");
}

writeFileSync(
  join(root, "src", "fixtures", "fixtures.lock.json"),
  JSON.stringify({ source: { repo: source.replace(/\\/g, "/"), commit }, files: hashes }, null, 2) + "\n",
  "utf8",
);
console.log(`sync-fixtures: ${files.length} files from ${source} @ ${commit.slice(0, 7)}`);
