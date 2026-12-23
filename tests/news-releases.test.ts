/**
 * A live news post must not name a release that is not published (UnBBayes/unbbayes#2664). The rule is in
 * scripts/lib/news-releases.mjs; these tests give it a canned release list, so no network is used.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
// @ts-expect-error plain ESM script, no types
import { fetchReleases, publishedTags } from "../scripts/lib/releases.mjs";
// @ts-expect-error plain ESM script, no types
import { PRODUCT_NAMES, namedReleases, parsePost, staleDraftReleases, unpublishedIn } from "../scripts/lib/news-releases.mjs";
import { RELEASES } from "../src/data/releases";

const fixture = (name: string) => readFileSync(fileURLToPath(new URL(`./news-releases-fixtures/${name}`, import.meta.url)), "utf8");

/** What GitHub lists: published releases, a pre-release, and a draft. */
const RELEASE_LIST = [
  { tag_name: "v4.50.0", draft: false, prerelease: false },
  { tag_name: "mebn-v1.22.0", draft: false, prerelease: false },
  { tag_name: "learning-v1.16.0", draft: false, prerelease: false },
  { tag_name: "plugins-v4.49.0-p2", draft: false, prerelease: false },
  { tag_name: "web-v1.0.0-rc7", draft: false, prerelease: true },
  { tag_name: "mebn-v1.23.0", draft: true, prerelease: false },
];
const published = publishedTags(RELEASE_LIST);

describe("what a post names", () => {
  it("finds a tag, a release link and a product version in prose", () => {
    const names = namedReleases("See mebn-v1.23.0, [notes](https://github.com/UnBBayes/unbbayes/releases/tag/v4.51.0) and UnBBayes 4.52.0.");
    expect(names.map((n: { kind: string; tag: string }) => `${n.kind} ${n.tag}`)).toEqual(["link v4.51.0", "tag mebn-v1.23.0", "prose v4.52.0"]);
  });

  it("does not take a tag inside a longer tag, or a version of something else", () => {
    expect(namedReleases("web-v1.1.0 and java 21.0.13 and Node 22.23.4 and version 1.2.3")
      .map((n: { tag: string }) => n.tag)).toEqual(["web-v1.1.0"]);
  });
});

describe("a live post that names an unpublished release fails", () => {
  it("in each of the three forms", () => {
    const names = unpublishedIn(fixture("live-names-unpublished.md"), published).map((n: { kind: string; tag: string }) => `${n.kind} ${n.tag}`);
    expect(names).toEqual(["link v4.51.0", "tag learning-v1.17.0", "prose mebn-v1.23.0"]);
  });

  it("also in Portuguese", () => {
    expect(unpublishedIn(fixture("live-names-unpublished-pt.md"), published).map((n: { tag: string }) => n.tag)).toEqual(["mebn-v1.23.0"]);
  });

  it("when the title or the summary names it, not only the body", () => {
    expect(unpublishedIn(fixture("live-title-names-unpublished.md"), published).map((n: { tag: string }) => n.tag)).toEqual(["mebn-v1.23.0"]);
  });

  it("when the release is only a draft on GitHub", () => {
    expect(unpublishedIn("---\ndraft: false\n---\nmebn-v1.23.0 is out.", published).map((n: { tag: string }) => n.tag)).toEqual(["mebn-v1.23.0"]);
  });

  it("and with no draft field at all", () => {
    expect(unpublishedIn("---\ntitle: x\n---\nMEBN 1.23.0 fixes this.", published)).toHaveLength(1);
  });
});

describe("what passes", () => {
  it("a post that names only published releases", () => {
    expect(unpublishedIn(fixture("live-published.md"), published)).toEqual([]);
  });

  it("the Python language's version is not the Python client's", () => {
    expect(unpublishedIn(fixture("live-other-python.md"), new Set([...published, "python-v0.1.0"]))).toEqual([]);
    expect(unpublishedIn("---\ndraft: false\n---\nThe Python client 0.2.0 is out.", published).map((n: { tag: string }) => n.tag)).toEqual(["python-v0.2.0"]);
  });

  it("a version named twice is reported once", () => {
    expect(unpublishedIn("---\ndraft: false\n---\nCore v4.51.0, and UnBBayes 4.51.0 again.", published)).toHaveLength(1);
  });

  it("a pre-release counts as published", () => {
    expect(unpublishedIn("---\ndraft: false\n---\nweb-v1.0.0-rc7 is out.", published)).toEqual([]);
  });

  it("a post drafted ahead of its release", () => {
    expect(unpublishedIn(fixture("draft-names-unpublished.md"), published)).toEqual([]);
  });

  it("an explicit forward reference listed in the front matter", () => {
    expect(unpublishedIn(fixture("live-forward-reference.md"), published)).toEqual([]);
    expect(parsePost(fixture("live-forward-reference.md")).mentionsUnreleased).toEqual(["mebn-v1.24.0"]);
  });

  it("an older product version in prose that predates the product's GitHub releases", () => {
    expect(unpublishedIn("---\ndraft: false\n---\nLearning 1.2.6 and MEBN 1.21.0 and Plug-ins 4.49.0.", published)).toEqual([]);
  });
});

describe("the product names", () => {
  it("cover every tag prefix of the download page", () => {
    const prefixes = PRODUCT_NAMES.map((p: { prefix: string }) => p.prefix);
    for (const r of RELEASES) expect(prefixes).toContain(r.prefix);
  });
});

describe("the release list", () => {
  it("is fetched page by page with the token, and drafts do not count as published", async () => {
    const seen: string[] = [];
    const page = (n: number) => Array.from({ length: n === 1 ? 100 : 1 }, (_, i) => ({ tag_name: `x-v${n}.0.${i}`, draft: false }));
    const fake = async (url: string, init: { headers: Record<string, string> }) => {
      seen.push(`${url.slice(-6)} ${init.headers.authorization}`);
      return { ok: true, status: 200, json: async () => page(url.endsWith("page=1") ? 1 : 2) };
    };
    const all = await fetchReleases({ token: "t", fetchImpl: fake });
    expect(all).toHaveLength(101);
    expect(seen).toEqual(["page=1 Bearer t", "page=2 Bearer t"]);
    expect(published.has("mebn-v1.23.0")).toBe(false);
  });

  it("stops with an error when GitHub refuses", async () => {
    await expect(fetchReleases({ token: "", fetchImpl: async () => ({ ok: false, status: 403 }) })).rejects.toThrow("403");
  });
});

describe("a draft post after its release is published (#2665)", () => {
  const list = new Set([...published, "web-v1.0.0-rc7", "learning-v1.16.0"]);
  const stale = (text: string) => staleDraftReleases(text, list).map((r: { tag: string }) => r.tag);

  it("fails a draft whose title names a published final release", () => {
    expect(stale(fixture("draft-release-published.md"))).toEqual(["mebn-v1.22.0"]);
  });

  it("also in Portuguese", () => {
    expect(stale(fixture("draft-release-published-pt.md"))).toEqual(["learning-v1.16.0"]);
  });

  it("uses the release field when there is one", () => {
    expect(stale("---\ntitle: \"Something new\"\nrelease: v4.50.0\ndraft: true\n---\nb")).toEqual(["v4.50.0"]);
  });

  it("takes Plug-ins 4.49.0 for plugins-v4.49.0-p2", () => {
    expect(stale("---\ntitle: \"Plug-ins 4.49.0 p2\"\ndraft: true\n---\nb")).toEqual(["plugins-v4.49.0-p2"]);
  });

  it("tells a patch release by the pN in the title, not by an earlier sibling", () => {
    const only1 = new Set([...list, "plugins-v4.49.0-p1"].filter((t) => t !== "plugins-v4.49.0-p2"));
    const titled = (title: string) => staleDraftReleases(`---\ntitle: "${title}"\ndraft: true\n---\nb`, only1).map((r: { tag: string }) => r.tag);
    expect(titled("Plug-ins 4.49.0 p2")).toEqual([]);
    expect(titled("Plug-ins 4.49.0 p1")).toEqual(["plugins-v4.49.0-p1"]);
    expect(titled("Plug-ins 4.49.0")).toEqual([]);
  });

  it("reads draft: true and a quoted title with a trailing comment or a # inside", () => {
    expect(staleDraftReleases("---\ntitle: \"MEBN 1.22.0 #1\" # the headline\ndraft: true # waits for review\n---\nb", list)).toHaveLength(1);
    expect(unpublishedIn("---\ntitle: \"x\"\ndraft: true # not yet\n---\nMEBN 1.23.0.", published)).toEqual([]);
    expect(parsePost("---\ntitle: \"A # B\"\ndraft: false\n---\n").body).toContain("A # B");
  });

  it("passes a draft whose release is not out, or is only a pre-release", () => {
    expect(stale("---\ntitle: \"MEBN 1.23.0 is coming\"\ndraft: true\n---\nb")).toEqual([]);
    expect(stale("---\ntitle: \"Web 1.0.0 rc7\"\nrelease: web-v1.0.0-rc7\ndraft: true\n---\nb")).toEqual([]);
  });

  it("passes a draft that only names a published release in its body", () => {
    expect(stale("---\ntitle: \"Coming soon\"\ndraft: true\n---\nNeeds UnBBayes 4.50.0.")).toEqual([]);
  });

  it("passes a live post", () => {
    expect(stale("---\ntitle: \"MEBN 1.22.0\"\ndraft: false\n---\nb")).toEqual([]);
  });
});
