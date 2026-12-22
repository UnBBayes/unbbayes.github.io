/**
 * Links from SourceForge to GitHub (issue UnBBayes/unbbayes#1122).
 *
 * GitHub is the project's home since December 2026: releases, issues and code live there, and
 * the SourceForge trackers are closed to new posts. The footer (shown on every page) and the
 * download page must therefore not send anyone to sourceforge.net, and must point to GitHub
 * instead. History links (news posts, the docs' archive pages) are out of scope here.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

// Strip comments so a note that mentions SourceForge does not hide or fake a real link.
const withoutComments = (source: string) => source.replace(/<!--[\s\S]*?-->/g, "");

/** Every href value in the source, in order. */
const hrefs = (source: string) => [...withoutComments(source).matchAll(/href="([^"]+)"/g)].map((m) => m[1]);

const footer = read("../src/components/Footer.astro");
const download = read("../src/pages/download.astro");

describe("footer: community links", () => {
  it("has no sourceforge.net link", () => {
    expect(hrefs(footer).filter((h) => /sourceforge\.net|sf\.net/i.test(h))).toEqual([]);
  });

  it("sends feature requests and bug reports to GitHub issues", () => {
    expect(footer).toContain('href="https://github.com/UnBBayes/unbbayes/issues/new?labels=enhancement">Feature requests</a>');
    expect(footer).toContain('href="https://github.com/UnBBayes/unbbayes/issues/new?labels=bug">Report a bug</a>');
    // UnBBayes/unbbayes#1954: questions go to GitHub Discussions.
    expect(footer).toContain('href="https://github.com/UnBBayes/unbbayes/discussions">Discussions</a>');
  });
});

describe("download page", () => {
  it("has no sourceforge.net link", () => {
    expect(hrefs(download).filter((h) => /sourceforge\.net|sf\.net/i.test(h))).toEqual([]);
  });

  it("downloads from GitHub Releases", () => {
    const links = hrefs(download);
    // releases/latest is whichever product shipped last (UnBBayes/unbbayes#1107): the page links each product's
    // own release instead (tests/releases.test.ts), plus the list of every release.
    expect(links).toContain("https://github.com/UnBBayes/unbbayes/releases");
  });
});
