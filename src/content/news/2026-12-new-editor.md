---
title: "A new editor for UnBBayes"
summary: "The first release since 2020: light and dark themes, an Edit menu with undo, inference that no longer freezes the window, and every plug-in rebuilt."
date: 2026-12-11
issue: 1
image: /news/2026-12-new-editor/light/02-edit.png
imageAlt: "The asia.net network in the new UnBBayes editor"
draft: true
---

<!-- Draft (UnBBayes/unbbayes#406). Publish with the release, after every plug-in and module is verified
     (#408): set `draft: false` and the date. The full post, in English and Portuguese, is on the
     documentation site; the pictures are copies of docs/assets/news/2026-12-new-editor in the main repo,
     made by tools/docs-screenshots. Copy them again if they are retaken. -->

UnBBayes, the free and open-source editor for Bayesian networks, influence diagrams and (with plug-ins)
MEBN/PR-OWL, has its first release since 4.22.18 in March 2020, and the first on GitHub. Below, the same
example in the same window: 4.22.18 on the left, the new release on the right, in this site's theme (switch the
site between light and dark to see both editor themes).

## A new look, in light and dark

Light, dark and system themes, softer node shapes, thinner arcs and sharp SVG icons. This is the classic
"Asia" chest-clinic network:

<div class="pair">
  <figure>
    <img src="/news/2026-12-new-editor/before/02-edit.png" alt="asia.net in the 4.22.18 editor" />
    <figcaption>Before (4.22.18)</figcaption>
  </figure>
  <figure>
    <img class="only-light" src="/news/2026-12-new-editor/light/02-edit.png" alt="asia.net in the new editor" />
    <img class="only-dark" src="/news/2026-12-new-editor/dark/02-edit.png" alt="asia.net in the new editor, dark theme" />
    <figcaption>Now</figcaption>
  </figure>
</div>

## Probability tables that match the canvas

Click a node and its table appears above the drawing, in the same theme.

<div class="pair">
  <figure>
    <img src="/news/2026-12-new-editor/before/03-table.png" alt="The table of node D in 4.22.18" />
    <figcaption>Before (4.22.18)</figcaption>
  </figure>
  <figure>
    <img class="only-light" src="/news/2026-12-new-editor/light/03-table.png" alt="The table of node D in the new editor" />
    <img class="only-dark" src="/news/2026-12-new-editor/dark/03-table.png" alt="The table of node D in the new editor, dark theme" />
    <figcaption>Now</figcaption>
  </figure>
</div>

## Evidence and posterior probabilities

A positive X-ray, dyspnoea and a visit to Asia: tuberculosis rises to 39% and *explains away* the X-ray.
The numbers are the same in both versions. Compiling now runs in the background and can be cancelled.

<div class="pair">
  <figure>
    <img src="/news/2026-12-new-editor/before/04-evidence.png" alt="Evidence entered in 4.22.18" />
    <figcaption>Before (4.22.18)</figcaption>
  </figure>
  <figure>
    <img class="only-light" src="/news/2026-12-new-editor/light/04-evidence.png" alt="Evidence entered in the new editor" />
    <img class="only-dark" src="/news/2026-12-new-editor/dark/04-evidence.png" alt="Evidence entered in the new editor, dark theme" />
    <figcaption>Now</figcaption>
  </figure>
</div>

## An Edit menu, with undo

4.22.18 had no Edit menu. Now there are Undo, Redo, Cut, Copy, Paste, Delete and Select All, with ⌘ shortcuts
on macOS and Ctrl elsewhere, and every edit can be undone. The canvas also zooms and pans.

<figure>
  <img class="only-light" src="/news/2026-12-new-editor/light/06-edit-menu.png" alt="The Edit menu after a cut, with Undo enabled" />
  <img class="only-dark" src="/news/2026-12-new-editor/dark/06-edit-menu.png" alt="The Edit menu after a cut, with Undo enabled, dark theme" />
</figure>

## Help, and a preview of the UnBBayes Assistant

**Help → User guide** opens the new [documentation site](https://unbbayes.github.io/unbbayes/), with tutorials
that are tested on every build. The Help menu also has a preview: the **UnBBayes Assistant**, a chat panel
that answers questions about the open network. It needs a language model, on your computer or from a cloud
service, and its answers can be wrong; UnBBayes computes every number, and the network changes only when you
click **Apply**. See [The UnBBayes Assistant](https://unbbayes.github.io/unbbayes/user-guide/assistant/).

<div class="pair">
  <figure>
    <img src="/news/2026-12-new-editor/before/05-help-menu.png" alt="The Help menu in 4.22.18" />
    <figcaption>Before (4.22.18)</figcaption>
  </figure>
  <figure>
    <img class="only-light" src="/news/2026-12-new-editor/light/05-help-menu.png" alt="The new Help menu" />
    <img class="only-dark" src="/news/2026-12-new-editor/dark/05-help-menu.png" alt="The new Help menu, dark theme" />
    <figcaption>Now</figcaption>
  </figure>
</div>

## Also in this release

Netica `.dne` influence diagrams and fixes across `.net`, `.dne` and XMLBIF; inference and learning fixes;
every plug-in rebuilt and checked against the current core; Java 21. The
[full post](https://unbbayes.github.io/unbbayes/news/2026-12-new-editor/)
([em português](https://unbbayes.github.io/unbbayes/pt/noticia-2026-12-editor-novo/)) has more, and
[What's new](https://unbbayes.github.io/unbbayes/project/whats-new/) lists every change.

## What's next

More tutorials, refreshed every week or two; work on learning Bayesian networks from data; and a look at how
language models could help build and explain networks.

## Try it

[Download the release](https://github.com/UnBBayes/unbbayes/releases/latest) (needs Java 21), unzip it and run
`./unbbayes.sh` (`unbbayes.bat` on Windows). Bug reports and ideas are welcome as
[GitHub issues](https://github.com/UnBBayes/unbbayes/issues).
