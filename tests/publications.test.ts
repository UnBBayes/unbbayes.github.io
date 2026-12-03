// The research page's data: every recorded talk must attach to a paper, and records
// excluded for review must not leak in.
import { describe, expect, it } from "vitest";
import { publications } from "../src/data/publications";
import { talks } from "../src/data/talks";

describe("publications data", () => {
  it("has the 79 inventory records minus 1 excluded, plus 1 addition, 15 confirmed from Scholar and 14 from full-text search", () => {
    expect(publications).toHaveLength(108);
  });

  it("attaches every research talk to a paper", () => {
    const linked = new Set(publications.map((p) => p.talk).filter(Boolean));
    for (const t of talks.filter((t) => t.paper)) expect(linked, t.title).toContain(t.id);
  });

  it("has no placeholder titles or 'et al.' authors", () => {
    for (const p of publications) {
      expect(p.title).not.toMatch(/et al\.|\(cited by/);
      expect(p.authors).not.toContain("et al.");
    }
  });

  it("uses https links for DOIs", () => {
    for (const p of publications) if (p.href?.includes("doi.org")) expect(p.href).toMatch(/^https:\/\/doi\.org\/10\./);
  });
});

describe("co-author confirmations", () => {
  it("includes papers from after 2019", () => {
    expect(publications.filter((p) => (p.year ?? 0) >= 2020).length).toBeGreaterThanOrEqual(14);
  });

  it("includes all nine papers Rommel confirmed", () => {
    expect(publications.filter((p) => p.authors.some((a) => a.includes("Carvalho")) && /learner|Night OWL|script language|Corruption|Public Contracts|Income Tax/i.test(p.title))).toHaveLength(9);
  });
});

describe("no near-duplicate titles", () => {
  it("has each paper once", () => {
    const key = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "");
    const seen = new Map<string, string>();
    for (const p of publications) {
      const k = key(p.title);
      expect(seen.has(k), `duplicate: ${p.title}`).toBe(false);
      seen.set(k, p.title);
    }
  });
});
