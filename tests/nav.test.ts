/**
 * Site header on phones (issue UnBBayes/unbbayes#1420): all six links must stay reachable at
 * 375 px, through a menu button with JavaScript and by wrapping without it.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const nav = readFileSync(new URL("../src/components/Nav.astro", import.meta.url), "utf8");

describe("header navigation", () => {
  it("lists the six main links", () => {
    for (const href of ["/capabilities", "/research", "/learn", "/around-the-world", "/news", "/download"]) {
      expect(nav).toContain(`href: "${href}"`);
    }
  });

  it("has an accessible menu button wired to the nav", () => {
    expect(nav).toContain('aria-controls="main-nav"');
    expect(nav).toContain('aria-expanded="false"');
    expect(nav).toContain('<nav id="main-nav" aria-label="Main">');
    expect(nav).toContain('e.key === "Escape"');
  });

  it("wraps the links when JavaScript is off and only collapses them when it is on", () => {
    expect(nav).toContain("ul { flex-wrap: wrap; }");
    expect(nav).toContain('classList.add("nav--js")');
    expect(nav).toMatch(/\.nav--js nav \{ display: none;/);
    expect(nav).not.toMatch(/^\s*nav \{[^}]*display: none/m);
  });
});
