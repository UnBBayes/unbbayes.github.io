#!/usr/bin/env node
// Checks that the download page names each product's newest final release (UnBBayes/unbbayes#1107, #3694).
//
// It fails when a line of src/data/releases.ts is behind GitHub, and when a product has a final release but no
// line. Docs releases (docs-v...) are no download and need none. The rules: scripts/lib/download-page.mjs.
// .github/workflows/download-page.yml runs it every day. By hand (needs the network):
//
//   node scripts/check-releases.mjs          # exit 1 when a line is behind or missing
//
// It reads the public GitHub API, with GITHUB_TOKEN when set (60 requests an hour per address without one);
// the fetch is shared with check-news-releases.mjs (scripts/lib/releases.mjs).
import { readFileSync } from "node:fs";
import { compareDownloadPage } from "./lib/download-page.mjs";
import { fetchReleases } from "./lib/releases.mjs";

// A line that this pattern misses shows up as a product without a line, so the check can't pass by mistake.
const source = readFileSync(new URL("../src/data/releases.ts", import.meta.url), "utf8");
const pins = [...source.matchAll(/id: "([^"]+)",[\s\S]*?tag: "([^"]+)",\s*prefix: "([^"]+)"/g)]
  .map(([, id, tag, prefix]) => ({ id, tag, prefix }));

const rows = compareDownloadPage(pins, await fetchReleases());
for (const { id, tag, status } of rows) console.log(`${id.padEnd(14)} ${tag.padEnd(22)} ${status}`);

if (rows.some((r) => !r.ok)) {
  console.log("\nUpdate src/data/releases.ts in a pull request to this site: one line per product, with its newest final release.");
  process.exit(1);
}
