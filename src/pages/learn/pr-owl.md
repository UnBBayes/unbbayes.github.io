---
layout: ../../layouts/Prose.astro
title: How to model probabilistic ontologies
eyebrow: Tutorial · MEBN / PR-OWL
description: An 11-step process for modeling probabilistic ontologies with MEBN and PR-OWL in UnBBayes.
lead: An 11-step process for going from a problem to a PR-OWL probabilistic ontology in UnBBayes (Matsumoto and Santos, 2008).
---

## Do you need MEBN?

Multi-Entity Bayesian Networks (MEBN) model situations with a **varying number of related entities**: suspects and crimes, ships and ports, companies and contracts. PR-OWL writes MEBN models as OWL ontologies. If your problem has a fixed set of variables, a plain Bayesian network is simpler. Step 2 below helps you decide.

## The 11 steps

1. **Scope.** Identify and define the problem to solve.
2. **Entities.** Identify the entities in the domain. If you can't come up with several kinds of entity, you probably don't need MEBN; try a plain Bayesian network.
3. **Groups.** Identify logical groups: information that belongs together, defining sets of entities.
4. **Criteria.** Find criteria that classify the entities. They help you decide which entities matter for the problem and which to leave out. This step also reveals uncertainty about whether information exists, and the contexts in which some information is valid.
5. **Attributes.** Identify the attributes each entity can have.
6. **Discretization.** If an attribute is continuous, decide how to discretize it. If a discrete attribute has too many values, group them.
7. **Rules.** Identify rules among entities in the same group and across groups.
8. **Fit.** Check whether MEBN is necessary and sufficient for the problem.
9. **Coverage.** Check whether the entities you found are enough for the model.
10. **Mapping.** Map entities, groups, rules and relations to MEBN elements (MFrags, nodes, and so on).
11. **Build.** Build the model in UnBBayes. You may need small changes because of how UnBBayes implements some features, such as recursion and the possible states of a resident node.

## Next

- Watch the 97-minute [probabilistic ontology modeling session](/learn#videos), recorded with PhD students at IBA (Pakistan).
- Watch the [research talks](/learn#talks), including the PhD defense on this methodology.
- See the [MEBN and PR-OWL research](/research) behind this process.
- Read more at [pr-owl.org](http://www.pr-owl.org/).

<p class="note">Originally written by Rommel N. Carvalho in 2008. Migrated from the previous UnBBayes site.</p>
