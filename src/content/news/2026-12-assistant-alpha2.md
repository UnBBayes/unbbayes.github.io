---
title: "UnBBayes Assistant alpha 2: steadier cards, more tools"
summary: "The assistant's second alpha gives the model the editor's new tools, opens a new window for a new network, puts its answer after the cards every time, and adds a setting that makes local models faster."
date: 2026-12-14 # TO BE SET AT PUBLISH: the publishing day (must be the newest post)
image: /news/2026-12-assistant-alpha2/assistant-new-tools-light.png
imageAlt: "The UnBBayes Assistant beside asia.net, after moving the lung cancer node 150 pixels to the right, with an Undo"
draft: true
---

<!-- Draft for Assistant alpha 2 (UnBBayes/unbbayes#1505), from the kit's CHANGELOG.md. Pictures are real
     runs with qwen3.5:9b on Ollama, painted with printAll. Merges after the Core 4.49.0 GitHub release
     (step 3 of the three-step cut). Set `date` and `draft: false` then. -->

**The UnBBayes Assistant has a second alpha.** Alpha 1 put an assistant beside the network editor that works in
your window: every number comes from UnBBayes, and each change has an **Undo**. Alpha 2 gives it more of the
editor's tools and makes what it shows steadier, and it comes with the [UnBBayes 4.49.0](https://github.com/UnBBayes/unbbayes/releases/tag/v4.49.0)
download.

This is still an alpha: the assistant's words can be wrong. Final releases keep it hidden until you turn it on (see Try it).

<figure class="wide">
    <img class="only-light" src="/news/2026-12-assistant-alpha2/assistant-new-tools-light.png" width="1360" height="768" alt="The assistant beside asia.net: asked to move the lung cancer node 150 pixels to the right, it shows a card, Moved node L, with Undo, then says where the node went" />
    <img class="only-dark" src="/news/2026-12-assistant-alpha2/assistant-new-tools-dark.png" width="1360" height="768" alt="The same, in the dark theme" />
    <figcaption>New tools for the model: it moves a node, and the card says what changed, with an <strong>Undo</strong>.</figcaption>
</figure>

## What's new

- **More tools.** The model can now move a node, colour it, mark explanation nodes, group nodes in folders, rename
  the network, and fill in a table from counts. It can also read the junction tree, compare several what-ifs in one
  call, and evaluate a network. Each change has a card and an **Undo**.
- **A new network gets a new window.** Ask "open a new network" or "start over with a different one", and the
  assistant opens an empty network in a new window and builds there. The network you had open stays as it was,
  with its undo history.
- **The answer comes after the cards,** every time: first what it changed or showed, then what it says about it.
- **Faster local models.** **Model thinking** in **Settings** can turn a model's thinking off. With qwen3 on
  Ollama, answers come in about 1 s instead of 14 s, at some cost on harder questions.
- **Steadier undo.** Undo and Redo are exact for removing a node or link and for tables and states, and an old
  card whose window is compiled says to switch to edit mode instead of a misleading message.

<div class="pair">
  <figure>
    <img class="only-light" src="/news/2026-12-assistant-alpha2/assistant-new-window-light.png" width="1360" height="768" alt="Asked to open a new network and build a rain and wet-grass model, the assistant opened New BN in a new window over Chest-clinic and built two nodes and a link, each with Undo" />
    <img class="only-dark" src="/news/2026-12-assistant-alpha2/assistant-new-window-dark.png" width="1360" height="768" alt="The same, in the dark theme" />
    <figcaption>"Open a new network" opens a new window. Chest-clinic, behind it, is untouched. A number the model made up is flagged in red.</figcaption>
  </figure>
  <figure>
    <img class="only-light" src="/news/2026-12-assistant-alpha2/assistant-show-light.png" width="1360" height="768" alt="The assistant set X = yes in the window: lung cancer 48.9 %, then its answer under the card" />
    <img class="only-dark" src="/news/2026-12-assistant-alpha2/assistant-show-dark.png" width="1360" height="768" alt="The same, in the dark theme" />
    <figcaption>Evidence shown in your window first, then the answer: P(lung cancer | abnormal X-ray) = 48.9 %, from UnBBayes.</figcaption>
  </figure>
</div>

## How well it works

All [41 graded tasks](https://unbbayes.org/unbbayes/developer/assistant-evaluation/) were run three times on
main just before the release (the only later change is card text the model never sees). Two free models, run on an Apple-silicon Mac, pass most of them: qwen3.5:9b passes 36 to 37 of 41, and
nemotron 34 to 37. Building a whole network is still the hardest part for small models.

## Try it

1. [Download UnBBayes 4.49.0](https://github.com/UnBBayes/unbbayes/releases/tag/v4.49.0) (needs Java 21) and unzip
   it. Final releases keep the assistant hidden while it is an alpha, so start UnBBayes with it turned on:
   `JAVA_OPTS=-Dunbbayes.assistant=true ./unbbayes.sh` (on Windows, in the UnBBayes folder:
   `java -Dunbbayes.assistant=true -jar unbbayes-4.49.0.jar`).
2. **Pick a model.** For a free and private one, install [Ollama](https://ollama.com) and run
   `ollama pull qwen3.5:9b`. Or choose a hosted one in the panel. Keys stay on your computer.
3. Follow the tutorial [Build and learn with the assistant](https://unbbayes.org/unbbayes/tutorials/assistant/)
   ([em português](https://unbbayes.org/unbbayes/pt/tutorial-assistente/)).

## Known limits

- The cards of some of the new edit tools, such as colouring a node, show the tool's raw arguments instead of
  words. The edit is right and **Undo** works; plain words come with the next UnBBayes release.
- Small local models still fail some build tasks, for example by passing an argument a tool doesn't take.
- When a model's tool call is malformed, Ollama can answer with an error that ends the turn.
- Not yet: learning from data with a guide, and influence diagrams and MEBN in "show in window".

The [user guide's Known limits](https://unbbayes.org/unbbayes/user-guide/assistant/#known-limits) has the details.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Where to go next</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/assistant/">Tutorial</a> · <a href="https://unbbayes.org/unbbayes/pt/tutorial-assistente/">português</a></dt>
    <dd>Try it step by step in about twenty minutes: evidence, why, building, checking, lessons.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/user-guide/assistant/">User guide</a> · <a href="https://unbbayes.org/unbbayes/pt/assistente/">português</a></dt>
    <dd>Every panel feature, setting up a model, and what to check when something surprises you.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/developer/assistant-evaluation/">Evaluation</a></dt>
    <dd>The 41 graded tasks, how they are measured, and how each model does.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/project/assistant-writeup/">Write-up</a></dt>
    <dd>How the assistant was built, one measured failure at a time.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/releases/tag/assistant-v4.49.0-alpha2">Release page</a></dt>
    <dd>The Assistant alpha 2 notes and what changed since alpha 1.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Report a problem or an idea.</dd>
  </dl>
</aside>
