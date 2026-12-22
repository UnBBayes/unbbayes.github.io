#!/usr/bin/env node
// Compares the release pins in src/data/releases.ts with GitHub (issue UnBBayes/unbbayes#1107).
//
// For each product, finds the newest published final release whose tag has the product's prefix (the core's
// "v" prefix takes only tags that start with "v" and a digit) and reports any pin that is behind.
// Needs the network; run it when a product is released:
//
//   node scripts/check-releases.mjs          # exit 1 when a pin is behind
//
// It reads the public GitHub API without a token (60 requests an hour per address); one run makes one or two.
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../src/data/releases.ts", import.meta.url), "utf8");
const pins = [...source.matchAll(/id: "([^"]+)",[\s\S]*?tag: "([^"]+)",\s*prefix: "([^"]+)"/g)]
  .map(([, id, tag, prefix]) => ({ id, tag, prefix }));

const FINAL = /^\d+\.\d+\.\d+(-p\d+)?$/;
const releases = [];
for (let page = 1; page <= 3; page++) {
  const res = await fetch(`https://api.github.com/repos/UnBBayes/unbbayes/releases?per_page=100&page=${page}`, {
    headers: { accept: "application/vnd.github+json", "user-agent": "unbbayes-site-check-releases" },
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const batch = await res.json();
  releases.push(...batch);
  if (batch.length < 100) break;
}

let behind = 0;
for (const pin of pins) {
  const newest = releases
    .filter((r) => !r.draft && !r.prerelease && r.tag_name.startsWith(pin.prefix))
    .filter((r) => FINAL.test(r.tag_name.slice(pin.prefix.length)))
    .sort((a, b) => b.published_at.localeCompare(a.published_at))[0];
  const status = !newest ? "no release found" : newest.tag_name === pin.tag ? "ok" : `behind: newest is ${newest.tag_name}`;
  if (status !== "ok") behind++;
  console.log(`${pin.id.padEnd(9)} ${pin.tag.padEnd(22)} ${status}`);
}
process.exit(behind ? 1 : 0);
