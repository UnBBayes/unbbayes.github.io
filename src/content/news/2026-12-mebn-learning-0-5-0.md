---
title: "MEBN Learning 0.5.0: numbers, and what most houses of a town have"
summary: "Versions 0.4.0 and 0.5.0 of MEBN Learning, which learns a probabilistic model from several linked tables: it can use the most common value of many rows, keeps numbers as numbers, and takes your rows to the MEBN editor. With the known limits."
date: 2026-12-29T17:00:00Z
image: /news/2026-12-mebn-learning-0-5-0/ask-light.png
imageAlt: "The Ask page of MEBN Learning: flight 33401 is late with a probability of 33.5 %, against 24.8 % before anything was known about it, and a notice says that it is not clear that the model predicts late better than its frequencies"
draft: false
release: mebn-learning-v0.5.0
---

**MEBN Learning learns a probabilistic model from tables that point at each other, such as flights, their planes and the weather when
they left.** You can then ask it about a row: how likely is this flight to be late? It learns in a window or with commands, and you
don't need to know MEBN.

MEBN (Multi-Entity Bayesian Networks) describes a model with one rule for all things of a kind, so the same model works for ten
flights or ten thousand. Such a model is called an MTheory. This post covers two versions, 0.4.0 and 0.5.0.

## One example: is this flight late?

The example has real flights that left New York's airports in 2013. Flight 33401 was due to leave at 18:20 on a day in October, with no
rain recorded. The model gives it a 33.5 % chance of arriving 15 minutes late or more. Before knowing anything about the flight, it
said 24.8 %. For another flight, due at 18:00 on a rainy day in August, it says 65.8 %.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-mebn-learning-0-5-0/ask-light.png" width="2400" height="1520" alt="The Ask page of MEBN Learning: flight 33401 is late with a probability of 33.5 %, against 24.8 % before anything was known about it, and a notice says that it is not clear that the model predicts late better than its frequencies" />
    <img class="only-dark" src="/news/2026-12-mebn-learning-0-5-0/ask-dark.png" width="2400" height="1520" alt="The same page in the dark theme" />
    <figcaption>Ask: one flight, what is known about it, and how far to trust the answer.</figcaption>
</figure>

The window also says how far to trust this. In the test on later months, it was **not clear** that the model predicts lateness better
than the plain share of late flights. And these two flights were among the rows it learned from, so their answers aren't a test.

## What you can do now that you couldn't with 0.3.0

- **Learn from what most linked rows have** (0.4.0). A town's style can follow the paint that most of its houses have, not just whether
  one house is red.
- **Learn from a column that connects two tables** (0.4.0). A flight finds its weather by airport, day and hour, and the hour can now
  help to explain the delay, too.
- **Give the saved model a number** (0.5.0), such as 149 seats, and it finds the group that the number falls in. In the window you can type
  one, and it says when the number is beyond everything it learned from. A column with empty cells keeps only its groups.
- **Take your rows to the MEBN editor** (0.5.0), saved with the model, and ask about them there.
- **Choose how small counts are treated** (0.5.0), under **Learning settings…**.

Small made-up tables of towns and houses show the first one, because we know the rule in them: in a cold climate, a town's style is the
paint that most of its houses have. The model finds it.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-mebn-learning-0-5-0/towns-light.png" width="2400" height="1520" alt="The Review page of MEBN Learning: the style of a town depends on its climate and on the most common paint of its houses, with a table of the probabilities" />
    <img class="only-dark" src="/news/2026-12-mebn-learning-0-5-0/towns-dark.png" width="2400" height="1520" alt="The same page in the dark theme" />
    <figcaption>What it learned: the sign “most” marks an arc that takes the most common value of many rows.</figcaption>
</figure>

## Check what you saved or shared before

- **A link that is left out now means that nobody knows it** (0.5.0). Before, the commands `e2e` and `ask-both` could give a wrong
  answer, with no message, when a population left out a link. Ask again if you saved such an answer.
- **The limits of groups of numbers in `report.json` and `report.md` are now rounded** (0.5.0). A limit could be the exact number of one
  of your rows. If you gave one of these files to others, check it against your table and learn again.

## Known limits

- **It's a preview**, and its pages may change.
- **An arc isn't a cause.** It says that one column helps to predict another. *Quality* says which columns not to rely on.
- **The test score is independent the first time.** If you change your choices and learn again, the same test rows have been used to choose.
- **The answers about a number are those of its group.** 149 and 170 seats in one group give the same answer, and there is no average.
- **A saved model with numbers needs the MEBN plug-in 1.26.0 or later.** If you give the file to somebody else, tell them: `report.md`
  doesn't say so, or names 1.25.0 (#4524).
- **Something that really has no link** gets no right answer from a learned model, because the model never saw one. Leave a link out
  if you don't know it, not if there is none. If MEBN couldn't count all unknown links, the answer can be wrong, and the window says so.
- **The saved rows and the run's folders hold your data.** The knowledge base file (`.plm`) has your rows. From a run, give others
  `report.md`, `report.json` and the folder `learned/`, and keep the rest. A number can still appear in them, so look first.
- **The MEBN editor gets slow with large knowledge bases.** Saving your rows stops above 10,000 of them; the command `save-data --all-rows` writes them
  all the same. **Ask** works with larger tables.
- **A model with the most common value can refuse a question** when there are many more linked rows than it learned from.
- **A group with probability zero, given as evidence, is answered without a message** in the saved model (#4463).
- **It wasn't tried by hand, on Windows or with a screen reader** for 0.5.0. Programs tried it on macOS. The window's install and update buttons weren't tried: the program was installed from a
  terminal.

The [release page of 0.5.0](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.5.0) and [that of 0.4.0](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.4.0) have the full lists.

## Try it

You need UnBBayes 4.53.0 or later (not 5.0), the MEBN plug-in 1.26.0 or later, and [uv](https://docs.astral.sh/uv/) 0.13 or later.
Unzip `unbbayes.learning.mebn-0.5.0-dist.zip` from the [release page](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.5.0) into the `plugins` folder of your
UnBBayes. MEBN is a separate download: unzip [unbbayes.prs.mebn-1.26.0-dist.zip](https://github.com/UnBBayes/unbbayes/releases/download/mebn-v1.26.0/unbbayes.prs.mebn-1.26.0-dist.zip) there too. Delete older `unbbayes.learning.mebn-…`
and `unbbayes.prs.mebn-…` folders, and choose Tools > "MEBN Learning...". The window installs the program. If a run was stopped in an earlier version, finish it there before you update.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Where to go next</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-own-data-window/">Learn an MTheory from your own data</a> · <a href="https://unbbayes.org/unbbayes/pt/mebn-learning-seus-dados-na-janela/">português</a></dt>
    <dd>The flights and the towns, step by step, in the window.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-own-data/">The same without a window</a> · <a href="https://unbbayes.org/unbbayes/pt/mebn-learning-seus-dados/">português</a></dt>
    <dd>With commands, and what each file of a run says.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/mebn-learning-gui/">Check the learner on a model you know</a> · <a href="https://unbbayes.org/unbbayes/pt/mebn-learning-na-janela/">português</a></dt>
    <dd>What the learner gets back from a model that you already have.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.5.0">Release page</a></dt>
    <dd>The downloads, how to install or update, every change and the known limits, in English and Portuguese.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Report a problem or an idea.</dd>
  </dl>
</aside>
