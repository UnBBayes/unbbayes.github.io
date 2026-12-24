// Finds the releases a news post names, and which of them are not published (UnBBayes/unbbayes#2664).
//
// The rule it guards: anything that names a new release ships with that release. A post that is live
// (`draft: false`, or no `draft`) must not name a release that has no published GitHub release. A post
// written ahead of its release stays `draft: true` and is not checked. A deliberate forward reference
// ("planned for 1.24.0") is listed in the post's front matter: `mentionsUnreleased: ["mebn-v1.24.0"]`,
// where a reviewer can see it.
//
// Pure functions, no network: the callers pass the list of published tags.

/**
 * Product names as a post writes them in prose -> the tag prefix of that product's releases (the prefixes
 * of src/data/releases.ts). tests/news-releases.test.ts
 * checks that every prefix of releases.ts is here.
 */
export const PRODUCT_NAMES = [
  { prefix: "v", names: ["UnBBayes core", "UnBBayes", "Core", "Desktop"] },
  { prefix: "plugins-v", names: ["Plug-ins", "Plugins"] },
  { prefix: "learning-v", names: ["Learning"] },
  { prefix: "mebn-v", names: ["MEBN"] },
  { prefix: "mebn-learning-v", names: ["MEBN Learning", "mebn-learning"] },
  { prefix: "web-v", names: ["UnBBayes Web", "Web"] },
  { prefix: "mcp-v", names: ["MCP"] },
  { prefix: "python-v", names: ["Python client", "unbbayes Python", "UnBBayes Python"] },
];

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const VERSION = "\\d+\\.\\d+\\.\\d+";

/** The front matter and body of a post (Markdown with a `---` block), without a YAML library. */
export function parsePost(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
  if (!m) return { draft: false, mentionsUnreleased: [], release: "", title: "", body: text };
  const front = m[1];
  // the title and the summary are where a release post names its version, so they are scanned with the body
  const field = (key) => {
    const raw = (new RegExp(`^${key}:[ \\t]*(.*)$`, "m").exec(front) || [, ""])[1].trim();
    const quoted = /^(["'])(.*?)\1/.exec(raw); // a quoted value ends at its closing quote: a "#" inside is text
    return quoted ? quoted[2] : raw.replace(/\s+#.*$/, "");
  };
  const draft = /^draft:\s*true\s*(#.*)?$/m.test(front);
  const list = /^mentionsUnreleased:\s*\[([^\]]*)\]\s*(#.*)?$/m.exec(front);
  const mentionsUnreleased = list ? list[1].split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean) : [];
  const release = field("release").trim().replace(/^["']|["']$/g, "");
  return { draft, mentionsUnreleased, release, title: field("title"), body: [field("title"), field("summary"), field("description"), m[2]].join("\n") };
}

/**
 * The releases a text names, as `{ kind, name, tag }`. `kind` is "tag" (a tag written out), "link"
 * (a /releases/tag/<tag> link) or "prose" (a product version such as "MEBN 1.23.0"; `tag` is then the
 * prefix plus the version, and the release counts as published when any published tag starts with it,
 * as plugins-v4.49.0-p2 does for "Plug-ins 4.49.0").
 */
export function namedReleases(text) {
  const found = [];
  const prefixes = PRODUCT_NAMES.map((p) => p.prefix).sort((a, b) => b.length - a.length);

  // links first, so a tag inside a link is reported once, as the link
  const linkSpans = [];
  for (const m of text.matchAll(/\/releases\/tag\/([^\s)"'#?<>\]]+)/g)) {
    const tag = decodeURIComponent(m[1]);
    found.push({ kind: "link", name: m[0], tag });
    linkSpans.push([m.index, m.index + m[0].length]);
  }
  const inLink = (i) => linkSpans.some(([a, b]) => i >= a && i < b);

  const tagRe = new RegExp(`(?<![\\w/.-])((?:${prefixes.map(escape).join("|")})${VERSION}(?:-[A-Za-z0-9]+)*)`, "g");
  for (const m of text.matchAll(tagRe)) {
    if (!inLink(m.index)) found.push({ kind: "tag", name: m[1], tag: m[1] });
  }

  for (const { prefix, names } of PRODUCT_NAMES) {
    const nameRe = new RegExp(`(?<![\\w-])(${names.map(escape).join("|")})\\s+v?(${VERSION})(?![\\w.]*\\d)`, "g");
    for (const m of text.matchAll(nameRe)) {
      if (!inLink(m.index)) found.push({ kind: "prose", name: m[0], tag: prefix + m[2] });
    }
  }
  return found;
}

const semver = (v) => v.split(".").map(Number);
const newer = (a, b) => {
  const x = semver(a), y = semver(b);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};

/**
 * Whether a named release has a published GitHub release. A tag or a link must be a published tag. A
 * product version in prose ("MEBN 1.21.0") also counts as published when it is not newer than the newest
 * published release of that product: the posts of December 2026 name plug-in versions older than the
 * product's first GitHub release ("Learning 1.2.6"), and only a version above everything published is the
 * mistake this check is for (MEBN 1.23.0 while 1.22.0 was the newest).
 */
export function isPublished(named, published) {
  if (published.has(named.tag)) return true;
  if (named.kind !== "prose") return false;
  for (const tag of published) if (tag.startsWith(named.tag + "-") || tag.startsWith(named.tag + ".")) return true;
  const prefix = PRODUCT_NAMES.map((p) => p.prefix).filter((p) => named.tag.startsWith(p)).sort((a, b) => b.length - a.length)[0];
  const version = named.tag.slice(prefix.length);
  let newest = null;
  for (const tag of published) {
    const m = tag.startsWith(prefix) && new RegExp(`^(${VERSION})(-p\\d+)?$`).exec(tag.slice(prefix.length));
    if (m && (!newest || newer(m[1], newest))) newest = m[1];
  }
  return newest !== null && !newer(version, newest);
}

/**
 * The problems of one post: the unpublished releases it names. A draft has none; a tag in the post's
 * `mentionsUnreleased` list is allowed.
 * @returns {{kind:string,name:string,tag:string}[]}
 */
export function unpublishedIn(text, published) {
  const post = parsePost(text);
  if (post.draft) return [];
  const allowed = new Set(post.mentionsUnreleased);
  const seen = new Set();
  return namedReleases(post.body).filter((n) => !allowed.has(n.tag) && !isPublished(n, published))
    .filter((n) => !seen.has(n.tag) && seen.add(n.tag));
}

const FINAL = new RegExp(`^${VERSION}(-p\\d+)?$`);

/**
 * The published final releases a post that is still `draft: true` is about (UnBBayes/unbbayes#2665): the
 * news post of a release that is out must go live. The post's release is its front-matter `release: <tag>`
 * when it has one, else the releases its title names (only the title: the body may name older releases
 * the new one needs). Only final releases count: an rc, alpha or other pre-release has no news post.
 * A live post (`draft: false`) has nothing to report.
 * @param {string} text the post
 * @param {Set<string>} published tags of the published releases
 * @returns {{tag:string}[]}
 */
export function staleDraftReleases(text, published) {
  const post = parsePost(text);
  if (!post.draft) return [];
  const candidates = post.release ? [{ tag: post.release, kind: "tag" }] : namedReleases(post.title);
  const out = [];
  for (const c of candidates) {
    // a patch release ("Plug-ins 4.49.0 p2") is told from its siblings by the pN in the title; without one the
    // exact tag is looked for, so plugins-v4.49.0-p1 is not taken for it
    const patch = c.kind === "prose" ? new RegExp(`${c.tag.slice(prefixOf(c.tag).length).replace(/\./g, "\\.")}[\\s-]*p(\\d+)\\b`, "i").exec(post.title) : null;
    const tag = patch ? `${c.tag}-p${patch[1]}` : c.tag;
    const prefix = prefixOf(tag);
    if (published.has(tag) && prefix && FINAL.test(tag.slice(prefix.length)) && !out.some((o) => o.tag === tag)) out.push({ tag });
  }
  return out;
}

/** The tag prefix of a tag ("plugins-v4.49.0-p2" -> "plugins-v"; "v4.50.0" -> "v"); "" for a tag of no known product. */
function prefixOf(tag) {
  return PRODUCT_NAMES.map((p) => p.prefix).filter((p) => tag.startsWith(p) && /^\d/.test(tag.slice(p.length))).sort((a, b) => b.length - a.length)[0] || "";
}
