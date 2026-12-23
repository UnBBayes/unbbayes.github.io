#!/usr/bin/env node
// Compares the release pins in src/data/releases.ts with GitHub (issue UnBBayes/unbbayes#1107).
//
// For each product, finds the newest published final release whose tag has the product's prefix (the core's
// "v" prefix takes only tags that start with "v" and a digit) and reports any pin that is behind.
// Needs the network; run it when a product is released:
//
//   node scripts/check-releases.mjs          # exit 1 when a pin is behind
//
// It reads the public GitHub API, with GITHUB_TOKEN when set (60 requests an hour per address without one);
// the fetch is shared with check-news-releases.mjs (scripts/lib/releases.mjs).
import { readFileSync } from "node:fs";
import { fetchReleases } from "./lib/releases.mjs";

const source = readFileSync(new URL("../src/data/releases.ts", import.meta.url), "utf8");
const pins = [...source.matchAll(/id: "([^"]+)",[\s\S]*?tag: "([^"]+)",\s*prefix: "([^"]+)"/g)]
  .map(([, id, tag, prefix]) => ({ id, tag, prefix }));

const FINAL = /^\d+\.\d+\.\d+(-p\d+)?$/;
const releases = await fetchReleases();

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
