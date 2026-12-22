/**
 * Reads the news collection for pages and the RSS feeds.
 */
import { getCollection } from "astro:content";
import { publishedNewestFirst, inLang, type Lang } from "./order";

export { formatDate, freshnessLabel, postLang, postSlug, postPath, translationOf, type Lang } from "./order";

/**
 * Published posts of one language, newest first (English by default, so the home strip and the
 * English pages never show a Portuguese post). `astro dev` also shows drafts so they can be previewed.
 */
export async function getPosts(lang: Lang = "en") {
  return publishedNewestFirst(inLang(await getCollection("news"), lang), import.meta.env.DEV);
}

/** Every published post of both languages: used to find a post's translation. */
export async function getAllPosts() {
  return publishedNewestFirst(await getCollection("news"), import.meta.env.DEV);
}
