/**
 * Ordering rules for the news collection, kept free of Astro imports so they can be
 * unit-tested (tests/news.test.ts).
 */

/** The fields of a news entry these helpers need. */
export interface NewsLike {
  id: string;
  data: { date: Date; draft: boolean };
}

/**
 * The posts to show: drafts removed, newest first. Posts on the same day are ordered
 * by id, descending, so the order never depends on how files were read.
 *
 * @param entries every entry of the collection
 * @param includeDrafts true to keep drafts (local preview with `astro dev`)
 */
export function publishedNewestFirst<T extends NewsLike>(entries: T[], includeDrafts = false): T[] {
  return entries
    .filter((e) => includeDrafts || !e.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || b.id.localeCompare(a.id));
}

/** The two languages of the news section. */
export type Lang = "en" | "pt";

/** Folder (inside src/content/news) that holds the Portuguese posts; English posts sit at the top. */
export const PT_PREFIX = "pt/";

/**
 * The language of a post, taken from where its file lives: `pt/<slug>.md` is Portuguese, every
 * other file is English. A folder rather than a front-matter field, so a post cannot be filed
 * under one language and tagged with another.
 *
 * @param id the entry id, e.g. "2026-12-core-4-49" or "pt/2026-12-core-4-49"
 */
export function postLang(id: string): Lang {
  return id.startsWith(PT_PREFIX) ? "pt" : "en";
}

/** The post's language-free name, e.g. "pt/2026-12-core-4-49" gives "2026-12-core-4-49". */
export function postSlug(id: string): string {
  return id.startsWith(PT_PREFIX) ? id.slice(PT_PREFIX.length) : id;
}

/** The entries written in one language (the PT list and feed never show English posts, and the reverse). */
export function inLang<T extends { id: string }>(entries: T[], lang: Lang): T[] {
  return entries.filter((e) => postLang(e.id) === lang);
}

/**
 * The translation of a post in the other language: the entry with the same slug in the other
 * folder, or undefined when the post has none (the switch then points to that language's list).
 */
export function translationOf<T extends { id: string }>(entry: T, entries: T[]): T | undefined {
  const other: Lang = postLang(entry.id) === "en" ? "pt" : "en";
  return entries.find((e) => postLang(e.id) === other && postSlug(e.id) === postSlug(entry.id));
}

/** The public path of a post: /news/<slug> in English, /pt/noticias/<slug> in Portuguese. */
export function postPath(id: string): string {
  return postLang(id) === "pt" ? `/pt/noticias/${postSlug(id)}` : `/news/${id}`;
}

/** A date as readers see it in posts, e.g. "5 December 2026" or "5 de dezembro de 2026" (UTC, so builds agree). */
export function formatDate(date: Date, lang: Lang = "en"): string {
  return date.toLocaleDateString(lang === "pt" ? "pt-BR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** How long a post is "New" on the home page's strip; after that it is only "Latest". */
export const NEW_FOR_DAYS = 30;

/**
 * The label of the home page's news strip: "New" while the post is under
 * {@link NEW_FOR_DAYS} days old at build time, then "Latest", so an old post is never
 * announced as new. The site is rebuilt on every push, so the label follows.
 *
 * @param date the post's date
 * @param now the build time
 */
export function freshnessLabel(date: Date, now: Date): "New" | "Latest" {
  const ageDays = (now.getTime() - date.getTime()) / 86_400_000;
  return ageDays < NEW_FOR_DAYS ? "New" : "Latest";
}
