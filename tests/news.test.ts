import { describe, expect, it } from "vitest";
import { formatDate, freshnessLabel, publishedNewestFirst } from "../src/lib/news/order";

const entry = (id: string, date: string, draft = false) => ({ id, data: { date: new Date(date), draft } });

describe("publishedNewestFirst", () => {
  it("drops drafts and puts the newest post first", () => {
    const posts = publishedNewestFirst([
      entry("2026-12-05-gui", "2026-12-05"),
      entry("2026-12-19-draft", "2026-12-19", true),
      entry("2026-12-12-undo", "2026-12-12"),
    ]);
    expect(posts.map((p) => p.id)).toEqual(["2026-12-12-undo", "2026-12-05-gui"]);
  });

  it("keeps drafts when asked (local preview)", () => {
    const posts = publishedNewestFirst([entry("a", "2026-12-05"), entry("b", "2026-12-12", true)], true);
    expect(posts.map((p) => p.id)).toEqual(["b", "a"]);
  });

  it("orders posts of the same day by id so builds are stable", () => {
    const posts = publishedNewestFirst([entry("a", "2026-12-05"), entry("c", "2026-12-05"), entry("b", "2026-12-05")]);
    expect(posts.map((p) => p.id)).toEqual(["c", "b", "a"]);
  });

  it("does not change the array it was given", () => {
    const input = [entry("a", "2026-12-05"), entry("b", "2026-12-12")];
    publishedNewestFirst(input);
    expect(input.map((p) => p.id)).toEqual(["a", "b"]);
  });
});

describe("formatDate", () => {
  it("writes the day, month and year in UTC", () => {
    expect(formatDate(new Date("2026-12-05"))).toBe("5 December 2026");
  });
});

describe("freshnessLabel", () => {
  const post = new Date("2026-12-06T00:00:00Z");

  it("calls a post New on its day and for the next 29 days", () => {
    expect(freshnessLabel(post, new Date("2026-12-06T12:00:00Z"))).toBe("New");
    expect(freshnessLabel(post, new Date("2027-01-04T23:00:00Z"))).toBe("New");
  });

  it("calls it Latest from day 30 on", () => {
    expect(freshnessLabel(post, new Date("2027-01-05T00:00:00Z"))).toBe("Latest");
    expect(freshnessLabel(post, new Date("2027-06-01T00:00:00Z"))).toBe("Latest");
  });
});

// /news lists release announcements, not weekly notes (UnBBayes/unbbayes#1419); every
// published post has a card image.
import { readFileSync, readdirSync, existsSync } from "node:fs";

describe("news page", () => {
  const page = readFileSync(new URL("../src/pages/news/index.astro", import.meta.url), "utf8");
  const rssFeed = readFileSync(new URL("../src/pages/news/rss.xml.ts", import.meta.url), "utf8");

  // Rommel kept the heading and feed title "This week in UnBBayes" (2026-12-12); the lead and
  // descriptions speak of releases and announcements, not weekly notes.
  it("keeps the 'This week in UnBBayes' title, without weekly-notes wording", () => {
    expect(page).toContain("<h1>This week in UnBBayes</h1>");
    expect(rssFeed).toContain('title: "This week in UnBBayes"');
    expect(page + rssFeed).not.toMatch(/each week|every week|Weekly progress/);
  });

  it("gives every published post an image that exists, with alt text", () => {
    const dir = new URL("../src/content/news/", import.meta.url);
    for (const f of readdirSync(dir).filter((n) => n.endsWith(".md"))) {
      const front = readFileSync(new URL(f, dir), "utf8").split("---")[1];
      if (/^draft: true$/m.test(front)) continue;
      const image = front.match(/^image: (\S+)$/m)?.[1];
      expect(image, f).toBeDefined();
      expect(existsSync(new URL(`../public${image}`, import.meta.url)), f).toBe(true);
      expect(front, f).toMatch(/^imageAlt: "[^"]+"$/m);
    }
  });
});

describe("news card layout", () => {
  const page = readFileSync(new URL("../src/pages/news/index.astro", import.meta.url), "utf8");

  it("uses one full-width column for a post without a picture", () => {
    expect(page).toContain('class:list={["card post", { "post--text": !p.data.image }]}');
    expect(page).toContain(".post--text { grid-template-columns: 1fr; }");
  });
});
