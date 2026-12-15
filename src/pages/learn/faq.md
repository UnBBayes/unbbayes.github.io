---
layout: ../../layouts/Prose.astro
title: Frequently asked questions
eyebrow: Learn
description: Running UnBBayes, building from source, using the API, and what the algorithms support.
---

<p class="note">These answers come from the previous site and were last written around 2010. Answers marked <strong>(updated 2026)</strong> have been checked against the current code; the others haven't been rechecked yet.</p>

## Running UnBBayes

<details>
<summary>How do I run UnBBayes after downloading it?</summary>

Unzip the file and double-click the `.jar`. If that doesn't work, run it from a terminal:

```bash
java -jar unbbayes-<version>.jar
```

The current code builds and runs on Java 21. **(updated 2026)**
</details>

<details>
<summary>On a Mac, how do I delete a node?</summary>

On Windows you press <kbd>Del</kbd>. On a Mac, press <kbd>Ctrl</kbd>+<kbd>Delete</kbd>.
</details>

## Source code and API

<details>
<summary>How do I get the current source code?</summary>

The code is on [GitHub](https://github.com/UnBBayes/unbbayes), with the whole history of the old SourceForge Subversion repository. **(updated 2026)**

```bash
git clone https://github.com/UnBBayes/unbbayes.git
```
</details>

<details>
<summary>How do I build it?</summary>

UnBBayes is a Maven project. With Java 21 installed, run `mvn package` in the checkout. The core still compiles to Java 8 bytecode, so the resulting jar also runs on older Java versions. **(updated 2026)**
</details>

<details>
<summary>Is there a simple example of using the API?</summary>

Yes. Look at `unbbayes.example.TextMode`. It shows how to load and compile a network, add findings, propagate the evidence, and read a node's marginal probabilities. **(updated 2026: still in the code)**
</details>

## What it supports

<details>
<summary>Which inference algorithms does it use?</summary>

Junction tree for exact inference. Likelihood weighting and Gibbs sampling for approximate inference (logic sampling is also available). See [Capabilities](/capabilities).
</details>

<details>
<summary>Can it handle continuous nodes?</summary>

In part. Hybrid networks can represent conditional linear Gaussian (CLG) nodes as Gaussian mixtures; at the time of the original answer, junction-tree inference for CLG was still in development.
</details>

<details>
<summary>Does it learn parameters and structure from data?</summary>

Yes, both. Structure learning includes K2, B, CBL-A and CBL-B, plus incremental learning. You can also enter probabilities by hand.
</details>

<details>
<summary>Are dynamic Bayesian networks supported?</summary>

No. Supported model families are BN, influence diagrams, MSBN, OOBN, MEBN/PR-OWL and, in part, CLG.
</details>

<details>
<summary>Does it do sensitivity analysis or value of information?</summary>

Not in UnBBayes itself. For data-mining analyses, see UnBMiner.
</details>

<details>
<summary>Does it support parallel processing?</summary>

Not currently.
</details>

## Still stuck?

Ask in [GitHub Discussions](https://github.com/UnBBayes/unbbayes/discussions/categories/q-a), in English or Portuguese. Report a bug in a [GitHub issue](https://github.com/UnBBayes/unbbayes/issues). The old [SourceForge discussion pages](https://sourceforge.net/p/unbbayes/discussion/) are kept as a read-only archive, and the mailing lists are retired.
