---
title: "Nineteen classic Bayesian networks, with where they come from"
summary: "The first list for the UnBBayes gallery: nineteen well-known networks, from Asia and ALARM to Hailfinder and ANDES, each with its source, how to cite it, and what we know about its licence."
date: 2026-12-14
image: /news/2026-12-gallery-models/asia-light.png
imageAlt: "The chest clinic (Asia) network in UnBBayes Desktop, with X-ray and smoking observed as yes and every node's beliefs updated"
# Ships with Core 4.49.0 (Rommel: "galery approved, ship"): the gallery pages deploy with
# docs-v4.49.0 (UnBBayes/unbbayes#1849). Set draft: false in the step-3 publish, after that deploy.
draft: false
---

Most people meet Bayesian networks through a handful of classics: the chest clinic, ALARM, the
insurance model. They're scattered across papers, books and repositories, and it's often hard to
tell where a copy came from and whether you may share it. The UnBBayes documentation now has a
[**gallery list**](https://unbbayes.org/unbbayes/gallery/list/) (also in
[Portuguese](https://unbbayes.org/unbbayes/pt/galeria/)) that answers both questions for nineteen of them.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-gallery-models/asia-light.png" width="1200" height="732" alt="The chest clinic network in UnBBayes Desktop: X-ray and smoking observed as yes, lung cancer at 64.6%" />
    <img class="only-dark" src="/news/2026-12-gallery-models/asia-dark.png" width="1200" height="732" alt="The same view in the dark theme" />
    <figcaption>Asia, the first stop in the gallery: a positive X-ray and a smoker. Lung cancer rises to 64.6%.</figcaption>
</figure>

## What's on the list

| Model | Domain | Size (nodes / arcs) | From |
|---|---|---|---|
| [Asia (chest clinic)](https://www.bnlearn.com/bnrepository/discrete-small.html#asia) | Medicine, teaching | 8 / 8 | Lauritzen & Spiegelhalter 1988 |
| [ALARM](https://www.bnlearn.com/bnrepository/discrete-medium.html#alarm) | Patient monitoring | 37 / 46 | Beinlich et al. 1989 |
| [Sachs](https://www.bnlearn.com/bnrepository/discrete-small.html#sachs) | Protein signalling | 11 / 17 | Sachs et al. 2005 |
| [CHILD](https://www.bnlearn.com/bnrepository/discrete-medium.html#child) | Neonatal diagnosis | 20 / 25 | Spiegelhalter & Cowell 1992 |
| [Exam grade](https://doi.org/10.1017/CBO9780511811357) | Teaching | 8 nodes | Darwiche 2009, Figure 1.3 |
| [Cancer](https://doi.org/10.1201/b10391) | Teaching | 5 / 4 | Korb & Nicholson 2010 |
| [Earthquake](https://doi.org/10.1201/b10391) | Teaching | 5 / 4 | Korb & Nicholson 2010 |
| [Coastal maritime delays after an earthquake](https://github.com/manueleleonelli/bnRep/blob/master/man/earthquake.Rd) | Transport risk | 40 nodes | Goerlandt & Islam 2021 (bnRep) |
| [Maritime transport accidents](https://github.com/manueleleonelli/bnRep/blob/master/man/accidents.Rd) | Transport risk | 17 nodes | Fan et al. 2020 (bnRep) |
| [HEPAR II](https://www.bnlearn.com/bnrepository/discrete-large.html#hepar2) | Liver disorders | 70 / 123 | Oniśko 2003 |
| [Pathfinder](https://www.bnlearn.com/bnrepository/discrete-verylarge.html#pathfinder) | Lymph-node pathology | 109 / 195 | Heckerman et al. 1992 |
| [Mildew](https://www.bnlearn.com/bnrepository/discrete-medium.html#mildew) | Agriculture | 35 / 46 | Jensen & Jensen 1996 |
| [Hailfinder](https://www.bnlearn.com/bnrepository/discrete-large.html#hailfinder) | Weather forecasting | 56 / 66 | Abramson et al. 1996 |
| [Survey](https://www.bnlearn.com/bnrepository/discrete-small.html#survey) | Transport choice, teaching | 6 / 6 | Scutari & Denis 2021 |
| [Insurance](https://www.bnlearn.com/bnrepository/discrete-medium.html#insurance) | Car-insurance risk | 27 / 52 | Binder et al. 1997 |
| [Water](https://www.bnlearn.com/bnrepository/discrete-medium.html#water) | Wastewater treatment | 32 / 66 | Jensen et al. 1989 |
| [ANDES](https://www.bnlearn.com/bnrepository/discrete-verylarge.html#andes) | Physics tutoring | 223 / 338 | Conati et al. 1997 |
| [Barley](https://www.bnlearn.com/bnrepository/discrete-medium.html#barley) | Agriculture (desktop only) | 48 / 84 | Kristensen, Rasmussen and others |
| [Estuary ecological health](https://github.com/manueleleonelli/bnRep/blob/master/man/estuary.Rd) | Environment | 30 nodes | Zeldis & Plew 2022 (bnRep) |

Each model's name links to where it's published. On the gallery page, each entry also gives a full citation with its DOI where there is one, and a paragraph
on what it's good for: explaining away in Asia, expert elicitation in Hailfinder, and in Barley how
exact inference gets expensive.

## Linked, not copied

For every model the list records what its source says about the licence, and the evidence. For
most of them the licence of the network file itself isn't stated, so **the gallery links to each
source and doesn't redistribute anything yet**. UnBBayes already ships its own copies of Asia and
ALARM in `examples/`, as it has for years.

## Checked against UnBBayes

We opened the networks in UnBBayes and queried them. All but two of the bnlearn files we tried
give exact marginals. Barley is too big for the web version's query limit, so it's listed as desktop
only. Pathfinder hit a bug in the `.net` reader, with numbers like `0.000e+00`, which is
[being fixed](https://github.com/UnBBayes/unbbayes/issues/1684). Tests compare UnBBayes's answers
with reference marginals computed with pgmpy 1.1.2, and for Asia and Cancer with a calculation by hand.

The list is the first step towards a gallery inside UnBBayes. Which models it can include depends on their licences.

## Coming next

The next gallery release ([#1803](https://github.com/UnBBayes/unbbayes/issues/1803)) plans four things:
- a source link on every gallery entry inside UnBBayes (the documentation list has them already);
- download buttons for the models we may share;
- **Get all gallery models**, which puts them in the desktop's examples folder;
- **Open from URL**, with a ready-made picker of gallery models, on the desktop and the web.

None of this is in a release yet, and which models can be downloaded depends on their licences.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Where to go next</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/gallery/list/">Gallery models</a> · <a href="https://unbbayes.org/unbbayes/pt/galeria/">português</a></dt>
    <dd>The first nineteen models: where each comes from and how to cite it, what we know about its licence, and whether we ship a copy or only link to the source.</dd>
    <dt><a href="/news/2026-12-core-4-49/">UnBBayes 4.49.0</a></dt>
    <dd>The release these pages ship with.</dd>
    <dt><a href="https://www.bnlearn.com/bnrepository/">bnlearn Bayesian network repository</a></dt>
    <dd>Where most of the nineteen come from, with their original files.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues/1803">Next gallery release (#1803)</a></dt>
    <dd>Source links inside UnBBayes, download buttons and Open from URL.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Report a problem with a model, or suggest one for the gallery.</dd>
  </dl>
</aside>
