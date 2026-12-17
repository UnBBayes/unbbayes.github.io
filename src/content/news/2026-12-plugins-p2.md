---
title: "Plug-ins for 4.49.0: SVG icons in light and dark"
summary: "Fifteen plug-ins get new versions for UnBBayes 4.49.0: crisp SVG icons that follow the light and dark themes, fixes that quiet their first start, and SBN back in the lineup."
date: 2026-12-17
image: /news/2026-12-plugins-p2/tools-menu-light.png
imageAlt: "The Tools menu of UnBBayes 4.49.0 with the plug-ins installed: AFIN Metaphor, UMPST, MLN, Medical Metaphor and Data Mining Project with their new line icons"
draft: true
---

**Fifteen plug-ins get a new version for UnBBayes 4.49.0.** Their menu items, tool-bar buttons and
editor icons are now SVG icons. They stay sharp at any screen scale and follow the light and dark themes.
The plug-ins also start more quietly, and SBN works on the released core. Each plug-in's ZIP is on the
release page; unzip it into the `plugins/` folder of your UnBBayes 4.49.0.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-plugins-p2/tools-menu-light.png" width="1400" height="600" alt="The Tools menu of UnBBayes 4.49.0 with the plug-ins installed: AFIN Metaphor, UMPST, MLN, Medical Metaphor and Data Mining Project with their new line icons" />
    <img class="only-dark" src="/news/2026-12-plugins-p2/tools-menu-dark.png" width="1400" height="600" alt="The same Tools menu in the dark theme" />
    <figcaption>The Tools menu with every p2 plug-in installed on 4.49.0. The Learning items (BAN, Learning,
    Virtual Evidence Learning, TAN) keep their old pictures until Learning 1.16.0, which comes with core 4.50.0.</figcaption>
</figure>

## New icons everywhere

Medical Metaphor, AFIN Metaphor, UnBMiner, PRM, PRM (RU), MSBN, OOBN, NoisyMax, UMP-ST, MEBN,
PR-OWL 2 text mode, MEDG and SBN all draw their icons as SVGs now, in both themes. UnBMiner's neural
network chart follows the theme too, with round values on its axes.

## Fixes you'll notice

- **PRM (RU) 0.3.0:** File > Open no longer pops up the "New data source" dialog before the file
  chooser.
- **PRM 0.2.0:** the start-up warning that PRM files could not be opened or saved is gone; they always
  could.
- **PR-OWL 2 (Protégé) 1.2.14 and MEDG 0.1.0:** PR-OWL 2 files and the MEDG examples open offline. They
  use the definitions the plug-ins ship, instead of fetching them from www.pr-owl.org.
- **PR-OWL 2 text mode 1.1.0 and MEDG 0.1.0:** opening a file or running a query no longer fills the log
  with warnings that aren't errors.
- **MLN (Tuffy) 1.0.7:** the MLN window follows your language, English or Portuguese.

## SBN 0.2.0 is back

SBN, carried over from the last plug-ins release, now ships the logging libraries that the 4.49.0 core
doesn't have, so it loads and runs. It needs Learning 1.15.0, from the
[learning-v1.15.0 release](https://github.com/UnBBayes/unbbayes/releases/tag/learning-v1.15.0).

## Which ZIPs go together

Most plug-ins need only the core. UnBMiner and SBN also need Learning 1.15.0. PR-OWL 2 (Protégé) and
PR-OWL 2 text mode need MEBN 1.21.0, and MEDG needs both MEBN and PR-OWL 2 (Protégé). OOBN needs MSBN 1.2.0.
The release notes have the full table.

## Checked before release

Every combination above was installed from the release ZIPs on a fresh UnBBayes 4.49.0 and taken through
its tutorial. On a first use, no plug-in wrote anything outside its folder or contacted any server.
UnBBayes 4.49.0 itself prints three harmless `log4j:WARN` lines when it starts; they are gone in 4.50.0.

Monte Carlo, Gibbs and Likelihood Weighting sampling get their new icons and Portuguese names with the
first plug-ins release on core 4.50.0.
