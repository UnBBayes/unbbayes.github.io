#!/usr/bin/env node
// Fails when a published news post names a release that is not published (UnBBayes/unbbayes#2664).
// See scripts/lib/news-releases.mjs for the rule. Runs in check.yml on every pull request, with the
// workflow's read-only GITHUB_TOKEN; run it by hand the same way:
//
//   node scripts/check-news-releases.mjs
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { fetchReleases, publishedTags } from "./lib/releases.mjs";
import { unpublishedIn } from "./lib/news-releases.mjs";

const NEWS = fileURLToPath(new URL("../src/content/news", import.meta.url));
const posts = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? posts(path) : name.endsWith(".md") ? [path] : [];
  });

const published = publishedTags(await fetchReleases());
let bad = 0;
for (const path of posts(NEWS)) {
  for (const n of unpublishedIn(readFileSync(path, "utf8"), published)) {
    bad++;
    console.log(`${path.slice(NEWS.length - "src/content/news".length)}: names ${n.name} (${n.kind}), but ${n.tag} is not a published release`);
  }
}
if (bad) {
  console.log(`\n${bad} unpublished release(s) named by live posts. Keep the post draft: true until the release is published, or list a deliberate forward reference in its front matter: mentionsUnreleased: ["<tag>"].`);
}
process.exit(bad ? 1 : 0);
