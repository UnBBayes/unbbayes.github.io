---
layout: ../../layouts/Prose.astro
title: A simplified poker game
eyebrow: Tutorial · Java API
description: A computer-vs-user poker game whose moves come from a Bayesian network, built on the UnBBayes Java API.
lead: A small game where the computer decides whether to bet or fold by asking a Bayesian network who probably has the best hand.
---

The computer's moves come from the UnBBayes API and a poker Bayesian network. You play against the computer: bet 5 points, or fold.

![Screenshot of the poker game](/images/pokerGame.gif)

<a class="btn btn--primary" href="/code/poker.zip" download>Download the game and source (poker.zip, 370 KB)</a>

## How the code is organized

![Class diagram of the poker game](/images/pokerClassDiagram.gif)

## The model

The network comes from Finn V. Jensen's textbook *An Introduction to Bayesian Networks*. It models a simplified game:

- Each player gets **three cards** and may change cards twice. In the first round you may discard any number of cards; in the second, at most two.
- Hands rank, from lowest to highest: nothing special, 1 ace, 2 of the same value, 2 aces, flush (3 of a suit), straight (3 consecutive values), 3 of the same value, straight flush.
- The network gives the probability that **you have the best hand** after both rounds. It uses how many cards your opponent discarded and an assumed strategy for the opponent.

![The poker Bayesian network](/images/example_pokerBN.gif)

**OH0**, **OH1** and **OH2** are the opponent's hand at the start, after the first change (**FC**) and after the second change (**SC**). **MH** is your hand before the betting starts. You know your own hand exactly, so its prior doesn't matter.

The probabilities for OH2 depend on the strategy you assume for the opponent. The network uses this one:

- Nothing special: change all 3 cards.
- 1 ace: keep the ace.
- 2 consecutive values, 2 of a suit, or 2 of the same value: discard the third card.
- 2 of a suit and 2 consecutive values: keep the 2 of a suit.
- 2 of a suit and 2 of the same value, or 2 consecutive values and 2 of the same value: keep the 2 of the same value.
- Flush, straight, 3 of the same value or straight flush: keep the hand.

Enter the states of **FC**, **SC** and **MH**, and the network gives you the probability of having the best hand. The network ships with the game.

<p class="note">Originally written by Rommel N. Carvalho in 2008. Migrated from the previous UnBBayes site.</p>
