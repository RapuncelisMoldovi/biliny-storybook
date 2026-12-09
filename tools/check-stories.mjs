#!/usr/bin/env node
// Every component, pattern and screen owns a story file with autodocs. A component
// without a story is invisible to review, which makes it untested in practice.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src");
const AREAS = ["components", "patterns", "screens"];

const problems = [];
const rows = [];

for (const area of AREAS) {
  const dir = join(src, area);
  if (!existsSync(dir)) continue;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (!statSync(full).isDirectory()) continue;
    const storyName = readdirSync(full).find((file) => file.endsWith(".stories.tsx"));
    const story = storyName ? join(full, storyName) : join(full, `${entry}.stories.tsx`);
    const display = relative(root, full).replace(/\\/g, "/");
    if (!storyName) {
      problems.push(`${display}: no *.stories.tsx`);
      continue;
    }
    const text = readFileSync(story, "utf8");
    if (!text.includes("autodocs")) problems.push(`${display}: story has no autodocs tag`);
    if (!/export default meta/.test(text)) problems.push(`${display}: story has no default export`);
    const count = (text.match(/^export const \w+/gm) ?? []).length;
    rows.push({ area, name: entry, stories: count });
  }
}

const total = rows.reduce((sum, row) => sum + row.stories, 0);
if (problems.length) {
  console.error(`stories: ${problems.length} problem(s)`);
  for (const problem of problems) console.error("  " + problem);
  process.exit(1);
}
console.log(`stories: ok (${rows.length} entries, ${total} stories)`);
