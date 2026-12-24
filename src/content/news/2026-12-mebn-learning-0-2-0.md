---
title: "MEBN Learning 0.2.0: learn an MTheory from data and open it in UnBBayes"
summary: "The research learner now hands what it learns to UnBBayes: one command, or one menu item, samples data from an MTheory, learns a theory back and writes a report comparing them. The menu item also opens both side by side."
date: 2026-12-24T01:04:00Z
image: /news/2026-12-mebn-learning-0-2-0/results-light.png
imageAlt: "UnBBayes with the original and the learned VehicleIdentification MTheory side by side in the MEBN editor, and the comparison report below them"
draft: false
release: mebn-learning-v0.2.0
---

**MEBN Learning 0.2.0 closes the loop with UnBBayes.** Version 0.1.0 learned theories about related things,
such as people, orders and the products in them, from relational tables. Version 0.2.0 exports what it learns
as an MTheory, the model the MEBN editor opens, and asks UnBBayes questions about it. One command runs the
whole cycle on an MTheory of your own, and a preview plug-in puts it in UnBBayes' Tools menu. The downloads
are on the [release page](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.2.0).

<figure class="wide">
    <img class="only-light" src="/news/2026-12-mebn-learning-0-2-0/results-light.png" width="1400" height="854" alt="UnBBayes with the original and the learned VehicleIdentification MTheory side by side in the MEBN editor, and the comparison report below them" />
    <img class="only-dark" src="/news/2026-12-mebn-learning-0-2-0/results-dark.png" width="1400" height="854" alt="The same windows in the dark theme" />
    <figcaption>Tools > "Learn MTheory from data... (preview)" on the VehicleIdentification example: the original
    MTheory on the left, the one learned from data sampled from it on the right, and the comparison report below.</figcaption>
</figure>

## The cycle in one command

`mebn-learning e2e` takes an MTheory, a population (the entities of each type, and how they are related) and a seed. It samples a
world of tables from the MTheory with UnBBayes, learns a theory from those tables, exports it as a UBF file,
and compares it with the original. The comparison report has three parts: the structure (which arcs were found,
missed, added or reversed), the parameters (how far each learned table is from the original's distribution),
and the answers both models give to the same queries in UnBBayes. The same inputs and seed give the same files.

To try it on an example, you need [uv](https://docs.astral.sh/uv/) and Java 21. Clone this release's tag, not `main`:

```sh
git clone --depth 1 --branch mebn-learning-v0.2.0 https://github.com/UnBBayes/unbbayes.git
cd unbbayes/python/mebn-learning
uv run mebn-learning setup-java
uv run mebn-learning e2e --mtheory ../../examples/mebn/VehicleIdentification/VehicleIdentification.ubf --population ../../modules/unbbayes.learning.mebn/samples/vehicle-identification-60.population.json --seed 7 --out vi-run
```

The [tutorial](https://unbbayes.org/unbbayes/tutorials/mebn-learning-headless/) explains the report and asks the learned MTheory more questions.

## Inside UnBBayes

The preview plug-in adds Tools > "Learn MTheory from data... (preview)". Its dialog takes the MTheory selected in
the MEBN editor, a population file and a seed, runs the cycle with its output streaming in the dialog, and
opens the original and the learned MTheory side by side with the report below, in English or Portuguese. It
runs the `mebn-learning` program, which you install once with uv or pipx; the dialog tells you how if it can't
find it. Unzip `unbbayes.learning.mebn-0.2.0-dist.zip` from the release page into the `plugins` folder of
UnBBayes 4.50.0 or later, with the MEBN plug-in 1.22.0 or later. We recommend
[MEBN 1.23.1](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-v1.23.1).

## What to know

- **Research code, preview plug-in.** The learner is research code, and the plug-in is a preview: its dialog may change.
- **Exact export:** learn with the `VALUE` and `ANY` aggregators (the cycle's default) so that every family exports
  exactly. `MODE` is learned but not exported. See the [known limits](https://github.com/UnBBayes/unbbayes/blob/mebn-learning-v0.2.0/python/mebn-learning/docs/export-mtheory.md#limits-read-these-first).
- **Findings that contradict each other:** in the MEBN window, and in `compare` with questions of your own, many strong
  ones can give a wrong answer with no error ([#2923](https://github.com/UnBBayes/unbbayes/issues/2923), [#2926](https://github.com/UnBBayes/unbbayes/issues/2926)).
  `mebn-learning query` is not affected.
- **Large queries:** query time grows quickly with the number of related instances; for a query too large for
  exact inference, use Grounded Gibbs Sampling in UnBBayes.
- **Windows:** the plug-in runs only `mebn-learning.exe`, chosen by its normal path.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Where to go next</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-gui/">Tutorial in the UnBBayes window</a> · <a href="https://unbbayes.org/unbbayes/pt/mebn-learning-na-janela/">português</a></dt>
    <dd>Install the plug-in and learn an MTheory from data.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-headless/">Tutorial without a window</a> · <a href="https://unbbayes.org/unbbayes/pt/mebn-learning-sem-janela/">português</a></dt>
    <dd>The same cycle from a terminal, end to end.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/blob/mebn-learning-v0.2.0/python/mebn-learning/docs/e2e.md">The headless cycle</a></dt>
    <dd>What <code>mebn-learning e2e</code> does, its options, files and exit codes.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/blob/mebn-learning-v0.2.0/python/mebn-learning/docs/comparison-report.md">The comparison report</a></dt>
    <dd>How to read its structure, parameter and query parts.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.2.0">Release page</a></dt>
    <dd>The plug-in zip, the bridge jar, the release notes and the SHA-256 checksums.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/blob/mebn-learning-v0.2.0/python/mebn-learning/CHANGELOG.md">Changelog</a></dt>
    <dd>Every change since 0.1.0, and where each is documented.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Report a problem or an idea.</dd>
  </dl>
</aside>
