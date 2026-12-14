---
title: "Nineteen classic Bayesian networks, with where they come from"
summary: "The first list for the UnBBayes gallery: nineteen well-known networks, from Asia and ALARM to Hailfinder and ANDES, each with its source, how to cite it, and what we know about its licence."
date: 2026-12-14
image: /news/2026-12-gallery-models/asia-light.png
imageAlt: "The chest clinic (Asia) network in UnBBayes Desktop, with X-ray and smoking observed as yes and every node's beliefs updated"
# Unpublished until docs-gallery-1 is live: the gallery page deploys with the next docs release
# (a release's news ships with the release, Rommel 2026-12-12). Set draft: false in the publish steps.
draft: true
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
| Asia (chest clinic) | Medicine, teaching | 8 / 8 | Lauritzen & Spiegelhalter 1988 |
| ALARM | Patient monitoring | 37 / 46 | Beinlich et al. 1989 |
| Sachs | Protein signalling | 11 / 17 | Sachs et al. 2005 |
| CHILD | Neonatal diagnosis | 20 / 25 | Spiegelhalter & Cowell 1992 |
| Exam grade | Teaching | 8 nodes | Darwiche 2009, Figure 1.3 |
| Cancer | Teaching | 5 / 4 | Korb & Nicholson 2010 |
| Earthquake | Teaching | 5 / 4 | Korb & Nicholson 2010 |
| Coastal maritime delays after an earthquake | Transport risk | 40 nodes | Goerlandt & Islam 2021 (bnRep) |
| Maritime transport accidents | Transport risk | 17 nodes | Fan et al. 2020 (bnRep) |
| HEPAR II | Liver disorders | 70 / 123 | Oniśko 2003 |
| Pathfinder | Lymph-node pathology | 109 / 195 | Heckerman et al. 1992 |
| Mildew | Agriculture | 35 / 46 | Jensen & Jensen 1996 |
| Hailfinder | Weather forecasting | 56 / 66 | Abramson et al. 1996 |
| Survey | Transport choice, teaching | 6 / 6 | Scutari & Denis 2021 |
| Insurance | Car-insurance risk | 27 / 52 | Binder et al. 1997 |
| Water | Wastewater treatment | 32 / 66 | Jensen et al. 1989 |
| ANDES | Physics tutoring | 223 / 338 | Conati et al. 1997 |
| Barley | Agriculture (desktop only) | 48 / 84 | Kristensen, Rasmussen and others |
| Estuary ecological health | Environment | 30 nodes | Zeldis & Plew 2022 (bnRep) |

On the gallery page, each entry also gives a full citation with its DOI where there is one, and a paragraph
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
