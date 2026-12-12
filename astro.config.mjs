// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://unbbayes.org',
  // sitemap-index.xml + sitemap-0.xml at the site root, listed in public/robots.txt
  // and submitted in Google Search Console (UnBBayes/unbbayes#1309).
  integrations: [sitemap()],
});
