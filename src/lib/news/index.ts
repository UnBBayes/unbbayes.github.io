/**
 * Reads the news collection for pages and the RSS feed.
 */
import { getCollection } from "astro:content";
import { publishedNewestFirst } from "./order";

export { formatDate, freshnessLabel } from "./order";

/** Published posts, newest first. `astro dev` also shows drafts so they can be previewed. */
export async function getPosts() {
  return publishedNewestFirst(await getCollection("news"), import.meta.env.DEV);
}
