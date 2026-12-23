#!/usr/bin/env node
// Fails when a news post is still `draft: true` after its release is published (UnBBayes/unbbayes#2665).
// A draft is correct when it merges and wrong once the release is out, with no pull request open, so this
// runs on a schedule (.github/workflows/draft-after-release.yml) as well as on pull requests that touch news.
// See staleDraftReleases in scripts/lib/news-releases.mjs for which release a post is about.
//
//   node scripts/check-draft-posts.mjs        # needs GITHUB_TOKEN for more than 60 requests an hour
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { fetchReleases, publishedTags } from "./lib/releases.mjs";
import { staleDraftReleases } from "./lib/news-releases.mjs";

const NEWS = fileURLToPath(new URL("../src/content/news", import.meta.url));
const posts = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? posts(path) : name.endsWith(".md") ? [path] : [];
  });

const published = publishedTags(await fetchReleases());
let stale = 0;
for (const path of posts(NEWS)) {
  for (const { tag } of staleDraftReleases(readFileSync(path, "utf8"), published)) {
    stale++;
    console.log(`${path.slice(NEWS.length - "src/content/news".length)}: still draft: true, but ${tag} is published`);
  }
}
if (stale) {
  console.log(`\n${stale} news post(s) wait on a release that is out. Publish each (draft: false, its date) once the release links return 200; or, if a post is not about that release, set its front matter "release: <tag>" to the right one.`);
}
process.exit(stale ? 1 : 0);
