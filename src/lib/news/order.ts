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

/** A date as readers see it in posts, e.g. "5 December 2026" (UTC, so builds agree). */
export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
