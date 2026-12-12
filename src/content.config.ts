/**
 * Content collections (https://docs.astro.build/en/guides/content-collections/).
 *
 * `news` holds the news posts, mostly release announcements (issue #406; UnBBayes/unbbayes#1419):
 * one Markdown file per post in src/content/news. A post with `draft: true` is
 * kept out of the site and the RSS feed until it is published.
 */
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    /** One or two sentences: shown in the list, the RSS feed and social previews. */
    summary: z.string(),
    date: z.coerce.date(),
    /** Issue number from the early weekly series (1, 2, ...); optional, and unused by new posts. */
    issue: z.number().int().positive().optional(),
    /** Path under /public of the post's lead image, e.g. /news/2026-12-05/editor-light.png. */
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news };
