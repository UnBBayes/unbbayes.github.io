---
title: "Download gallery models in one click"
summary: "The UnBBayes gallery now goes beyond a list: the seven models we may share download in one click, each with its source credited in the file, or all together in one archive."
date: 2026-12-22
image: /news/2026-12-gallery-download/gallery-light.png
imageAlt: "The gallery's download page in the UnBBayes documentation: Download all, seven models, and the Asia entry with its Download .net button, its source and its credit"
# docs-gallery-2 (UnBBayes/unbbayes#1803, news line #1802). Shipped: the download (#1799, PR #2405).
# Not in this release: #1800 (web "Open in UnBBayes", still open) and #1801 (desktop File > Open from
# Gallery..., merged but ships with core 4.50.0, not tagged yet). Stays draft until Rommel publishes
# docs-gallery-2; set draft: false in the publish step, after the docs deploy.
draft: true
---

**Download or open any model in one click.** This release brings the first half: the **download**.
The [gallery list](https://unbbayes.org/unbbayes/gallery/list/) (also in
[Portuguese](https://unbbayes.org/unbbayes/pt/galeria/)) names twenty classic Bayesian networks, with
where each comes from and what its licence says. Now you can take the ones we may share straight
into UnBBayes.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-gallery-download/gallery-light.png" width="1200" height="732" alt="The gallery's download page: Download all, seven models, 23 KB, and the Asia entry with its Download .net button, its source link and its credit" />
    <img class="only-dark" src="/news/2026-12-gallery-download/gallery-dark.png" width="1200" height="732" alt="The same page in the dark theme" />
</figure>

## Download

The new [**download page**](https://unbbayes.org/unbbayes/gallery/) (also in
[Portuguese](https://unbbayes.org/unbbayes/pt/galeria-baixar/)) has a **Download .net** button for
each of the seven models we may share: Asia, ALARM, Sachs, CHILD, Insurance, Hailfinder and Win95pts.
Each file credits the model's authors and its source in its header, and opens in UnBBayes as it is.
**Download all** gets the seven in one archive, with a `CREDITS.txt` next to each model.

Every file is built from the gallery's catalogue and tested before the page goes out: it opens in
UnBBayes and gives the same beliefs as an independent reference computed with pgmpy. Asia and ALARM
are UnBBayes's own files. Our ALARM's numbers differ from the copy in the bnlearn repository, and
its entry says so.

## What stays linked

Where we may not share a file yet, the gallery doesn't copy it. Every entry links to the page where
the model is published, so you can get it from its source.

## Coming next

Opening a model straight from its source is the second half. **File → Open from Gallery…** is
coming in UnBBayes Desktop 4.50.0, and **Open in UnBBayes** in the web editor is being built.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Where to go next</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/gallery/list/">Gallery models</a> · <a href="https://unbbayes.org/unbbayes/pt/galeria/">português</a></dt>
    <dd>Where each model comes from and how to cite it, what we know about its licence, and whether you can download it.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/gallery/">Download a model from the gallery</a> · <a href="https://unbbayes.org/unbbayes/pt/galeria-baixar/">português</a></dt>
    <dd>The download buttons, Download all, and how to open a file.</dd>
    <dt><a href="/news/2026-12-gallery-models/">Nineteen classic Bayesian networks</a></dt>
    <dd>The first gallery release: how the list was chosen and checked against UnBBayes.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Report a problem with a model, or suggest one for the gallery.</dd>
  </dl>
</aside>
