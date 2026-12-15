/**
 * The "Cite UnBBayes" block (UnBBayes/unbbayes#1310): the 2011 chapter is preferred, with its
 * eight authors and Ke Cai only as editor; the 2010 chapter carries its Crossref DOI.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { apa2010, apa2011, bibtex2010, bibtex2011, pluginsLine } from "../src/data/citation";

describe("citation", () => {
  it("cites the 2011 chapter with Ke Cai as editor, not author", () => {
    expect(apa2011).toContain("& Machado, E. (2011)");
    expect(apa2011).toContain("In K. Cai (Ed.)");
    expect(bibtex2011).toContain("editor    = {Cai, Ke}");
    expect(bibtex2011.split("editor")[0]).not.toContain("Cai");
  });

  it("gives the 2010 chapter's DOI and ISBN", () => {
    expect(apa2010).toContain("https://doi.org/10.5772/7315");
    expect(bibtex2010).toContain("doi       = {10.5772/7315}");
    expect(bibtex2010).toContain("isbn      = {978-953-7619-54-1}");
  });

  it("is shown on the research page with the plug-ins line", () => {
    const page = readFileSync(new URL("../src/pages/research.astro", import.meta.url), "utf8");
    expect(page).toContain('<section class="section" id="cite">');
    expect(page).toContain("{apa2011}");
    expect(page).toContain("{apa2010}");
    expect(pluginsLine).toBe("Some plug-ins have their own papers; see the plug-in's page.");
  });
});
