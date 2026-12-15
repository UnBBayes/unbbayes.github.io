/**
 * News about a release ships with that release (Rommel, 2026-12-12). The Web 1.0 post stays a
 * draft until web-v1.0.0 final is published; flip it back (and this test) in the final's publish
 * steps, together with site PR #18.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("posts about unreleased releases", () => {
  it("keeps the Web 1.0 post a draft until web-v1.0.0 final", () => {
    const post = readFileSync("src/content/news/2026-12-web-1-0.md", "utf8");
    const front = post.split("---")[1];
    expect(front).toMatch(/^draft: true$/m);
  });
});
