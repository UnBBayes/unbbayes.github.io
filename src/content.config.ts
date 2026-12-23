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
    /**
     * Path under /public of the post's lead image, e.g. /news/2026-12-05/editor-light.png.
     * Required: every post has a picture (Rommel, 2026-12-12; UnBBayes/unbbayes#1419), drafts too,
     * so a post without one fails the build. tests/news.test.ts checks that the file exists.
     */
    image: z.string().startsWith("/news/"),
    /** Alt text for the image: what it shows, for screen readers and when it doesn't load. */
    imageAlt: z.string().min(1),
    draft: z.boolean().default(false),
    /**
     * The tag of the release this post announces ("mebn-v1.22.0"). Optional; scripts/check-draft-posts.mjs uses it to
     * fail a post that is still draft: true after that release is published. Without it, the title decides.
     */
    release: z.string().optional(),
    /**
     * Tags of unpublished releases this post names on purpose ("planned for 1.24.0"). scripts/check-news-releases.mjs
     * fails a live post that names an unpublished release unless the tag is listed here, where a reviewer sees it.
     */
    mentionsUnreleased: z.array(z.string()).default([]),
  }),
});

export const collections = { news };
