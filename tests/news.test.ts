import { describe, expect, it } from "vitest";
import { formatDate, freshnessLabel, publishedNewestFirst, postLang, postSlug, inLang, translationOf, postPath } from "../src/lib/news/order";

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
    // English posts at the top, Portuguese ones in pt/ (#1408)
    const files = [...readdirSync(dir).filter((n) => n.endsWith(".md")), ...readdirSync(new URL("pt/", dir)).filter((n) => n.endsWith(".md")).map((n) => `pt/${n}`)];
    for (const f of files) {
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

// Portuguese news (UnBBayes/unbbayes#1408): posts under pt/ get their own list, feed and URLs.
describe("news languages", () => {
  const en = entry("2026-12-core-stable", "2026-12-12");
  const pt = entry("pt/2026-12-core-stable", "2026-12-12");
  const ptOnly = entry("pt/2026-12-solo", "2026-12-13");
  const all = [en, pt, ptOnly, entry("2026-12-web-1-0", "2026-12-10")];

  it("reads the language from the folder", () => {
    expect(postLang(en.id)).toBe("en");
    expect(postLang(pt.id)).toBe("pt");
    expect(postSlug(pt.id)).toBe("2026-12-core-stable");
    expect(postSlug(en.id)).toBe("2026-12-core-stable");
  });

  it("keeps PT posts out of the English list and EN posts out of the PT list", () => {
    expect(inLang(all, "en").map((p) => p.id)).toEqual(["2026-12-core-stable", "2026-12-web-1-0"]);
    expect(inLang(all, "pt").map((p) => p.id)).toEqual(["pt/2026-12-core-stable", "pt/2026-12-solo"]);
  });

  it("pairs a post with its translation both ways, and finds none when there is none", () => {
    expect(translationOf(en, all)).toBe(pt);
    expect(translationOf(pt, all)).toBe(en);
    expect(translationOf(ptOnly, all)).toBeUndefined();
    expect(translationOf(all[3], all)).toBeUndefined();
  });

  it("serves PT posts under /pt/noticias and EN posts under /news", () => {
    expect(postPath(pt.id)).toBe("/pt/noticias/2026-12-core-stable");
    expect(postPath(en.id)).toBe("/news/2026-12-core-stable");
  });

  it("writes Portuguese dates in Portuguese", () => {
    expect(formatDate(new Date("2026-12-05"), "pt")).toBe("5 de dezembro de 2026");
  });

  it("gives the PT feed its own title and language, and the EN feed only EN posts", () => {
    const ptFeed = readFileSync(new URL("../src/pages/pt/noticias/rss.xml.ts", import.meta.url), "utf8");
    const enFeed = readFileSync(new URL("../src/pages/news/rss.xml.ts", import.meta.url), "utf8");
    expect(ptFeed).toContain('inLang(await getCollection("news"), "pt")');
    expect(ptFeed).toContain("<language>pt-br</language>");
    expect(enFeed).toContain('inLang(await getCollection("news"), "en")');
  });

  it("has a PT version of the 4.48.85 post", () => {
    expect(existsSync(new URL("../src/content/news/pt/2026-12-core-stable.md", import.meta.url))).toBe(true);
  });
});
