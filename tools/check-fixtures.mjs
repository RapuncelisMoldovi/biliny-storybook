#!/usr/bin/env node
// The fixture directory is generated. If someone edits it by hand, or the copy is
// incomplete, this fails before a story renders a number that no longer exists.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = join(root, "src", "fixtures", "data");
const lockPath = join(root, "src", "fixtures", "fixtures.lock.json");

if (!existsSync(lockPath)) {
  console.error("fixtures: fixtures.lock.json is missing; run node tools/sync-fixtures.mjs --from <game repo>");
  process.exit(1);
}

const lock = JSON.parse(readFileSync(lockPath, "utf8"));
const problems = [];
const present = new Set(readdirSync(dataDir).filter((file) => file.endsWith(".json")));

for (const [file, expected] of Object.entries(lock.files)) {
  if (!present.has(file)) {
    problems.push(`${file}: listed in the lock but missing on disk`);
    continue;
  }
  const actual = createHash("sha256").update(readFileSync(join(dataDir, file))).digest("hex");
  if (actual !== expected) problems.push(`${file}: hash mismatch (hand edited or stale)`);
}

for (const file of present) {
  if (!(file in lock.files)) problems.push(`${file}: not in the lock; re-run sync-fixtures`);
}

if (problems.length) {
  console.error(`fixtures: ${problems.length} problem(s)`);
  for (const problem of problems) console.error("  " + problem);
  process.exit(1);
}
console.log(`fixtures: ok (${present.size} files @ ${lock.source.commit.slice(0, 7)})`);
