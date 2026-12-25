---
title: "MEBN Learning 0.3.0: learn a model from your own tables, in a window"
summary: "Choose a folder of tables. MEBN Learning finds the problems in them, learns a model of all of them together, tests it on rows it hasn't seen, and answers questions about your rows. It says when not to rely on the result."
date: 2026-12-25T19:41:00Z
image: /news/2026-12-mebn-learning-0-3-0/quality-light.png
imageAlt: "The Quality page of MEBN Learning: it predicts four of five columns better than their overall frequencies, and says not to rely on the model for late"
draft: false
release: mebn-learning-v0.3.0
---

**With MEBN Learning 0.3.0 you can start from your own data.** Most data is in several tables that point at each other: flights, the
planes that flew them, the weather at that hour. The new window learns one model of all of them, an MTheory, and tells you how well it
predicts. You don't need a model to start from, and you don't need to know MEBN.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-mebn-learning-0-3-0/quality-light.png" width="2400" height="1520" alt="The Quality page of MEBN Learning: it predicts four of five columns better than their overall frequencies, and says not to rely on the model for late" />
    <img class="only-dark" src="/news/2026-12-mebn-learning-0-3-0/quality-dark.png" width="2400" height="1520" alt="The same page in the dark theme" />
    <figcaption>The example learns from flights out of New York. It learned from eight months and was tested on the four after them.</figcaption>
</figure>

## Six steps, from tables to an answer

1. **Data:** which column names a row, which columns point at another table, and which rows don't fit. You decide what happens to them.
2. **Columns:** what to learn. You leave out what you wouldn't know in time.
3. **Learn:** the program learns from a part of your rows and keeps the rest for the test.
4. **Quality:** how well the model predicts the rows it hasn't seen, column by column.
5. **Review:** what the model found and what supports it. You can remove an arc and learn again.
6. **Ask:** a question about one of your rows, also as a *what if*.

The same works from the command line, with `check-data`, `learn-data` and `ask`.

## It tells you when the answer is no

In the example, the question is whether a flight arrives late. The model predicts four of the five tested columns better, and for `late` the page
says: *Don't rely on this model to predict late.* That is a useful answer too, and without a test on later months you wouldn't have it.

## Check the learner on a model you know

Do you already have an MTheory? UnBBayes draws data from it, hides it, learns it back, and shows what the learner found, missed
or added. This replaces the dialog of 0.2.0.

## What to know

- **It's a preview.** The pages of the window may change.
- **An arc isn't a cause.** It says that one column helps to predict another.
- **You need** UnBBayes 4.50.0 or later, the MEBN plug-in 1.24.0 or later, and [uv](https://docs.astral.sh/uv/). The window installs the
  learning program for you.
- **If you have 0.2.0,** delete its folder from `plugins` first. The window offers to update the program.

The release page has the known limits.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Where to go next</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-own-data-window/">Learn an MTheory from your own data</a> · <a href="https://unbbayes.org/unbbayes/pt/mebn-learning-seus-dados-na-janela/">português</a></dt>
    <dd>The flights, step by step, from the download to an answer.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-own-data/">The same without a window</a> · <a href="https://unbbayes.org/unbbayes/pt/mebn-learning-seus-dados/">português</a></dt>
    <dd>With three commands, and what each file of a run says.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-gui/">Check the learner on a model you know</a> · <a href="https://unbbayes.org/unbbayes/pt/mebn-learning-na-janela/">português</a></dt>
    <dd>What the learner gets back, and what more data buys.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.3.0">Release page</a></dt>
    <dd>The downloads, how to install or update, every change and the known limits.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Report a problem or an idea.</dd>
  </dl>
</aside>
