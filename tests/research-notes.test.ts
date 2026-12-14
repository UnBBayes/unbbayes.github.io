/**
 * Home page research strip: the newest research note, and every listed note has a page.
 */
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { latestNote, notesNewestFirst, researchNotes } from "../src/lib/research/notes";

const note = (href: string, date: string) => ({ title: href, href, date: new Date(date) });

describe("research notes", () => {
  it("puts the newest note first", () => {
    const notes = notesNewestFirst([note("/research/a/", "2026-12-14"), note("/research/b/", "2027-01-10")]);
    expect(notes.map((n) => n.href)).toEqual(["/research/b/", "/research/a/"]);
  });

  it("has no latest note when the list is empty", () => {
    expect(latestNote([])).toBeUndefined();
  });

  it("links every listed note to an existing page", () => {
    for (const n of researchNotes) {
      const slug = n.href.replace(/^\/research\//, "").replace(/\/$/, "");
      expect(existsSync(new URL(`../src/pages/research/${slug}.astro`, import.meta.url)), n.href).toBe(true);
    }
  });

  it("is shown on the home page under the news strip", async () => {
    const { readFileSync } = await import("node:fs");
    const home = readFileSync(new URL("../src/pages/index.astro", import.meta.url), "utf8");
    expect(home.indexOf("<LatestResearch />")).toBeGreaterThan(home.indexOf("<LatestNews />"));
  });
});
