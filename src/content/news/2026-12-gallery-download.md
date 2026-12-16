---
title: "Download or open any gallery model in one click"
summary: "The UnBBayes gallery now goes beyond a list: models we may share download in one click, and the rest open straight from their source, checked against a pinned SHA-256."
date: 2026-12-15
image: /news/2026-12-gallery-download/gallery-light.png
imageAlt: "The gallery list in the UnBBayes documentation, with a download button next to a model and its source credited"
# docs-gallery-2 (UnBBayes/unbbayes#1803, news line #1802). Stays draft until Rommel publishes the
# release. Before that, keep only the paragraphs below for the items that shipped (#1799 download,
# #1800 web "Open in UnBBayes", #1801 desktop File > Open from Gallery…), take the lead picture
# from a real run of a shipped item (printAll), and set the date.
draft: true
---

**Download or open any model in one click.** The [gallery list](https://unbbayes.org/unbbayes/gallery/list/)
(also in [Portuguese](https://unbbayes.org/unbbayes/pt/galeria/)) named nineteen classic Bayesian
networks, with where each comes from and what its licence says. With this release you can take
them straight into UnBBayes.

<!-- #1799: keep if the download buttons shipped -->
## Download

Each model we may share has a **Download .net** button: a `.net` file with its source and citation
in the file header. **Download all** gets every one of them in one archive. The list's
[download table](https://unbbayes.org/unbbayes/gallery/list/#which-models-you-can-download)
says which models these are, and why.

<!-- #1800: keep if the web editor's "Open in UnBBayes" shipped -->
## Open in UnBBayes Web

**Open in UnBBayes** fetches a model from its own source in your browser, checks it against the
SHA-256 the gallery pinned, converts it and shows its licence before it opens. Nothing is copied
to our servers.

<!-- #1801: keep if the desktop's File > Open from Gallery… shipped -->
## Open from the desktop

In UnBBayes Desktop, **File → Open from Gallery…** offers the same list. It fetches the model from
its source, checks the pin, shows the licence and opens it. **Get All Gallery Models…** puts the
whole set in your examples folder.

## What stays linked

Where a source doesn't say we may share its file, the gallery doesn't copy it: those models open
from their source instead of downloading from us. Every entry still links to where it's published.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Where to go next</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/gallery/list/">Gallery models</a> · <a href="https://unbbayes.org/unbbayes/pt/galeria/">português</a></dt>
    <dd>Where each model comes from and how to cite it, what we know about its licence, and whether you can download it.</dd>
    <dt><a href="/news/2026-12-gallery-models/">Nineteen classic Bayesian networks</a></dt>
    <dd>The first gallery release: how the list was chosen and checked against UnBBayes.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Report a problem with a model, or suggest one for the gallery.</dd>
  </dl>
</aside>
