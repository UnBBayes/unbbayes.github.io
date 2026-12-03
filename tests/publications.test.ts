// The research page's data: every recorded talk must attach to a paper, and records
// excluded for review must not leak in.
import { describe, expect, it } from "vitest";
import { publications } from "../src/data/publications";
import { talks } from "../src/data/talks";

describe("publications data", () => {
  it("has the 79 inventory records minus 2 excluded, plus 1 addition", () => {
    expect(publications).toHaveLength(78);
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
