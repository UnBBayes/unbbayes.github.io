---
title: "MEBN Learning 0.5.0: learn a model from linked tables, and ask it questions"
summary: "Give MEBN Learning tables that point at each other, such as towns and their houses. It learns a probabilistic model of them, tests it, and answers questions about your rows. What versions 0.4.0 and 0.5.0 add, and the known limits."
date: 2026-12-29T17:00:00Z
image: /news/2026-12-mebn-learning-0-5-0/towns-light.png
imageAlt: "The Review page of MEBN Learning: the style of a town depends on its climate and on the most common paint of its houses, with a table of the probabilities"
draft: false
release: mebn-learning-v0.5.0
---

**MEBN Learning learns a probabilistic model from tables that point at each other, such as towns and their houses, or flights, their
planes and the weather.** You can then ask it about a row: which style is this town likely to have? Is this flight likely to be late?
It learns in a window or with commands, and you don't need to know MEBN.

MEBN (Multi-Entity Bayesian Networks) describes a model with one rule for all things of a kind, so the same model works for ten
flights or ten thousand. Such a model is called an MTheory. This post covers two versions, 0.4.0 and 0.5.0.

## Does it find a rule that we know?

Here are two small made-up tables, of towns and of their houses. We made the rule in them: in a cold climate, a town's style is the paint
that most of its houses have. In a hot one, it is white. To keep it from being too easy, the style of 8 towns in 100 is drawn at random.

The model finds the rule. It learned that the style of a town depends on its climate and on the **most common** paint of its houses. In a
cold town, the style is blue with more than 99 % when most houses are blue, red with 94 % when most are red, and white with 92 % when
most are white. Such a model may give no answer for a town with more houses than any it learned from.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-mebn-learning-0-5-0/towns-light.png" width="2400" height="1520" alt="The Review page of MEBN Learning: the style of a town depends on its climate and on the most common paint of its houses, with a table of the probabilities" />
    <img class="only-dark" src="/news/2026-12-mebn-learning-0-5-0/towns-dark.png" width="2400" height="1520" alt="The same page in the dark theme" />
    <figcaption>What it learned: the sign “most” marks an arc that takes the most common value of many rows.</figcaption>
</figure>

## On real data: is this flight late?

These are flights that left New York's airports in 2013. The model gives flight 33401, due at 18:20 on a day in October with no rain
recorded, a 33.5 % chance of arriving 15 minutes late or more, against 24.8 % before knowing anything about it. For a flight due at
18:00 on a rainy day in August, it says 65.8 %.

The window also says how far to trust this. In the test on later months, it was **not clear** that the model predicts lateness better
than the plain share of late flights. And these two flights were among the rows it learned from, so their answers aren't a test.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-mebn-learning-0-5-0/ask-light.png" width="2400" height="1520" alt="The Ask page of MEBN Learning: flight 33401 is late with a probability of 33.5 %, against 24.8 % before anything was known about it, and a notice says that it is not clear that the model predicts late better than its frequencies" />
    <img class="only-dark" src="/news/2026-12-mebn-learning-0-5-0/ask-dark.png" width="2400" height="1520" alt="The same page in the dark theme" />
    <figcaption>Ask: one flight, what is known about it, and how far to trust the answer.</figcaption>
</figure>

## What you can do now that you couldn't with 0.3.0

- **Learn from what most linked rows have** (0.4.0). A town's style can follow the paint that most of its houses have, not just whether
  one house is red.
- **Learn from a column that connects two tables** (0.4.0). A flight finds its weather by airport, day and hour, and the hour can now
  help to explain the delay, too.
- **Give the saved model a number** (0.5.0), such as 149 seats, and it finds the group that the number falls in. In the window you can type
  one, and it says when the number is beyond everything it learned from. A column with empty cells keeps only its groups.
- **Take your rows to the MEBN editor** (0.5.0), saved with the model, and ask about them there.
- **Choose how small counts are treated** (0.5.0), under **Learning settings…**.

## Check what you saved or shared before

- **A link that is left out now means that nobody knows it** (0.5.0). Before, the commands `e2e` and `ask-both` could give a wrong
  answer, with no message, when a population left out a link. Ask again if you saved such an answer.
- **The limits of groups of numbers in `report.json` and `report.md` are now rounded** (0.5.0). A limit could be the exact number of one
  of your rows. If you gave one of these files to others, check it against your table and learn again.

## Known limits

- **It's a preview**, and its pages may change.
- **An arc isn't a cause.** It says that one column helps to predict another. *Quality* says which columns not to rely on.
- **The saved rows and the run's folders hold your data.** The knowledge base file (`.plm`) has your rows. From a run, give others
  `report.md`, `report.json` and the folder `learned/`, and keep the rest. A number can still appear in them, so look first.
- **A saved model with numbers needs the MEBN plug-in 1.26.0 or later.** If you give the file to somebody else, tell them: `report.md`
  doesn't say so, or names 1.25.0 (#4524).
- **Something that really has no link** gets no right answer from a learned model, because the model never saw one. Leave a link out
  if you don't know it, not if there is none.
- **It wasn't tried by hand, on Windows or with a screen reader** for 0.5.0. Programs tried it on macOS. The window's install and
  update buttons weren't tried: the program was installed from a terminal.

There are more: see the [release page of 0.5.0](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.5.0) and [that of 0.4.0](https://github.com/UnBBayes/unbbayes/releases/tag/mebn-learning-v0.4.0).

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
