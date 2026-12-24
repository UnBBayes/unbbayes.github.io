/**
 * The rules of scripts/check-releases.mjs, without the network (UnBBayes/unbbayes#3694): the download page names
 * the newest final release of every product.
 */
import { describe, expect, it } from "vitest";
// @ts-expect-error a plain script without types
import { compareDownloadPage, parseTag } from "../scripts/lib/download-page.mjs";
import { RELEASES } from "../src/data/releases";

const release = (tag_name: string, more = {}) => ({ tag_name, draft: false, prerelease: false, ...more });
const CORE = { id: "desktop", tag: "v4.52.0", prefix: "v" };
const PLUGINS = { id: "plugins", tag: "plugins-v4.50.0-p4", prefix: "plugins-v" };
const problems = (pins: object[], releases: object[]) =>
  compareDownloadPage(pins, releases).filter((r: { ok: boolean }) => !r.ok).map((r: { tag: string; status: string }) => `${r.tag}: ${r.status}`);

describe("the download page's lines", () => {
  it("are right when each names its product's newest final release", () => {
    expect(problems([CORE, PLUGINS], [release("v4.52.0"), release("v4.51.0"), release("plugins-v4.50.0-p4")])).toEqual([]);
  });

  it("fail when a product has a newer release", () => {
    expect(problems([CORE], [release("v4.53.0"), release("v4.52.0")])).toEqual(["v4.52.0: not the newest release: that is v4.53.0"]);
    expect(problems([PLUGINS], [release("plugins-v4.50.0-p10"), release("plugins-v4.50.0-p4")]))
      .toEqual(["plugins-v4.50.0-p4: not the newest release: that is plugins-v4.50.0-p10"]);
  });

  it("fail when a line names a release that isn't there", () => {
    expect(problems([CORE], [])).toEqual(["v4.52.0: no release found"]);
  });

  it("stay right when an older version gets a fix later", () => {
    const releases = [release("v4.51.1", { published_at: "2026-12-26" }), release("v4.52.0", { published_at: "2026-12-24" })];
    expect(problems([CORE], releases)).toEqual([]);
  });

  it("ignore drafts, pre-releases and test versions", () => {
    const releases = [release("v4.53.0", { draft: true }), release("v4.54.0", { prerelease: true }), release("v4.53.0-rc1"), release("v4.52.0")];
    expect(problems([CORE], releases)).toEqual([]);
  });
});

describe("a product without a line", () => {
  it("fails, with its newest release named", () => {
    expect(problems([CORE], [release("v4.52.0"), release("cli-v1.0.0"), release("cli-v1.1.0")]))
      .toEqual(["cli-v1.1.0: this product has no line on the download page"]);
  });

  it("fails too when its tag has a form nobody planned for", () => {
    expect(problems([CORE], [release("v4.52.0"), release("gallery-2027.01")])).toEqual(["gallery-2027.01: can't tell this tag's product and version"]);
  });

  it("is fine for docs releases, which are no download", () => {
    expect(problems([CORE], [release("v4.52.0"), release("docs-v4.51.0.1"), release("docs-v4.49.0")])).toEqual([]);
  });
});

it("reads the tag of every line on the page", () => {
  for (const r of RELEASES) expect(parseTag(r.tag)?.prefix, r.tag).toBe(r.prefix);
});
