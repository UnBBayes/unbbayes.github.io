/**
 * RSS feed of the weekly posts (issue #406), at /news/rss.xml. Email services such as
 * Buttondown can send each new item to subscribers.
 */
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { publishedNewestFirst } from "../../lib/news/order";

export async function GET(context: APIContext) {
  // never include drafts in the feed, even in development
  const posts = publishedNewestFirst(await getCollection("news"));
  return rss({
    title: "This week in UnBBayes",
    description: "Weekly progress notes from UnBBayes, the open-source toolkit for Bayesian networks and probabilistic reasoning.",
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      pubDate: p.data.date,
      link: `/news/${p.id}/`,
    })),
    customData: "<language>en</language>",
  });
}
