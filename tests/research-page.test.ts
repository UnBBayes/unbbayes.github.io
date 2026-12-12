/**
 * Research page, "How this list was made" card (issue UnBBayes/unbbayes#1397).
 *
 * The SourceForge feature-request tracker is closed to posts, so readers who know a missing
 * paper are sent to a new GitHub issue instead, and the invitation appears once.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = readFileSync(new URL("../src/pages/research.astro", import.meta.url), "utf8");

describe("research page: missing-paper invitation", () => {
  it("appears exactly once", () => {
    expect(page.match(/paper that's missing\?/g) ?? []).toHaveLength(1);
  });

  it("opens a GitHub issue, not the closed SourceForge tracker", () => {
    expect(page).toContain('href="https://github.com/UnBBayes/unbbayes/issues/new?title=Missing%20paper%3A%20"');
    expect(page).not.toContain("sourceforge.net/p/unbbayes/feature-requests");
  });
});
