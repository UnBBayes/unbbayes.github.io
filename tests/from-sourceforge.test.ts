/**
 * Entry page for returning SourceForge users (issue UnBBayes/unbbayes#1302).
 *
 * The page exists, puts the browser demo (web.unbbayes.org) before the GitHub releases in both
 * languages, uses the published values of the #741 base-rate example, and carries the Portuguese
 * section. It names no unpublished release: the MCP demo lines stay out until mcp-v1.0.0 is
 * published (the release-reference rule), so the test checks that the page does not mention MCP.
 */
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const url = new URL("../src/pages/from-sourceforge.astro", import.meta.url);
const page = existsSync(url) ? readFileSync(url, "utf8") : "";
// The template only: the frontmost block holds the URL constants and the doc comment.
const body = page.split(/^---$/m).slice(2).join("---");
const en = body.slice(body.indexOf('id="en"'), body.indexOf('id="pt"'));
const pt = body.slice(body.indexOf('id="pt"'));

/** Index of the first link to the demo and to the releases in one part of the page. */
const order = (part: string) => ({
  demo: part.search(/href=(\{WEB\}|"https:\/\/web\.unbbayes\.org")/),
  releases: part.search(/href=\{RELEASES\}/),
});

describe("from-sourceforge page", () => {
  it("exists, with the demo and release URLs", () => {
    expect(page).not.toBe("");
    expect(page).toContain('const WEB = "https://web.unbbayes.org";');
    expect(page).toContain('const RELEASES = "https://github.com/UnBBayes/unbbayes/releases";');
  });

  it("links the browser demo before the releases, in English and in Portuguese", () => {
    for (const part of [en, pt]) {
      const { demo, releases } = order(part);
      expect(demo).toBeGreaterThanOrEqual(0);
      expect(releases).toBeGreaterThan(demo);
    }
  });

  it("uses the published values and results of the #741 example in both languages", () => {
    for (const v of ["1%", "80%", "7.8%", "4.0%", "14.5%", "0.5%", "2%"]) expect(en).toContain(v);
    for (const v of ["1%", "80%", "9,6%", "7,8%", "4,0%", "14,5%", "0,5%"]) expect(pt).toContain(v);
    expect(en).toContain("9.6%");
    expect(en).toContain("Predict before you change it");
    expect(en).toContain("not a diagnosis");
  });

  it("names no unpublished release: no MCP demo link before mcp-v1.0.0 is published", () => {
    // Rule: any reference to a new release ships with it. Add the MCP lines back after publishing.
    expect(page).not.toMatch(/MCP|mcp-demo|demo-medico/);
  });

  it("has the Portuguese section, marked as Portuguese and linked from the top", () => {
    expect(body).toContain('<section class="section section--soft" id="pt" lang="pt-BR">');
    expect(en).toContain('href="#pt"');
    expect(pt).toContain("Bem-vindo de volta ao UnBBayes");
    expect(pt).toContain("Preveja antes de mudar");
    expect(pt).toContain("não é um diagnóstico");
    expect(pt).toContain("Nova rede");
  });
});
