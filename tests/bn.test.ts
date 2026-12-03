// The website's inference engine must give the same answers as UnBBayes.
// Fixtures in tests/fixtures/ were produced by UnBBayes's junction tree (see README).
import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseNet } from "../src/lib/bn/parseNet";
import { allPosteriors, posterior, type Evidence } from "../src/lib/bn/infer";

const load = (name: string) => parseNet(readFileSync(new URL(`../src/data/models/${name}.net`, import.meta.url), "utf8"));
const fixtureDir = new URL("./fixtures/", import.meta.url);

describe("matches UnBBayes posteriors", () => {
  for (const file of readdirSync(fixtureDir)) {
    it(file, () => {
      const fx = JSON.parse(readFileSync(new URL(file, fixtureDir), "utf8"));
      const net = load(file.split("-")[0]);
      const evidence: Evidence = {};
      for (const [id, state] of Object.entries(fx.evidence as Record<string, string>)) {
        evidence[id] = net.nodes.find((n) => n.id === id)!.states.indexOf(state);
      }
      const got = allPosteriors(net, evidence);
      for (const [id, expected] of Object.entries(fx.posteriors as Record<string, number[]>)) {
        expected.forEach((p, i) => expect(got[id][i]).toBeCloseTo(p, 5));
      }
    });
  }
});

describe("parser and engine guard rails", () => {
  const asia = load("asia");

  it("reads labels, states and positions", () => {
    const x = asia.nodes.find((n) => n.id === "X")!;
    expect(x.label).toBe("Positive X-ray?");
    expect(x.states).toEqual(["yes", "no"]);
    expect(asia.nodes).toHaveLength(8);
  });

  it("does not leak evidence between calls", () => {
    expect(posterior(asia, "L", { X: 0 })[0]).toBeCloseTo(0.4887, 4);
    expect(posterior(asia, "L", {})[0]).toBeCloseTo(0.055, 6);
  });

  it("rejects invalid evidence", () => {
    expect(() => posterior(asia, "L", { X: 2 })).toThrow(/Invalid state/);
    expect(() => posterior(asia, "L", { Nope: 0 })).toThrow(/Unknown evidence node/);
  });

  it("rejects impossible evidence", () => {
    // E is a deterministic OR of T and L: E=no with T=yes has probability 0.
    expect(() => posterior(asia, "L", { E: 1, T: 0 })).toThrow(/impossible/);
  });

  it("rejects a table with the wrong number of entries", () => {
    expect(() => parseNet('node A { states = ("y" "n"); } potential (A) { data = (0.5); }')).toThrow(/expected 2/);
  });
});
