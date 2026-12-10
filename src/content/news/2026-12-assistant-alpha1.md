---
title: "Try the UnBBayes Assistant: alpha 1"
summary: "A pre-release with an assistant beside the network editor: it shows evidence in your window, explains why a probability moved, and builds and checks networks with you, with every number computed by UnBBayes."
date: 2026-12-09
image: /news/2026-12-assistant-alpha1/assistant-explain-light.png
imageAlt: "The UnBBayes Assistant beside the asia.net network, explaining why a probability moved"
draft: false
---

<!-- Written for the alpha 1 launch (UnBBayes/unbbayes#1025) from the release notes of
     v4.46.66-alpha1. Publishing = merging this PR; set `date` to the launch day first. -->

**UnBBayes 4.46.66-alpha1 is a pre-release for trying something new: the UnBBayes Assistant.** It is a panel
beside the network editor that works in your window with a language model. The model can run on your own
computer (Ollama), or you can use a hosted one (Gemini, OpenAI, Anthropic). Every number comes from UnBBayes,
not from the model: the panel flags in red any number that no UnBBayes tool produced.

This is an alpha. The assistant is new and its words can be wrong. For everyday work,
[UnBBayes 4.38.64](/news/2026-12-new-editor) is still the recommended release.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-assistant-alpha1/assistant-demo-light.gif" width="1700" height="1044" alt="Animation of the assistant in four steps: it builds a small network with the user, enters findings on asia.net and explains why lung cancer rose, fills in an 8-row table from four numbers, and runs a lesson that checks the user's work" />
    <img class="only-dark" src="/news/2026-12-assistant-alpha1/assistant-demo-dark.gif" width="1700" height="1044" alt="The same animation of the assistant in the dark theme" />
    <figcaption>The assistant at work, step by step: it builds a network with you, explains why a probability moved, fills in a big table from four numbers, and teaches with lessons that check your work. Every number comes from UnBBayes.</figcaption>
</figure>

## What it does

- **Shows evidence in your window.** Ask "If the X-ray is abnormal, how likely is lung cancer? Show me." It
  sets the evidence and propagates, so you watch the bars move, then explains what changed.
- **Explains why:** which finding moved a probability most, and along which path.
- **Builds a network with you,** one step at a time. Each change can be undone. For the tables it suggests
  numbers and shows them, and asks before writing them.
- **Checks a network and fixes it,** asking you for any numbers it needs.
- **Fills in tables with your numbers,** using noisy-OR when a node has three or more causes.
- **Goes step by step:** it pauses after each change, and **Stop** ends its turn.
- **Lessons** built from the tutorials. Code decides whether each checkpoint is passed, so lessons work the
  same with any model.

<div class="pair">
  <figure>
    <img class="only-light" src="/news/2026-12-assistant-alpha1/assistant-elicit-light.png" alt="The assistant suggesting a probability table and asking before writing it" />
    <img class="only-dark" src="/news/2026-12-assistant-alpha1/assistant-elicit-dark.png" alt="The assistant suggesting a probability table, dark theme" />
    <figcaption>Suggested numbers are shown first. Nothing is written into the table until you agree.</figcaption>
  </figure>
  <figure>
    <img class="only-light" src="/news/2026-12-assistant-alpha1/assistant-docked-light.png" alt="The assistant docked beside the editor" />
    <img class="only-dark" src="/news/2026-12-assistant-alpha1/assistant-docked-dark.png" alt="The assistant docked beside the editor, dark theme" />
    <figcaption>The panel docks beside your network, in English or Portuguese.</figcaption>
  </figure>
</div>

## How well it works

We measure the assistant with [39 hands-on tasks](https://unbbayes.github.io/unbbayes/developer/assistant-evaluation/). In each one the model has to do something in the window,
and UnBBayes grades the result, not the model's words. Two free models that run on a laptop pass most of
them: qwen3.5:9b passes 33 to 36 of 39 tasks, and nemotron 34 to 37, depending on the run. How it was built
and measured, including what failed along the way:
[Building the assistant, one measured failure at a time](https://unbbayes.github.io/unbbayes/project/assistant-writeup/).

## Try it

1. [Download the alpha](https://github.com/UnBBayes/unbbayes/releases/tag/v4.46.66-alpha1) (needs Java 21).
   Unzip it and run `./unbbayes.sh` (`unbbayes.bat` on Windows).
2. **Pick a model.** For a free and private one, install [Ollama](https://ollama.com) and run
   `ollama pull qwen3.5:9b` (about 7 GB; fits a 16 GB Mac). Or choose Google Gemini in the panel and get a
   free key. Keys stay on your computer, in `~/.unbbayes/assistant.properties`.
3. **Follow the tutorial**
   [Build and learn with the assistant](https://unbbayes.github.io/unbbayes/tutorials/assistant/)
   ([em português](https://unbbayes.github.io/unbbayes/pt/tutorial-assistente/)). The
   [user guide](https://unbbayes.github.io/unbbayes/user-guide/assistant/) ([em português](https://unbbayes.github.io/unbbayes/pt/assistente/)) covers each feature in detail, and its known limits.

This build also has everything since 4.38.64. That includes the learning plug-in 1.14.10 (PC-stable, GES,
MMHC, tabu search, and EM for missing values) and a set of fixes; the
[release notes](https://github.com/UnBBayes/unbbayes/releases/tag/v4.46.66-alpha1) list them all.

## Known limits

- A 9B local model passes most tasks, but not every run.
- The assistant works in the network that's open, and it can't open a second network while one is open. To build a
  new network, open one with **File > New... > BN** (or the panel's **New network** link) first. Asked to "start
  fresh", it may edit the open network instead; each change can be undone from its card
  ([#1274](https://github.com/UnBBayes/unbbayes/issues/1274); see the user guide's [known limits](https://unbbayes.github.io/unbbayes/user-guide/assistant/#known-limits)).
- Not yet: learning from data with a guide, and influence diagrams and MEBN in "show in window".
- On macOS one learning test fails (#779), as it did in 4.38.64. No tutorial uses it.

Alpha 2, in two to three weeks, makes the tool calls more reliable.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Where to go next</p>
  <dl>
    <dt><a href="https://unbbayes.github.io/unbbayes/tutorials/assistant/">Tutorial</a> · <a href="https://unbbayes.github.io/unbbayes/pt/tutorial-assistente/">português</a></dt>
    <dd>Try it step by step in about twenty minutes: evidence, why, building, checking, lessons.</dd>
    <dt><a href="https://unbbayes.github.io/unbbayes/user-guide/assistant/">User guide</a> · <a href="https://unbbayes.github.io/unbbayes/pt/assistente/">português</a></dt>
    <dd>Every panel feature, setting up a model, its known limits, and what to check when something surprises you.</dd>
    <dt><a href="https://unbbayes.github.io/unbbayes/developer/assistant-evaluation/">Evaluation</a></dt>
    <dd>The 39 graded tasks, how they are measured, and how each model does.</dd>
    <dt><a href="https://unbbayes.github.io/unbbayes/project/assistant-writeup/">Write-up</a></dt>
    <dd>How the assistant was built, one measured failure at a time.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/releases/tag/v4.46.66-alpha1">Release page</a></dt>
    <dd>The download, its SHA-256 checksums, and the full release notes.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Report a problem or an idea.</dd>
  </dl>
</aside>
