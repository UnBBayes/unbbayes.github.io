# UnBBayes website — concept (draft 1)

Status: draft for Rommel's review · 2026-12-02 · paper inventory still being compiled (section 3)

## 1. The problem with the current site

- It shows a **fraction of what UnBBayes is**. The 2020 Maven site has 8 real pages (~5,000 words). The code has ~37 modules spanning a dozen model families, plus learning, sampling, a prediction-market engine and a REST server.
- **It reads as abandoned:** dead badges (Ohloh, Softpedia), SlideShare embeds, a 2010-era layout, Maven boilerplate pages, and no visible activity, although the code was committed to in 2025.
- **There's nothing to try.** You have to download a Java desktop app to see anything.

## 2. What UnBBayes actually is (from the code, not the old site)

| Area | Capabilities (module) |
|---|---|
| **Bayesian networks** | BN with junction-tree inference (core); influence diagrams (decision + utility); Multiply Sectioned BN (`prs.msbn`); Object-Oriented BN (`prs.oobn`); Hybrid BN (Gaussian mixture); Noisy-Max (`NoisyMax`); incremental junction tree (`incrementalJT`); Least/Most Probable Explanation (`JunctionTreeLPEAlgorithm`) |
| **First-order & relational** | Multi-Entity BN (`prs.mebn`); PR-OWL / PR-OWL 2 probabilistic ontologies (+ text-mode reasoner, Protégé-based editor); Multi-Entity Decision Graphs (`prs.medg`); Markov Logic Networks (`prs.mln`); Probabilistic Relational Models (`prs.prm`, with reference uncertainty) |
| **Second-order uncertainty** | Subjective Bayesian Networks using subjective-logic opinions (`prs.sbn`) |
| **Learning & data mining** | Structure/parameter learning: K2, B, CBL-A, CBL-B, incremental learning; UnBMiner data mining (`datamining`); human-aided MEBN learning (`hmlp`) |
| **Approximate inference** | Logic sampling, likelihood weighting, Gibbs sampling (BN and grounded MEBN) |
| **Applications built on it** | Markov engine for combo trades in a combinatorial prediction market (SciCast); MEBN-based automatic question generator; medical "metaphor" decision aids |
| **Integration** | Java API; plug-in architecture (JPF); REST server (Spring Boot, in progress); formats: Hugin `.net`, Netica `.dne`, XMLBIF, PR-OWL `.owl`, UBF, libDAI factor graphs, CSV evidence |
| **Example models** | ~40 networks in each major format, e.g. Asia, Alarm, Pathfinder, Mildew, Car Buyer, Football, Human Identification, Threat Assessment, Air ID, Senegal Election |
| **Facts** | Since 2001 · University of Brasília + George Mason University · LGPL-3.0 · English, Portuguese, Japanese UI |

## 3. Research (to be filled from the paper inventory)

Placeholders: number of papers, most-cited works, topics by decade, application domains (procurement-fraud detection in Brazil, medicine, defense and maritime awareness, prediction markets, …), and the countries and institutions using UnBBayes.

## 4. Positioning: the story to tell

> **Reason under uncertainty — visually, rigorously, in the open.**
> 25 years of open-source probabilistic reasoning, from Bayesian networks to probabilistic ontologies, prediction markets, and now grounding AI agents in calibrated probabilities.

Three ideas carry the story:
1. **Breadth with rigor:** one toolkit, from classic Bayesian networks to first-order and relational models, all with exact or sampled inference.
2. **Research that shipped:** PR-OWL, MEBN and SciCast moved from papers into a working tool.
3. **Relevant now:** LLMs are fluent but uncalibrated, and a Bayesian network is the calculator they should call. This links to the UnBBayes AI work in the plan (Weeks 5–8).

## 5. Site map

1. **Home (landing):** hero with a **live network you can click**; capability constellation; numbers strip (years, papers, modules, models); use-case cards; "Get UnBBayes" call to action.
2. **Capabilities:** the table above as visual cards, each with a one-line "when you'd use it" and an example model.
3. **Model gallery:** the bundled example networks drawn as interactive graphs; set evidence and watch the posteriors update in the browser.
4. **Research:** a filterable publications explorer (topic, year, application) with one-click BibTeX, plus an interactive **timeline 2001 → 2026**.
5. **Around the world:** a map of institutions and applications, with quotes from users (the old page has good ones).
6. **Learn:** getting started (Java 21), tutorials (Poker, PR-OWL modeling), videos (lazy-loaded), FAQ, API and REST examples.
7. **Download / Developers:** releases, plug-ins, source (SVN), how to contribute, license.

## 6. "Wow" features, ranked by impact ÷ effort

| # | Feature | Impact | Effort | Notes |
|---|---|---|---|---|
| A | Live inference demo in the hero (Asia net) | ★★★ | M | Exact inference in TypeScript for small nets; numbers cross-checked against UnBBayes (we already have the Asia ground truth) |
| B | Model gallery reading the real `.net` files | ★★★ | M | Parse Hugin `.net` in the browser; reuses A's engine |
| C | Publications explorer + timeline | ★★☆ | M | Built from the paper inventory as a typed content collection |
| D | Around-the-world map | ★★☆ | S | Static map with institution dots; no tracking scripts |
| E | Polish: dark/light, motion, social preview images, fast load | ★★☆ | S | Target a Lighthouse score above 95 |
| F | "UnBBayes + LLM" showcase | ★★★ | L | Later: shows the UnBBayes AI service from the plan |

## 7. Look and feel (modern project landing)

- Deep navy and white base, with a **probability gradient** accent (cool → warm, like a posterior bar).
- Motif: nodes and edges. The hero network animates gently when evidence changes.
- Type: a clean grotesk for headings, a readable sans for body text, monospace for code.
- Real screenshots of the desktop app, recaptured on macOS.

## 8. Tech (each piece is a concept Claude will explain as it's built)

- **Astro** static site: pages are plain HTML at build time, so it's fast and free to host.
- **Islands:** only the interactive parts (demo, explorer, map) ship JavaScript.
- **Content collections:** papers, models and use cases as typed data, checked at build time.
- **A small TypeScript inference engine** for the demo. It is the same math as Week 5 and the CS228 readings.
- **Hosting:** a decision for you and the maintainers: SourceForge project web (current URL) or GitHub Pages (+ optional `unbbayes.org`).

## 9. Phases (warm-up sprint, Dec 2–13)

1. **Foundation:** design tokens, layout, nav, home page with a static hero, capabilities page, migrated content.
2. **Research:** publications explorer and timeline.
3. **Live demo and model gallery.**
4. **Map, polish, deploy decision.**

## 10. Open questions for Rommel

1. Does the positioning line feel right? What would you change?
2. Which 3–4 use cases should headline the home page?
3. Who else should see this before launch (the active maintainer, the GMU co-authors)?
4. Hosting: keep `unbbayes.sourceforge.net`, or move to GitHub Pages / a custom domain?
