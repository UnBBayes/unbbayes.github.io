---
title: "Plug-ins for 4.49.0: safer PRM, cleaner PR-OWL 2 examples, repeatable SBN"
summary: "PRM (RU) 0.2.5 closes SQL injection and old-driver CVEs, the PR-OWL 2 Protégé examples say which file to open, and SBN 0.2.0 can be seeded from code."
date: 2026-12-14
image: /news/2026-12-plugins-p1/prm-source-light.png
imageAlt: "The PRM (RU) New data source dialog in UnBBayes, with the JDBC URL of the BloodType example and no user or password"
draft: true
---

<!-- DRAFT for plugins-p1 (UnBBayes/unbbayes#1504). It ships with the Core 4.49.0 bundle (step 3 of the
     three-step cut): merge only after that release is published and its docs are live. Rommel publishes:
     set `date`, `draft: false`. Nothing here is live until this PR is merged. -->

**Three plug-ins get a new version for UnBBayes 4.49.0.** PRM (RU) 0.2.5 is a security update; PR-OWL 2
(Protégé) 1.2.13 cleans up its examples; SBN 0.2.0 gives repeatable results from code. They come inside
UnBBayes 4.49.0, and their ZIPs are on the release page.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-plugins-p1/prm-source-light.png" width="1200" height="732" alt="The PRM (RU) New data source dialog with the JDBC URL of the BloodType example" />
    <img class="only-dark" src="/news/2026-12-plugins-p1/prm-source-dark.png" width="1200" height="732" alt="The same dialog in the dark theme" />
    <figcaption>PRM (RU) 0.2.5: the New data source dialog no longer starts with a database user and password.</figcaption>
</figure>

## PRM (RU) 0.2.5: update if you use it

- **No more SQL injection.** The plug-in built its database queries by pasting ids and states into the
  SQL text. A quote in a name broke the query, and a crafted id could change it. Values now go in as SQL
  parameters.
- **Current database drivers.** Derby 10.1 and MySQL Connector/J 5.1.21 had known CVEs. The plug-in now
  uses Derby 10.14.2.0 and MySQL Connector/J 26.10.0. The example Derby databases still open.
  **MySQL 5.7 servers are no longer supported**: use MySQL 8.0 or later.
- **No credentials in the default URL.** The New data source dialog used to start with a real database
  user and password. Its URL now leaves both empty.

## PR-OWL 2 (Protégé) 1.2.13: examples you can open

The plug-in's `examples/` folder had a backup folder, a stale copy of the SPL model that took minutes to
open, and a catalog that pointed at a folder on its author's drive. They are gone. Each example folder
now has a `README.txt` that says which `.ubf` file to open.

<figure class="wide">
    <img class="only-light" src="/news/2026-12-plugins-p1/prowl2-protege-light.png" width="1200" height="732" alt="The Vehicle Identification example opened with the PR-OWL 2 Protégé plug-in, with its situation-specific network" />
    <img class="only-dark" src="/news/2026-12-plugins-p1/prowl2-protege-dark.png" width="1200" height="732" alt="The same network in the dark theme" />
    <figcaption>The Vehicle Identification example, opened with the Protégé plug-in's reader and queried.</figcaption>
</figure>

## SBN 0.2.0: the same numbers every time, from code

Monte-Carlo SBN samples at random, so its results change a little on every run. From code you can now
fix the seed with `setSeed` and choose the number of samples with `setMaxIterations`. The same network with
the same evidence then gives the same numbers every time. The window has no setting for these yet.

The [SBN tutorial](https://unbbayes.org/unbbayes/tutorials/sbn/) also matches the program again: File > Open
asks only which reader to use.

## Try it

Download the core ZIP of UnBBayes 4.49.0 and the plug-in's ZIP from the release page, then unzip the plug-in
into `plugins/`, as the [install page](https://unbbayes.org/unbbayes/get-started/install/) says. The PR-OWL 2
(Protégé) plug-in also needs the MEBN plug-in, and SBN needs the Learning plug-in.

<aside class="card next" aria-labelledby="next-title">
  <p class="eyebrow" id="next-title">Where to go next</p>
  <dl>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/prm/">PRM tutorial</a> · <a href="https://unbbayes.org/unbbayes/pt/prm/">português</a></dt>
    <dd>Connect PRM (RU) to the BloodType example database and draw its dependencies.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/prowl2/">PR-OWL 2 tutorial</a> · <a href="https://unbbayes.org/unbbayes/pt/prowl2/">português</a></dt>
    <dd>Open an OWL 2 ontology in the MEBN editor, with the Protégé reasoners.</dd>
    <dt><a href="https://unbbayes.org/unbbayes/tutorials/sbn-api/#repeatable-results">SBN from Java</a></dt>
    <dd>Seed Monte-Carlo SBN and get repeatable results.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/releases/tag/plugins-v4.49.0-p1">Release page</a></dt>
    <dd>The plug-in ZIPs, their notes and their SHA-256 checksums.</dd>
    <dt><a href="https://github.com/UnBBayes/unbbayes/issues">Issues</a></dt>
    <dd>Report a problem or an idea.</dd>
  </dl>
</aside>
