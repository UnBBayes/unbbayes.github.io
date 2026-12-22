/**
 * RSS feed of the Portuguese news posts (UnBBayes/unbbayes#1408), at /pt/noticias/rss.xml.
 * Same rules as the English feed: no drafts, newest first; only posts under src/content/news/pt.
 */
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { publishedNewestFirst, inLang, postPath } from "../../../lib/news/order";

export async function GET(context: APIContext) {
  // never include drafts in the feed, even in development
  const posts = publishedNewestFirst(inLang(await getCollection("news"), "pt"));
  return rss({
    title: "Notícias do UnBBayes",
    description: "Lançamentos e novidades do UnBBayes, o kit de ferramentas de código aberto para redes bayesianas e raciocínio probabilístico.",
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      pubDate: p.data.date,
      link: `${postPath(p.id)}/`,
    })),
    customData: "<language>pt-br</language>",
  });
}
