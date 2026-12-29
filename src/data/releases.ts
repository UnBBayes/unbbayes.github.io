/**
 * The current release of each UnBBayes product, for the download page (issue UnBBayes/unbbayes#1107).
 *
 * Every product is released from the same GitHub repository, so GitHub's "latest release" can point at any
 * of them. The rule is that only the desktop release is marked latest (the others publish with
 * --latest=false), but one slip is enough for a link to releases/latest to hand the web jar to someone who
 * wants the desktop app (it happened with web-v1.0.0 in December 2026; UnBBayes/unbbayes#2439 checks the
 * flag). The download page therefore links each product's own release, pinned here.
 *
 * **Keep it current.** A product's release changes its line here, in a pull request to this site, when the
 * release is published (UnBBayes docs/developer/docs-on-release.md, "Release checklist line"). Only final
 * releases go here, never an rc, alpha or legacy tag; tests/releases.test.ts checks each tag's form. Every product
 * with a final release has a line; scripts/check-releases.mjs checks that daily.
 */

export interface ProductRelease {
  /** Stable key, used in tests and as the card's anchor. */
  id: string;
  /** What the user gets, as the page shows it. */
  name: string;
  /** The release tag on GitHub, for example "v4.49.0" or "web-v1.0.0". */
  tag: string;
  /** The tag's prefix for this product: "v" for the core, "<product>-v" for the others. */
  prefix: string;
  /** One line on what the release holds. */
  what: string;
  /** Older releases that still hold the newest version of some parts, newest first, when `tag` doesn't hold them all. */
  rest?: { what: string; tag: string }[];
  /** The page that shows how to install and first use it, for products whose release page is not enough. */
  guide?: { label: string; url: string };
}

export const REPO = "https://github.com/UnBBayes/unbbayes";

export const RELEASES: ProductRelease[] = [
  {
    id: "desktop",
    name: "Desktop app (core)",
    tag: "v4.54.1",
    prefix: "v",
    what: "unbbayes-<version>.zip: the desktop app and the Java library, with SHA256SUMS.txt.",
  },
  {
    id: "plugins",
    name: "Plug-ins",
    tag: "plugins-v4.54.1-p6",
    prefix: "plugins-v",
    what: "One zip per plug-in: likelihood weighting and Gibbs sampling. Both need the newest desktop app.",
    rest: [
      { what: "MLN is in", tag: "plugins-v4.54.0-p7" },
      { what: "PR-OWL 2, PR-OWL 2 RL, PR-OWL 2 text mode, MEDG and incremental junction tree are in", tag: "plugins-v4.50.0-p5" },
      { what: "Data mining, Metaphor, MSBN and Junction Tree LPE are in", tag: "plugins-v4.50.0-p4" },
      { what: "PRM, SBN, OOBN, UMP-ST, Noisy-MAX, Monte Carlo sampling and the other plug-ins are in", tag: "plugins-v4.50.0-p3" },
    ],
  },
  {
    id: "learning",
    name: "Learning plug-in",
    tag: "learning-v1.18.0",
    prefix: "learning-v",
    what: "Learn a network's structure and tables from data.",
  },
  {
    id: "mebn",
    name: "MEBN plug-in",
    tag: "mebn-v1.26.0",
    prefix: "mebn-v",
    what: "Multi-Entity Bayesian Networks (PR-OWL), in the window or headless; 1.26.0 adds numbers, such as a temperature, and repairs answers about links that nobody knows and about later time steps.",
  },
  {
    id: "mebn-learning",
    name: "MEBN Learning",
    tag: "mebn-learning-v0.4.0",
    prefix: "mebn-learning-v",
    what: "Learn an MEBN model from your own tables, in a window of UnBBayes (a preview plug-in) or from the command line.",
    guide: { label: "Tutorial", url: "https://unbbayes.org/unbbayes/tutorials/mebn-learning-own-data-window/" },
  },
  {
    id: "web",
    name: "Web editor (server)",
    tag: "web-v1.2.0",
    prefix: "web-v",
    what: "The jar and container image to run the web editor on your own machine or server.",
  },
  {
    id: "mcp",
    name: "MCP server (for Claude and ChatGPT)",
    tag: "mcp-v1.3.0",
    prefix: "mcp-v",
    what: "Bayesian networks as tools for an AI assistant.",
  },
  {
    id: "python",
    name: "Python package",
    tag: "python-v0.1.0",
    prefix: "python-v",
    what: "Build and query Bayesian networks from Python, through the web editor's server.",
    guide: { label: "Install and tutorial", url: "https://unbbayes.org/unbbayes/tutorials/python/" },
  },
];

/** The release page of a product. */
export const releaseUrl = (r: Pick<ProductRelease, "tag">) => `${REPO}/releases/tag/${r.tag}`;

/** The version a tag names, without its prefix ("web-v1.0.0" -> "1.0.0"). */
export const versionOf = (r: ProductRelease) => r.tag.slice(r.prefix.length);
