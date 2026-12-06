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
