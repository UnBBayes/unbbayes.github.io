/**
 * Site analytics and search-engine files (issue UnBBayes/unbbayes#1309).
 *
 * Every page loads the GoatCounter script for the "unbbayes" site code, and robots.txt points
 * crawlers at both sitemaps: the site's (from @astrojs/sitemap) and the docs' (from MkDocs).
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

describe("GoatCounter", () => {
  it("is loaded from the shared layout with the site's code", () => {
    expect(read("src/layouts/Base.astro")).toContain(
      '<script data-goatcounter="https://unbbayes.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>',
    );
  });
});

describe("robots.txt", () => {
  const robots = read("public/robots.txt");

  it("allows crawling", () => {
    expect(robots).toMatch(/^User-agent: \*$/m);
    expect(robots).not.toMatch(/^Disallow: \/$/m);
  });

  it("lists the site and docs sitemaps", () => {
    expect(robots).toContain("Sitemap: https://unbbayes.org/sitemap-index.xml");
    expect(robots).toContain("Sitemap: https://unbbayes.org/unbbayes/sitemap.xml");
  });
});

describe("sitemap integration", () => {
  it("is enabled in the Astro config, with the site URL set", () => {
    const config = read("astro.config.mjs");
    expect(config).toContain("integrations: [sitemap()]");
    expect(config).toContain("site: 'https://unbbayes.org'");
  });
});
