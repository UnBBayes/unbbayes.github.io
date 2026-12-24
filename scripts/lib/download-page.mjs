// Which lines of the download page (src/data/releases.ts) don't name their product's newest release, and which
// products with a final release have no line at all (UnBBayes/unbbayes#1107, #3694).
//
// Pure functions, no network: the caller passes the pins and GitHub's release list.

/** Releases that are no download, so the page has no line for them. */
export const NOT_DOWNLOADS = ["docs-v"];

/** A final release's tag: the product's prefix, three numbers, and a patch number for the plug-ins. */
const FINAL = /^((?:[a-z0-9-]+-)?v)(\d+)\.(\d+)\.(\d+)(?:-p(\d+))?$/;

/** An rc, alpha or other test version, published without GitHub's pre-release mark. */
const TEST_VERSION = /-(?:rc|alpha|beta|m)[.-]?\d*$/i;

/** The prefix and the version numbers of a final release's tag, or null for any other tag. */
export function parseTag(tag) {
  const m = FINAL.exec(tag);
  return m && { prefix: m[1], version: m.slice(2).map((n) => Number(n ?? 0)) };
}

/** Version order, not date order: 4.51.1 can come out after 4.52.0, and the page still names 4.52.0. */
const compare = (a, b) => a.map((n, i) => n - b[i]).find((d) => d !== 0) ?? 0;

/**
 * Compares the page's lines with the releases.
 *
 * @param pins the lines, as `{ id, tag, prefix }`.
 * @param releases GitHub's release list; drafts and pre-releases are left out here.
 * @returns one row per line, then one per product or tag without a line: `{ id, tag, ok, status }`.
 */
export function compareDownloadPage(pins, releases) {
  const newest = new Map();
  const unknown = [];
  for (const { tag_name: tag, draft, prerelease } of releases) {
    if (draft || prerelease || NOT_DOWNLOADS.some((p) => tag.startsWith(p))) continue;
    const parsed = parseTag(tag);
    if (!parsed) {
      if (!TEST_VERSION.test(tag)) unknown.push(tag);
      continue;
    }
    const known = newest.get(parsed.prefix);
    if (!known || compare(parsed.version, known.version) > 0) newest.set(parsed.prefix, { tag, version: parsed.version });
  }

  const rows = pins.map(({ id, tag, prefix }) => {
    const found = newest.get(prefix)?.tag;
    const status = !found ? "no release found" : found === tag ? "ok" : `not the newest release: that is ${found}`;
    return { id, tag, ok: status === "ok", status };
  });
  const listed = new Set(pins.map((p) => p.prefix));
  for (const [prefix, { tag }] of newest) {
    if (!listed.has(prefix)) rows.push({ id: "-", tag, ok: false, status: "this product has no line on the download page" });
  }
  for (const tag of unknown) rows.push({ id: "-", tag, ok: false, status: "can't tell this tag's product and version" });
  return rows;
}
