import { describe, expect, it } from "vitest";
import { formatDate, publishedNewestFirst } from "../src/lib/news/order";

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
