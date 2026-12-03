# Learn the stack: what we're using and why

A reading guide for reviewing this site. Each section covers what the piece is, why we picked it, where it lives in this repo, and what to read (about 10–20 minutes each). Read them in order.

## 1. Astro: the site generator

**What it is.** A tool that turns components and Markdown into plain HTML files at build time (`npm run build` puts them in `dist/`). Visitors download finished HTML, not a JavaScript app that builds the page in their browser.

**Why we use it.**
- Speed: pages are static HTML, so they load fast and score well on Lighthouse.
- Hosting is free: anything that serves files works, including SourceForge project web and GitHub Pages.
- Content-heavy sites are its main use case.

The alternatives we passed on:
- **Next.js/React** ships JavaScript for every page, which we don't need.
- **Maven site**, the current site, is dated and hard to style.
- **Hugo** is fast, but its templating is clumsier and it can't easily run our TypeScript inference engine at build time.

**In this repo.**
- `src/pages/`: each file is a URL.
- `src/layouts/Base.astro`: the shell every page shares (head, nav, footer).
- `src/components/`: reusable pieces.

An `.astro` file has a `---` fenced block at the top. That code runs at build time on your machine and never in the browser. Below it is HTML-like markup.

**Read.**
- Astro docs, "Why Astro?": https://docs.astro.build/en/concepts/why-astro/
- Astro project structure: https://docs.astro.build/en/basics/project-structure/
- Astro components: https://docs.astro.build/en/basics/astro-components/

## 2. Islands: JavaScript only where it's needed

**The idea.** The page is static HTML, the "ocean". The interactive parts are "islands" that load their own small script. The only island on our home page is the live network. The nav, text and footer ship no framework code.

**In this repo.** `src/components/LiveNetwork.astro` has two parts:
- At build time, it parses `asia.net`, computes the prior probabilities and draws the graph. With JavaScript off, you still see a correct network.
- The `<script>` at the bottom runs in the browser and recomputes the posteriors when you click.

**Read.** https://docs.astro.build/en/concepts/islands/

## 3. Design tokens and the dark theme

**The idea.** All colors, fonts and spacing are CSS variables (custom properties) in `src/styles/global.css`, such as `--bg` and `--accent`. The dark theme is a second set of values under `[data-theme="dark"]`. Components only use the variables, so changing the brand means editing one file.

**Two small techniques to notice.**
- A tiny inline script in `Base.astro` sets the theme *before the first paint*, so there's no white flash in dark mode.
- The network nodes use **container queries** (`cqw` units), so their text scales with the diagram's width rather than the window's.

**Read.**
- MDN, Using CSS custom properties: https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties
- MDN, CSS container queries: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries

## 4. The inference engine: variable elimination

**What it does.** It computes P(query | evidence) exactly, in the browser, for small networks:
1. Turn each conditional probability table (CPT) into a "factor", a table over some variables.
2. Keep only the rows that match the evidence.
3. Repeatedly pick a hidden variable, multiply the factors that mention it, and sum it out.
4. Normalize what's left.

The order of elimination matters for speed. We pick greedily, choosing the variable whose resulting table would be smallest.

**How this relates to UnBBayes.** UnBBayes uses the *junction tree* algorithm. It does the same math, but it precompiles the network into a tree of cliques, so one pass gives *all* the posteriors at once. Variable elimination is simpler to read and fast enough for networks with tens of nodes.

**Trade-off to know for later (Week 5 / interviews).** Exact inference is exponential in the network's *treewidth*. For big networks, you switch to the junction tree (amortized over many queries) or to sampling.

**In this repo.**
- `src/lib/bn/parseNet.ts` reads the Hugin `.net` format.
- `src/lib/bn/infer.ts` is the engine.

**Read.**
- Stanford CS228 notes, Variable elimination: https://ermongroup.github.io/cs228-notes/inference/ve/
- Then the junction tree notes in the same course: https://ermongroup.github.io/cs228-notes/inference/jt/

## 5. Tests that use UnBBayes as the oracle

**The idea.** The site's numbers must equal UnBBayes's numbers.
- We ran UnBBayes's own junction tree on Asia and Alarm, with and without evidence.
- We saved the results as JSON fixtures in `tests/fixtures/`.
- `tests/bn.test.ts` checks the TypeScript engine against them to 5 decimal places.

This is called **differential testing**: comparing against a trusted reference implementation. It's also a good interview story: "how did you know the demo was correct?"

**Run it.**

```bash
npm test
```

**Read.** Vitest, Getting started: https://vitest.dev/guide/

## 6. Coming next

- **Content collections** will hold the publications and the example models as typed data that Astro checks at build time. Read: https://docs.astro.build/en/guides/content-collections/
- **Deploy:** this is a hosting decision for you and the maintainers (see `docs/concept.md`).

## Questions to check your understanding

1. Why does the live network still show correct numbers with JavaScript turned off, and what stops working?
2. If we added a 200-node network to the gallery, what would you worry about in `infer.ts`, and what would you change?
3. Where would you change the accent color, and which pages would that affect?
