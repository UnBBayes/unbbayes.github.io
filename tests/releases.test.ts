/**
 * The download page links each product's own release (issue UnBBayes/unbbayes#1107).
 *
 * GitHub's "latest release" is whichever product shipped last (web-v1.0.0 since 2026-12-16), so no page
 * may link releases/latest. src/data/releases.ts pins each product's current final release; these tests
 * check the pins' form. scripts/check-releases.mjs compares them with GitHub every day (it needs the
 * network; its rules are tested in tests/download-page.test.ts).
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { RELEASES, releaseUrl, versionOf } from "../src/data/releases";

const SRC = fileURLToPath(new URL("../src", import.meta.url));

/** Every file under a folder, recursively. */
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });

describe("release pins", () => {
  it("name each product once, with the desktop app first", () => {
    const ids = RELEASES.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids[0]).toBe("desktop");
    expect(ids).toEqual(expect.arrayContaining(["desktop", "plugins", "learning", "mebn", "mebn-learning", "web", "mcp", "python"]));
  });

  it("are final releases with the product's own prefix", () => {
    for (const r of RELEASES) {
      expect(r.tag.startsWith(r.prefix), r.id).toBe(true);
      // x.y.z, with a plug-in patch suffix such as -p2 allowed; never rc, alpha, beta, snapshot or legacy/
      expect(versionOf(r), r.id).toMatch(/^\d+\.\d+\.\d+(-p\d+)?$/);
      expect(r.tag, r.id).not.toMatch(/legacy\//);
    }
  });

  it("name no other version in the description than the one they link", () => {
    for (const r of RELEASES) {
      for (const version of r.what.match(/\d+\.\d+\.\d+(-p\d+)?/g) ?? []) {
        expect(version, r.id).toBe(versionOf(r));
      }
    }
  });

  it("point to older releases of the same product, each once, for the parts that the newest doesn't hold", () => {
    for (const r of RELEASES) {
      const tags = (r.rest ?? []).map((older) => older.tag);
      for (const tag of tags) expect(tag.startsWith(r.prefix), r.id).toBe(true);
      expect(new Set([r.tag, ...tags]).size, r.id).toBe(tags.length + 1);
    }
  });

  it("link guides on the documentation site", () => {
    for (const r of RELEASES) {
      if (r.guide) expect(r.guide.url, r.id).toMatch(/^https:\/\/unbbayes\.org\/unbbayes\/.+\/$/);
    }
  });

  it("keeps the core's prefix from swallowing another product's tag", () => {
    const desktop = RELEASES.find((r) => r.id === "desktop")!;
    expect(desktop.tag).toMatch(/^v\d/);
  });

  it("link the release's own page", () => {
    for (const r of RELEASES) {
      expect(releaseUrl(r)).toBe(`https://github.com/UnBBayes/unbbayes/releases/tag/${r.tag}`);
    }
  });
});

describe("no page links releases/latest", () => {
  it("in any file under src/", () => {
    const offenders = files(SRC).filter((f) => /\.(astro|ts|tsx|md|mdx|js|html)$/.test(f))
      .filter((f) => readFileSync(f, "utf8").replace(/<!--[\s\S]*?-->/g, "").replace(/^\s*(\/\/|\*).*$/gm, "")
        .includes("releases/latest"));
    expect(offenders).toEqual([]);
  });
});
